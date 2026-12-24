window.HOURS = [[["08:00","18:00"]],[["05:30","23:00"]],[["05:30","23:00"]],[["05:30","23:00"]],[["05:30","23:00"]],[["05:30","22:00"]],[["08:00","18:00"]]];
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
(function(){var B=document.querySelector('[data-ropes]');if(!B)return;var S=B.querySelector('svg'),Z=B.querySelector('.rp__a'),R=[{"c":"#d8271c","t":"Martial arts","d":"For adults and kids. The classes are taught by black belts.","li":["Muay Thai","Kickboxing","Jiu-jitsu","Boxing","Wing Chun"]},{"c":"#f7f8fc","t":"Open gym","d":"Weights and cardio on your own time. Drop in or join.","li":["Daily","Monthly","Yearly"]},{"c":"#1f45b8","t":"Personal training","d":"One on one, or bring people and split it into a group.","li":["Private","Group","Meal guidance"]},{"c":"#f2b01e","t":"Kids, five and up","d":"Martial arts and fitness classes for ages five and over.","li":["Kids’ MMA","Kids’ fitness"]}],Y=[96,186,276,366],YL=[-6,146,298,450],YR=[36,166,296,426],G=[].slice.call(B.querySelectorAll('[data-rope]')).map(function(g){var q=function(s){return g.querySelector(s)};return {b:q('[data-b]'),a:q('[data-a]'),s:q('[data-s]'),r:q('[data-r]'),q:q('[data-q]')}}),st=R.map(function(){return {x:-300,y:0,v:0,h:0}}),raf=0,last=0,ac=null,wide=function(){return innerWidth>=960},XL=-1300,XR=900;
function base(i,x){return x<0?Y[i]+(YL[i]-Y[i])*(x/-1100):Y[i]+(YR[i]-Y[i])*(x/700)}
/* the rope is drawn as short pieces so it can be thicker where it is nearer */
function path(i,off){var s=st[i],p=[],n=30,k;for(k=0;k<=n;k++){var x=XL*(1-k/n)-40*(k/n),yy=base(i,x)+off,px=s.x;if(s.y){var f=x<px?(x-XL)/(px-XL):(x+40)/(px+40);f=Math.max(0,Math.min(1,f));f=s.h?Math.pow(f,1.080)*.9+.1*Math.sin(f*1.571):Math.sin(f*1.571);yy+=s.y*f}p.push((k?'L':'M')+x.toFixed(1)+' '+yy.toFixed(1))}return p.join('')}
function draw(i){var g=G[i],r='M40 '+base(i,40).toFixed(1)+'L'+XR+' '+base(i,XR).toFixed(1);g.b.setAttribute('d',path(i,3));g.b.setAttribute('stroke-width',19);g.a.setAttribute('d',path(i,0));g.a.setAttribute('stroke-width',14);g.s.setAttribute('d',path(i,-3.500));g.s.setAttribute('stroke-width',2.600);g.r.setAttribute('d',r);g.q.setAttribute('d',r)}
function pick(i){B.querySelectorAll('[data-i]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.i===i)});var r=R[i],o=B.querySelector('.rp__o');o.style.setProperty('--c',r.c);B.querySelector('[data-t]').textContent=r.t;B.querySelector('[data-d]').textContent=r.d;var u=B.querySelector('[data-l]');u.textContent='';(r.li||[]).forEach(function(z){var e=document.createElement('li');e.textContent=z;u.appendChild(e)})}
function hum(i,v){try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;ac=new C()}ac.resume();var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=[98,82,73,65][i];o.type='triangle';o.frequency.setValueAtTime(f*1.120,t);o.frequency.exponentialRampToValueAtTime(f,t+.12);g.gain.setValueAtTime(Math.min(.34,Math.abs(v)/260),t);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.75)}catch(e){}}
function step(t){var dt=Math.min(.03,(t-last)/1000),go=false;last=t;st.forEach(function(s,i){if(s.h||(!s.y&&!s.v))return;for(var k=0;k<4;k++){s.v+=(-1500*s.y-7.500*s.v)*dt/4;s.y+=s.v*dt/4}if(Math.abs(s.y)<.4&&Math.abs(s.v)<6){s.y=s.v=0}else go=true;draw(i)});raf=go?requestAnimationFrame(step):0}
function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function pt(e){var p=S.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(S.getScreenCTM().inverse())}
var h=null;Z.addEventListener('pointerdown',function(e){var p=pt(e),x=Math.min(-90,p.x),b=0,bd=1e9;for(var i=0;i<4;i++){var q=Math.abs(base(i,x)-p.y);if(q<bd){bd=q;b=i}}if(bd>90)return;h={i:b,o:p.y-base(b,x)};var s=st[b];s.h=1;s.x=x;s.v=0;s.y=p.y-base(b,x);pick(b);draw(b);try{Z.setPointerCapture(e.pointerId)}catch(_){}});
Z.addEventListener('pointermove',function(e){if(!h)return;var p=pt(e),s=st[h.i];s.x=Math.max(-900,Math.min(-90,p.x));var y=p.y-base(h.i,s.x),m=210;s.y=m*Math.tanh(y/m);draw(h.i)});
['pointerup','pointercancel'].forEach(function(n){Z.addEventListener(n,function(){if(!h)return;var s=st[h.i];s.h=0;if(Math.abs(s.y)<14)s.v=420;hum(h.i,Math.abs(s.y)+30);h=null;run()})});
B.querySelectorAll('[data-i]').forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i,s=st[i];pick(i);s.x=-330;s.v=1500;hum(i,70);run()})});for(var i=0;i<4;i++)draw(i);pick(0);var s0=st[1];void s0})();