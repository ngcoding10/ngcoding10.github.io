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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
document.querySelectorAll('[data-af]').forEach(function(r){var B=r.querySelectorAll('.af__q button'),P=r.querySelectorAll('.af__a>div');B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x,k){x.setAttribute('aria-pressed',k===i);P[k].hidden=k!==i})})})});
(function(){var D=document.querySelector('.door__in');if(!D)return;var C=D.querySelector('canvas'),g=C.getContext('2d'),B=document.querySelectorAll('[data-room]'),P=D.querySelectorAll('.room'),COL=["#fff0c9","#ffc13b","#f2743a","#d42d5b","#35b9ac","#fbe3b8","#8a4a24"];
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,W=0,H=0,N=0,M=14,dpr=1,S=[],spr={},open=still?1:0,vel=0,goal=1,cur=0,next=null,run=false,hold=0;
function shade(h,t){var n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(function(v){return Math.round(t<0?v*(1+t):v+(255-v)*t)});return 'rgb('+c+')'}
function sprite(c,r,k){var key=c+r+k;if(spr[key])return spr[key];var w=Math.ceil(r*2.2),h=Math.ceil(k===2?r*3.6:k===1?r*1.1:r*2.2),e=document.createElement('canvas');e.width=w*dpr;e.height=h*dpr;var x=e.getContext('2d');x.scale(dpr,dpr);var G=x.createRadialGradient(w*.36,h*.3,r*.1,w*.5,h*.5,Math.max(w,h)*.56);G.addColorStop(0,shade(c,.62));G.addColorStop(.28,shade(c,.12));G.addColorStop(.72,shade(c,-.18));G.addColorStop(1,shade(c,-.52));x.fillStyle=G;x.beginPath();x.ellipse(w/2,h/2,w/2-.6,h/2-.4,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(w*.35,h*.27,r*.2,r*(k===1?.1:.24),-.5,0,7);x.fill();e.w=w;e.h=h;return spr[key]=e}
function size(){var b=D.getBoundingClientRect();W=b.width;H=b.height;dpr=Math.min(2,window.devicePixelRatio||1);C.width=W*dpr;C.height=H*dpr;spr={};N=Math.round(W/(W<420?13.2:16));var sp=W/N,r=sp*.47;S=[];for(var i=0;i<N;i++){var s={x:(i+.5)*sp,o:[],v:[],b:[]};for(var k=0;k<=M;k++){s.o.push(0);s.v.push(0)}var y=r*(.3+((i*37)%11)/11*2.6),j=(i*5)%6;var end=H-6-((i*7)%5)*2;while(y<end){var t=j%6===3?2:j%2?1:0,h=t===2?r*3.6:t===1?r*1.1:r*2.2;var dx=(s.x-W/2)/W,dy=(y-H*.66)/W,q=Math.sqrt(dx*dx+dy*dy)*W/(W<420?38:50);var a=Math.atan2(dy,dx),z=q+(Math.sin(a*8)*.55);var c=COL[Math.max(0,Math.floor(z))%COL.length];if(t===1)c='#6b3a1c';s.b.push([y+h/2,sprite(c,r,t)]);y+=h*.97;j++}S.push(s)}}
function ease(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function xAt(s,i,y){var v=y/H,side=i<N/2,f=side?i/(N/2):(N-1-i)/(N/2),g2=W<420?.1:.115,tx=side?W*(.004+f*g2):W*(.996-f*g2);var k=ease(Math.pow(v/.44,1.25)),m=v*M,a=Math.floor(m),b=m-a,o=s.o[a]*(1-b)+(s.o[Math.min(M,a+1)]||0)*b;var bow=Math.sin(Math.min(1,v/.44)*3.14)*(side?1:-1)*W*.016;return s.x+(tx-s.x)*k*open+bow*open+o}
function draw(){g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);for(var q=0;q<N;q++){var i=q%2?N-1-(q>>1):q>>1,s=S[i],k;g.beginPath();for(k=0;k<=12;k++){var y=H*k/12*.99;k?g.lineTo(xAt(s,i,y),y):g.moveTo(xAt(s,i,y),y)}g.strokeStyle='rgba(40,18,8,.8)';g.lineWidth=1;g.stroke();for(k=0;k<s.b.length;k++){var b=s.b[k];g.drawImage(b[1],xAt(s,i,b[0])-b[1].w/2,b[0]-b[1].h/2,b[1].w,b[1].h)}}}
function step(){var e=0;var a=(goal-open)*.045;vel=(vel+a)*.83;open+=vel;e+=Math.abs(vel)+Math.abs(goal-open)*.2;for(var i=0;i<N;i++){var s=S[i];for(var k=1;k<=M;k++){var up=s.o[k-1],dn=k<M?s.o[k+1]:s.o[k];s.v[k]=(s.v[k]+(up+dn-2*s.o[k])*.16-s.o[k]*.012-vel*(i<N/2?-1:1)*k*.18)*.955;}for(k=1;k<=M;k++){s.o[k]+=s.v[k];e+=Math.abs(s.v[k])*.004}}
if(next!=null&&open<.04){show(next);next=null;goal=1}draw();if(e>.02||next!=null){requestAnimationFrame(step)}else{run=false}}
function go(){if(!run&&!still){run=true;requestAnimationFrame(step)}}
function show(i){cur=i;P.forEach(function(p,k){p.hidden=k!==i})}
B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x,k){x.setAttribute('aria-pressed',k===i)});if(still){show(i);return}next=i;goal=-.02;go()})});
var lx=null;D.addEventListener('pointermove',function(e){if(still)return;var b=D.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,dx=lx==null?0:x-lx;lx=x;if(!dx)return;for(var i=0;i<N;i++){var s=S[i],k0=y/H*M,px=xAt(s,i,y),q=Math.abs(px-x);if(q<34)for(var k=1;k<=M;k++){s.v[k]+=Math.max(-5,Math.min(5,dx))*.34*(1-q/34)*Math.exp(-Math.pow((k-k0)/3.2,2))}}go()});D.addEventListener('pointerleave',function(){lx=null});
size();draw();if(!still)setTimeout(go,500);var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){if(Math.abs(D.getBoundingClientRect().width-W)>1){size();draw()}},150)})})();