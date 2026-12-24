window.HOURS = [[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]]];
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

(function(){var W={"hint":"Go on, wipe it.","done":"Look at that shine.","rinse":"Rinse it all","again":"Soap it again","plate":"4TH AVE","paint":["#ffe58a","#f5bf2c","#cf8f0e","#8a5706"]},box=document.querySelector('[data-mt]'),cv=box.querySelector('canvas'),x=cv.getContext('2d'),m=box.querySelector('[data-mm]'),say=document.querySelector('[data-ms]'),bt=document.querySelector('[data-mb]'),w,h,dp,K,full=0,done=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function R(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function foam(){var r=R(4242),k=Math.min(Math.max(760,Math.min(w,1360))/1200,h/560),i,a,b,q,cx=w/2;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.9)';
var car=function(px,py){var u=(px-cx)/k,v=(h-py)/k;return v<186+40*Math.sin(u/70)&&v>96&&Math.abs(u)<440||v>=150&&v<384&&Math.abs(u)<430-Math.max(0,v-300)*1.1||v>=372&&v<516&&Math.abs(u)<236-Math.max(0,v-440)*1.1};
var n=Math.round(w*h/95);for(i=0;i<n;i++){a=r()*w;b=r()*h;if(!car(a,b))continue;q=(3+Math.pow(r(),4)*30)*Math.max(.75,k);x.beginPath();x.arc(a,b,q,0,6.3);x.fillStyle='rgba(250,253,252,.82)';x.fill()}
for(i=0;i<n*.9;i++){a=r()*w;b=r()*h;if(!car(a,b))continue;q=(2+Math.pow(r(),3)*20)*Math.max(.7,k);if(r()<.12)continue;var g=x.createRadialGradient(a-q*.35,b-q*.4,q*.1,a,b,q);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.72,'rgba(240,248,246,.75)');g.addColorStop(.94,'rgba(176,207,200,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(a,b,q,0,6.3);x.fill()}
x.globalCompositeOperation='destination-out';full=count();done=0;say.textContent=W.hint;bt.textContent=W.rinse}
function count(){var s=Math.max(1,Math.round(dp*14)),D=x.getImageData(0,0,cv.width,cv.height).data,c=0,i,j;for(j=0;j<cv.height;j+=s)for(i=0;i<cv.width;i+=s)if(D[(j*cv.width+i)*4+3]>90)c++;return c}
function size(){dp=Math.min(2,devicePixelRatio||1);w=box.clientWidth;h=box.clientHeight;cv.width=w*dp;cv.height=h*dp;x.setTransform(dp,0,0,dp,0,0);foam();K=Math.min(Math.max(760,Math.min(w,1360))/1200,h/560);var S=[[-440,235],[-380,300],[-270,220],[-180,300],[-60,215],[60,300],[180,250]],q=S.map(function(p){return[w/2+p[0]*K,h-(560-p[1])*K]});for(var i=1;i<q.length;i++)wipe(q[i-1][0],q[i-1][1],q[i][0],q[i][1]);put(q[6][0],q[6][1])}
function put(a,b){m.style.transform='translate('+a+'px,'+b+'px)'}
function wipe(a,b,c,e){var r=Math.max(27,Math.min(62,w*.048)),i,n=Math.max(1,Math.ceil(Math.hypot(c-a,e-b)/(r*.3)));for(i=0;i<=n;i++){var p=a+(c-a)*i/n,q=b+(e-b)*i/n,g=x.createRadialGradient(p,q,r*.55,p,q,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(p,q,r,0,6.3);x.fill()}}
function fin(){if(done)return;done=1;say.textContent=W.done;bt.textContent=W.again;var y=0;if(calm)return x.clearRect(0,0,w,h);(function s(){y+=h/46;x.clearRect(0,0,w,y);var i;for(i=0;i<14;i++){x.beginPath();x.arc(Math.random()*w,y,8+Math.random()*22,0,6.3);x.fill()}if(y<h+30)requestAnimationFrame(s)})()}
var lx,ly,on=0,t=0;function at(e){var b=box.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}
function mv(e){var p=at(e);put(p[0],p[1]);if(e.pointerType==='mouse'||on){if(lx!=null&&!done){wipe(lx,ly,p[0],p[1]);if(++t%14===0&&count()<full*.42)fin()}lx=p[0];ly=p[1]}}
box.addEventListener('pointerdown',function(e){on=1;var p=at(e);lx=p[0];ly=p[1];mv(e)});box.addEventListener('pointermove',mv);['pointerup','pointercancel','pointerleave'].forEach(function(n){box.addEventListener(n,function(){on=0;lx=null})});
bt.addEventListener('click',function(){done?foam():fin()});var lw=0;addEventListener('resize',function(){if(box.clientWidth!==lw){lw=box.clientWidth;size()}});lw=box.clientWidth;size();
var bd=document.querySelector('[data-bd]');if(bd)bd.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){bd.querySelectorAll('[data-m]').forEach(function(q){q.setAttribute('aria-pressed',q===b)});bd.querySelectorAll('[data-f]').forEach(function(p){p.textContent=b.dataset.m==='out'&&p.dataset.o?p.dataset.o:p.dataset.f})})});
var tb=document.querySelector('[data-tb]');if(tb){var T=[].slice.call(tb.querySelectorAll('[role=tab]'));T.forEach(function(b,i){b.addEventListener('click',function(){T.forEach(function(q,j){q.setAttribute('aria-selected',i===j);document.getElementById('tp'+j).hidden=i!==j})});b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var q=T[(i+k+T.length)%T.length];q.focus();q.click()}})})}
var st=document.querySelector('[data-st]'),Y={"start":"Tap a circle to stamp the card.","left":"# more and the next one is free.","one":"One more and the next one is free.","done":"Full card. The next one is free."},N=8;if(st){var G=[].slice.call(st.querySelectorAll('[data-i]')),c=3,sy=st.querySelector('[data-sy]'),kind='',sk=st.querySelector('[data-sk]');function ps(){G.forEach(function(b,i){b.classList.toggle('on',i<c);b.setAttribute('aria-pressed',i<c)});sy.textContent=(c===0?Y.start:c===N?Y.done:N-c===1?Y.one:Y.left.replace('#',N-c)).replace('@',kind)}
G.forEach(function(b,i){b.addEventListener('click',function(){c=c===i+1?i:i+1;ps()})});var P=[].slice.call(st.querySelectorAll('[data-p]'));function pk(b){P.forEach(function(q){q.classList.toggle('on',q===b)});sk.textContent=b.textContent;kind=b.textContent.toLowerCase();ps()}P.forEach(function(b){b.addEventListener('click',function(){c=0;pk(b)})});pk(P[0])}
})();