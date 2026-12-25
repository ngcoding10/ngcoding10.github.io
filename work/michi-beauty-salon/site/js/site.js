window.HOURS = [[["10:00","19:00"]],[["10:00","19:00"]],null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]]];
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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var M=Math,PI=M.PI,PR=M.min(2,window.devicePixelRatio||1),C=['#0b0605','#17100d','#261a15','#3b2a22','#5a4334','#80634d'];
function R(s){return function(){s=(s*16807)%2147483647;return(s-1)/2147483646}}
function ss(t){t=M.max(0,M.min(1,t));return t*t*(3-2*t)}
function strands(n,seed){var r=R(seed),o=[];for(var i=0;i<n;i++){var u=r()*2-1,l=i/n,c=.5+.5*M.sin(u*17+1)+.4*M.sin(u*41);o.push({u:u,a:r()*6.28,b:r()*6.28,g:.5+r(),w:1.2+r()*2.6,t:M.max(0,M.min(5,M.floor(l*2.6+c*2.1-1.5*M.abs(u+.25)+(r()-.4)*1.6))),k:M.floor(l*5)})}return o}
/* one sheet of hair. fr(y) 0 straight, 1 frizz */
function sheet(g,st,cx,hw,h,fr,puff,sc){var L={};var X=function(s,y){var k=fr(y),x=s.u*hw*(1+.025*M.sin(y*.006+1));if(k)x+=k*sc*(s.u*puff+M.sin(y*.021/sc+s.u*2.6)*9+M.sin(y*.05/sc*s.g+s.a)*7.5+M.sin(y*.12/sc+s.b)*2.6*s.g);return cx+x};
g.save();g.shadowColor='rgba(40,22,0,.5)';g.shadowBlur=26*PR;g.shadowOffsetX=16*PR;g.shadowOffsetY=6*PR;g.fillStyle=C[1];g.beginPath();var y;for(y=-10;y<=h+20;y+=12)g.lineTo(X({u:-.97,a:0,b:0,g:.4},y),y);for(y=h+20;y>=-10;y-=12)g.lineTo(X({u:.97,a:1,b:2,g:.4},y),y);g.fill();g.restore();
st.forEach(function(s){var key=s.k*10+s.t;(L[key]=L[key]||[]).push(s)});g.lineCap='round';g.lineJoin='round';Object.keys(L).sort(function(a,b){return a-b}).forEach(function(k){g.strokeStyle=C[k%10];g.globalAlpha=.86;[1,2].forEach(function(hv){g.lineWidth=(hv===1?1.5:3)*sc;g.beginPath();L[k].forEach(function(s){if((s.w>2.5?2:1)!==hv)return;for(var y=-10,f=1;y<=h+14;y+=(fr(y)?9:26)*M.max(.6,sc)){f?g.moveTo(X(s,y),y):g.lineTo(X(s,y),y);f=0}});g.stroke()})});g.globalAlpha=1}
function flyers(g,cx,hw,h,fr,puff,sc,seed,nr){var r=R(seed);g.strokeStyle='#1c120d';g.lineWidth=1.1*sc;g.globalAlpha=.8;for(var i=0;i<64;i++){var sd=i%2?1:-1,y0=r()*h,len=(50+r()*110)*sc,b=r()*6,am=(8+r()*16)*sc,k=fr(y0);if(k<.5)continue;g.beginPath();for(var t=0;t<=1.01;t+=.08){var q=sd<0?nr||1:1,y=y0+t*len,x=cx+sd*(hw*(.86+r()*.01)+puff*sc*.9*k+(t*(10+am)*1.3+M.sin(t*7+b)*am*.5)*q);t?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}g.globalAlpha=1}
/* the shine on straight hair: rings of light, brightest left of the middle */
function shine(g,cx,hw,rows,sc,seed,al){var r=R(seed);g.lineCap='round';rows.forEach(function(y0){for(var i=0;i<hw*2.6/sc;i++){var u=r()*2-1,l=(26+r()*64)*sc,y=y0+u*u*34*sc+(r()-.5)*44*sc+M.sin(u*13)*9*sc,x=function(y){return cx+u*hw*.97*(1+.025*M.sin(y*.006+1))},a=al*M.max(.1,1-1.05*M.abs(u+.22))*(.3+r()*.7);g.lineWidth=(.8+r()*1.7)*sc;l*=1.5;var gr=g.createLinearGradient(0,y-l/2,0,y+l/2);[0,.5,.75,.5,0].forEach(function(v,k){gr.addColorStop([0,.28,.5,.72,1][k],'rgba(246,214,160,'+(a*v).toFixed(3)+')')});g.strokeStyle=gr;g.beginPath();g.moveTo(x(y-l/2),y-l/2);g.lineTo(x(y),y);g.lineTo(x(y+l/2),y+l/2);g.stroke()}})}
var H=document.querySelector('.q1mi-h');if(H){var cv=H.querySelector('canvas'),g=cv.getContext('2d'),cb=H.querySelector('.q1mi-c'),W,Ht,cx,hw,sc,st=strands(470,71),gl=document.createElement('canvas'),pos=.62,from=.1,raf=0,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cw,ch;
function size(){var b=H.getBoundingClientRect();W=b.width;Ht=b.height;if(!W)return;var ph=W<900;cx=ph?W*.815:W*.755;hw=ph?M.min(W*.155,110):M.min(W*.175,270);sc=ph?.62:1;cv.width=gl.width=W*PR;cv.height=gl.height=Ht*PR;cw=hw*(ph?2.34:2.42);ch=cw*280/640;cb.style.width=cw+'px';var q=gl.getContext('2d');q.setTransform(PR,0,0,PR,0,0);q.clearRect(0,0,W,Ht);shine(q,cx,hw,ph?[Ht*.12,Ht*.4,Ht*.72]:[Ht*.17,Ht*.62],ph?.75:1.25,5,.62);draw()}
function draw(){var y=pos*Ht,ty=y+ch*.36,fr=function(v){return ss((v-ty)/(150*sc))};g.setTransform(PR,0,0,PR,0,0);g.clearRect(0,0,W,Ht);sheet(g,st,cx,hw,Ht,fr,W<900?13:44,sc);flyers(g,cx,hw,Ht,fr,W<900?13:44,sc,9,W<900?.18:1);g.save();g.beginPath();g.rect(0,0,W,ty);g.clip();g.setTransform(1,0,0,1,0,0);g.drawImage(gl,0,0);g.restore();cb.style.transform='translate('+(cx-cw/2)+'px,'+(y-ch*.5)+'px)'}
function go(to,ms){cancelAnimationFrame(raf);if(calm){pos=to;draw();return}var a=pos,t0=0;raf=requestAnimationFrame(function f(t){t0=t0||t;var k=M.min(1,(t-t0)/ms);pos=a+(to-a)*(k<.5?2*k*k:1-M.pow(-2*k+2,2)/2);draw();if(k<1)raf=requestAnimationFrame(f)})}
var dr=0,mv=0;cb.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')return;dr=1;mv=0;cancelAnimationFrame(raf);cb.setPointerCapture(e.pointerId);cb._o=e.clientY-pos*Ht});cb.addEventListener('pointermove',function(e){if(!dr)return;mv+=M.abs(e.movementY);pos=M.max(.08,M.min(.93,(e.clientY-cb._o)/Ht));draw()});['pointerup','pointercancel'].forEach(function(n){cb.addEventListener(n,function(){dr=0})});cb.addEventListener('click',function(){if(mv>6){mv=0;return}go(pos>.5?.18:.86,1500)});cb.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();cancelAnimationFrame(raf);pos=M.max(.08,M.min(.93,pos+(e.key==='ArrowDown'?.06:-.06)));draw()}});
size();if(!calm){pos=.16;draw();setTimeout(function(){go(.62,1700)},500)}var to;addEventListener('resize',function(){clearTimeout(to);to=setTimeout(size,120)})}
function locks(){[].forEach.call(document.querySelectorAll('[data-q1lk]'),function(c){var b=c.getBoundingClientRect(),w=b.width,h=b.height;if(!w)return;c.width=w*PR;c.height=h*PR;var q=c.getContext('2d'),full=c.dataset.q1lk==='full',z=strands(full?520:460,full?33:21);q.setTransform(PR,0,0,PR,0,0);q.translate(w,0);q.rotate(PI/2);
/* the lock lies on its side, root at the left */
q.translate(0,w);q.scale(1,-1);if(full){z.forEach(function(s){s.a=M.round(s.u*3)*.8;s.b=0;s.g=.55});sheet(q,z,h/2,h*.25,w+40,function(y){return 1},h*.075,1.2)}else{sheet(q,z,h/2,h*.3,w+40,function(){return 0},0,1);shine(q,h/2,h*.3,[w*.3,w*.74],1.5,8,.75)}})}
locks();var t2;addEventListener('resize',function(){clearTimeout(t2);t2=setTimeout(locks,160)})})();