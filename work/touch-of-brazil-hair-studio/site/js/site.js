window.HOURS = [null,null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]]];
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
(function(){var c=document.querySelector('.pr canvas'),R=document.querySelector('[data-hs]'),O=document.querySelector('[data-ht]');if(!c||!R)return;var says=[[33,"Waving puts a bend in straight hair."],[66,"Somewhere in between: tell your stylist how much movement to keep."],[100,"Straightening takes the wave out."]],g=c.getContext('2d'),N=0,T=[],W,Q,D,now=+R.value/100,want=now,run=0;
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}function L(a,b,t){return a+(b-a)*t}
function hx(h){return [1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})}function mx(a,b,t){return 'rgb('+[0,1,2].map(function(i){return Math.round(L(a[i],b[i],t))}).join(',')+')'}
var h0=hx('#ffd76a'),h1=hx('#f0a11c'),h2=hx('#b5600b'),e0=hx('#48220f'),e1=hx('#866040'),e2=hx('#301508');
function make(){seed=7;T=[];N=W<700?170:300;for(var i=0;i<N;i++){var u=(i+rnd())/N;T.push({u:u*2-1,k:rnd(),p:rnd()*.5,w:L(1,3.2,rnd()),e:L(.9,1.04,rnd()),z:rnd()})}T.sort(function(a,b){return a.z-b.z})}
function size(){D=Math.min(2,window.devicePixelRatio||1);W=c.clientWidth;Q=c.clientHeight;c.width=W*D;c.height=Q*D;make();draw()}
function draw(){var wide=W>430&&Q>560,dw=wide?W*.62:270,dl=wide?W*.22:W/2-128,x0=dl+dw*.481,y0=(wide?-24:14)+dw*.96,H=Q-y0+10,B=(wide?W*.36:W*.4),a=1-now;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,Q);g.lineCap='round';g.lineJoin='round';
var G=[0,1,2].map(function(k){var q=g.createLinearGradient(0,y0,0,Q);var A=[h1,h0,h2][k],E=[e0,e1,e2][k];q.addColorStop(0,mx(A,A,0));q.addColorStop(.16,mx(A,A,0));q.addColorStop(.5,mx(A,E,.62));q.addColorStop(.8,mx(E,E,0));return q});
function path(t,m){g.beginPath();for(var j=0;j<=m;j++){var s=j/m;if(s>t.e)break;var f=s<.02?0:1-Math.pow(1-Math.min(1,(s-.02)/.62),2.6);var spread=L(.012,1,f);var amp=a*Math.min(1,Math.max(0,(s-.13)*2.6))*(wide?25:19);var ph=s*(wide?17:14)+t.p*1.2+Math.floor((t.u+1)*3.5)*.8;var x=x0+t.u*B*spread*(1-.1*Math.max(0,s-.7))+Math.sin(ph)*amp*(.8+.4*t.k)+now*Math.sin(s*3)*3*t.u;var y=y0+s*H-Math.abs(Math.cos(ph))*amp*.18;if(j)g.lineTo(x,y);else g.moveTo(x,y)}}
var m=wide?64:50;T.forEach(function(t,i){g.globalAlpha=1;g.strokeStyle=G[t.k<.3?2:t.k<.78?0:1];g.lineWidth=(i<N*.35?t.w*2.4:t.w)*(wide?1:.85);path(t,m);g.stroke()});
g.globalAlpha=.5;g.strokeStyle='#fff3cf';T.forEach(function(t,i){if(i%7)return;g.lineWidth=1.1;var s0=.3+t.k*.05,q=[];for(var r=0;r<2;r++){g.beginPath();for(var j=0;j<=8;j++){var s=s0+r*.3+j*.012;var f=1-Math.pow(1-Math.min(1,(s-.02)/.62),2.6);var amp=a*Math.min(1,(s-.13)*2.6)*(wide?25:19);var ph=s*(wide?17:14)+t.p*1.2+Math.floor((t.u+1)*3.5)*.8;var x=x0+t.u*B*L(.012,1,f)*(1-.1*Math.max(0,s-.7))+Math.sin(ph)*amp*(.8+.4*t.k)+now*Math.sin(s*3)*3*t.u;var y=y0+s*H-Math.abs(Math.cos(ph))*amp*.18;if(j)g.lineTo(x,y);else g.moveTo(x,y)}g.stroke()}});g.globalAlpha=1}
function say(){var v=+R.value,i=0;while(i<says.length-1&&v>says[i][0])i++;if(says[i]){O.textContent=says[i][1];R.setAttribute('aria-valuetext',says[i][1])}}
function step(){now+=(want-now)*.22;if(Math.abs(want-now)<.004){now=want;run=0;draw();return}draw();requestAnimationFrame(step)}
R.addEventListener('input',function(){want=+R.value/100;say();if(!run){run=1;requestAnimationFrame(step)}});say();size();var w=innerWidth;addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;size()}});if(document.fonts)document.fonts.ready.then(size)})();