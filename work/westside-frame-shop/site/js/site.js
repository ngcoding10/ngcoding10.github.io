window.HOURS = [null,[["10:30","18:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","18:00"]]];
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
(function(){var B=document.querySelector('[data-nail]');if(!B)return;var w=B.querySelector('.nl__w'),bub=B.querySelector('.lv__b'),say=B.querySelector('.nl__s'),deg=B.querySelector('.nl__d'),cap=B.querySelector('.nl__l'),L=["Fine art, from a small print to the painting over the sofa. Drag it straight.","Photography, one picture or the whole show.","Diplomas and documents. You worked for it, so hang it up.","Needlework, stretched flat before it is framed.","Jerseys and other sports memorabilia, kept from fading.","One coin or the collection, each in its own opening.","First shoes, the hospital bracelet, the hat that no longer fits.","The marriage contract, framed for the wall it will live on."],still=matchMedia('(prefers-reduced-motion:reduce)').matches,a=-3.2,t=-3.2,v=0,on=0,q=0,dir=1;
function paint(){w.style.transform='rotate('+a.toFixed(3)+'deg)';bub.style.transform='translateX('+Math.max(-46,Math.min(46,-a*11)).toFixed(1)+'px)';var s=Math.abs(a)<.3;B.classList.toggle('ok',s);var m=s?'Straight.':'A little crooked.',n=s?'0.0°':Math.abs(a).toFixed(1)+'°';if(say.textContent!==m)say.textContent=m;deg.textContent=n}
function step(){q=0;v+=(t-a)*.055;v*=.9;a+=v;if(Math.abs(v)<.004&&Math.abs(t-a)<.01){a=t;v=0;paint();return}paint();q=requestAnimationFrame(step)}function go(){if(still){a=t;v=0;paint();return}if(!q)q=requestAnimationFrame(step)}
function set(x){t=Math.max(-14,Math.min(14,x));if(Math.abs(t)<.55)t=0;go()}
var st=0,x0=0,a0=0;B.querySelector('.nl__z').addEventListener('pointerdown',function(e){st=1;x0=e.clientX;a0=a;t=a;v=0;try{this.setPointerCapture(e.pointerId)}catch(_){}});B.querySelector('.nl__z').addEventListener('pointermove',function(e){if(!st)return;a=Math.max(-16,Math.min(16,a0-(e.clientX-x0)*.075));t=a;v=0;paint()});['pointerup','pointercancel'].forEach(function(n){B.querySelector('.nl__z').addEventListener(n,function(){if(!st)return;st=0;set(a)})});
B.querySelectorAll('[data-n]').forEach(function(b){b.addEventListener('click',function(){set(t+(+b.dataset.n))})});
B.querySelectorAll('[data-h]').forEach(function(b){b.addEventListener('click',function(){var n=b.dataset.h;B.querySelectorAll('[data-h]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});B.querySelectorAll('[data-f]').forEach(function(z){z.classList.toggle('on',z.dataset.f===n)});cap.textContent=L[n];dir=-dir;a=dir*11;v=0;t=dir*-(2.2+((+n*7)%5)*.45);go()})});paint()})();
(function(){document.querySelectorAll('[data-count]').forEach(function(B){var c=B.querySelector('canvas'),x=c.getContext('2d'),N=+B.dataset.count,pick=-1,dp=Math.min(2,window.devicePixelRatio||1),C=['#d9a83e','#b8842a','#f0cf78','#1d1813','#3a2417','#5b3a22','#8a5a32','#b98a55','#d8b98a','#efe6d4','#ffffff','#a9b0b4','#6f777c','#7a0c22','#2d4a3e','#26406b','#4a2030','#c7702f'],col,cell,W;
function R(i){var v=Math.sin(i*91.7+4.1)*43758.545;return v-Math.floor(v)}function mx(h,k){var r=[1,3,5].map(function(i){var n=parseInt(h.slice(i,i+2),16);return Math.max(0,Math.min(255,k>0?n+(255-n)*k:n*(1+k)))|0});return 'rgb('+r+')'}
function chev(X,Y,s,i){var h=C[(R(i)*C.length)|0],w=s*(.2+R(i+5000)*.16),T=(R(i+900)*3)|0,k,L=s*.70;[1,-1].forEach(function(g){x.save();x.translate(X,Y+s*.36);x.scale(g,1);x.beginPath();x.moveTo(0,-w*0);x.lineTo(L*.98,-L*.98+0);x.lineTo(L*.98-w*.72,-L*.98-w*.72);x.lineTo(0,-w*1.44);x.closePath();x.fillStyle=mx(h,g>0?-.16:.10);x.fill();var bands=T?[[.16,.34,.42],[.62,.80,T>1?-.42:.26]]:[[.40,.60,.36]];bands.forEach(function(b){x.beginPath();x.moveTo(0,-w*1.44*b[0]);x.lineTo(L*.98-w*.72*b[0],-L*.98-w*.72*b[0]);x.lineTo(L*.98-w*.72*b[1],-L*.98-w*.72*b[1]);x.lineTo(0,-w*1.44*b[1]);x.closePath();x.fillStyle=mx(h,b[2]*(g>0?.6:1));x.fill()});x.restore()});x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=Math.max(.6,s*.018);x.beginPath();x.moveTo(X,Y+s*.36);x.lineTo(X,Y+s*.36-w*1.44);x.stroke()}
function draw(){W=B.clientWidth-24;col=W<560?10:W<900?30:55;cell=W/col;var rows=B.open||W>=560?Math.ceil(N/col):12,H=rows*cell;c.width=W*dp;c.height=H*dp;c.style.height=H+'px';x.setTransform(dp,0,0,dp,0,0);for(var i=0;i<N;i++)chev((i%col+.5)*cell,((i/col|0)+.5)*cell,cell*.9,i);if(pick>=0){var s=Math.min(190,W*.5),X=Math.max(s*.7,Math.min(W-s*.7,(pick%col+.5)*cell)),Y=Math.max(s*.62,Math.min(H-s*.62,((pick/col|0)+.5)*cell));x.fillStyle='rgba(253,250,244,.94)';x.beginPath();x.arc(X,Y,s*.68,0,7);x.fill();x.strokeStyle='#8a1029';x.lineWidth=3;x.stroke();chev(X,Y,s*.86,pick)}}
c.addEventListener('click',function(e){var b=c.getBoundingClientRect(),n=((e.clientY-b.top)/cell|0)*col+((e.clientX-b.left)/cell|0);pick=pick>=0||n>=N?-1:n;draw()});draw();var w0=W;if(W<560){var mo=document.createElement('button');mo.type='button';mo.className='btn nc__m';mo.textContent='Show all '+N.toLocaleString('en-US');mo.onclick=function(){B.open=1;mo.remove();draw()};B.appendChild(mo)}addEventListener('resize',function(){if(B.clientWidth!==w0){w0=B.clientWidth;draw()}})})})();