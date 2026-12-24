window.HOURS = [[["10:00","18:00"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","18:00"]]];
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
(function(){var L=[[0.95,5,0.4,0.85],[0,4,0.5,0],[0.17,2.6,0.2,0.25],[0.5,4,0.16,0.45],[0.52,8.5,0.02,0.6]],C=["#120c18","#1d1526","#2f2440","#5b4a78","#b7a4d6"],cv=document.querySelector('.rv canvas'),x=cv.getContext('2d'),cur=L[0].slice(),raf;
function R(i){var s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)}
function draw(){var w=cv.clientWidth,h=cv.clientHeight,q=Math.min(window.devicePixelRatio||1,2);if(cv.width!==Math.round(w*q)){cv.width=Math.round(w*q);cv.height=Math.round(h*q)}x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,w,h);
var a=cur[0],f=cur[1],fr=cur[2],c=cur[3],N=w<700?230:340,G=w<700?9:13,S=w<700?64:110,P=[[],[],[],[],[]],nw=w<700?f*.52:f,pad=h*.2,H=h-pad*1.75;
for(var n=0;n<N;n++){var k=(n*7919)%N,g=k%G,u=(k/N*G)%1,r1=R(k),r2=R(k+.5),gc=(g+.5)/G,own=k/N,end=w*(.93+.055*R(g+3))-r2*w*.05,px,py,ph=g*1.9+R(g)*2.2,lw=H/G;
for(var s=0;s<=S;s++){var t=s/S,X=t*end-4,e=Math.max(0,Math.min(1,(t-fr)/.34));e=e*e*(3-2*e);var gather=c*e,off=((g+(k*.618)%1)/G-.5),lane=(gc-.5)+((k*.618)%1-.5)/G*(1-gather*.45),A=a*e*(lw*1.15+h*.05)*(.75+.5*R(g+9)),w1=Math.sin(t*nw*6.283+ph+(r1-.5)*.5*(1-gather*.5)),Y=pad*.75+H/2+lane*H*(1-.06*t)+w1*A+Math.sin(t*3+g)*h*.012+(r2-.5)*2.2;
if(s){var sl=(Y-py)/(X-px),up=-w1*e*a,sh=a*e>.12?up*.9+.1-Math.abs(sl)*.35:Math.exp(-Math.pow((t-.24-.02*Math.sin(own*9))/.075,2))*1.05+Math.exp(-Math.pow((t-.66+.03*Math.sin(own*7))/.05,2))*.7*(1-a*e*3);
sh=sh*.85+(r1-.5)*.75;var b=sh>.92?4:sh>.58?3:sh>.18?2:sh>-.2?1:0;if(n<N*.35&&b>1)b--;P[b].push(px,py,X+.6,Y)}px=X;py=Y}}
x.lineCap='round';for(var b=0;b<5;b++){x.beginPath();x.strokeStyle=C[b];x.lineWidth=b<2?(w<700?2.5:3):b<4?1.7:1.2;for(var i=0;i<P[b].length;i+=4){x.moveTo(P[b][i],P[b][i+1]);x.lineTo(P[b][i+2],P[b][i+3])}x.stroke()}}
function go(i){var a=cur.slice(),b=L[i],t0=null;cancelAnimationFrame(raf);if(matchMedia('(prefers-reduced-motion:reduce)').matches){cur=b.slice();return draw()}raf=requestAnimationFrame(function s(t){t0=t0||t;var k=Math.min(1,(t-t0)/750),e=1-Math.pow(1-k,3);cur=a.map(function(v,j){return v+(b[j]-v)*e});draw();if(k<1)raf=requestAnimationFrame(s)})}
var B=document.querySelectorAll('.fw [data-f]'),T=document.querySelectorAll('.fw__s p');B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===b)});T.forEach(function(p,k){p.hidden=k!==i});go(i)})});draw();var W=innerWidth;addEventListener('resize',function(){if(innerWidth!==W){W=innerWidth;draw()}})})();