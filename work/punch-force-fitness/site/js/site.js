window.HOURS = [[["08:00","16:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["05:00","21:00"]],[["08:00","16:00"]]];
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
(function(){var R=document.querySelector('[data-speed]');if(!R)return;var bag=R.querySelector('[data-bag]'),bd=R.querySelector('[data-board]'),N=R.querySelector('[data-n]'),T=R.querySelector('.sb__t'),S={"start":"Left or right. Hit it again when it comes back to you.","start2":"Now wait for it to come back.","good":"# in a row. Keep it there.","early":"Too soon. Let it come back.","best":"# in a row. That’s your best so far."},a=.12,w=0,M=1.02,raf=0,last=0,n=0,best=0,sh=0,ac=null,lastHit=-9e9;
function knock(v,hard){try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;ac=new C()}ac.resume();var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(hard?150:235,t);o.frequency.exponentialRampToValueAtTime(hard?62:120,t+.07);g.gain.setValueAtTime(Math.min(.5,v),t);g.gain.exponentialRampToValueAtTime(.001,t+(hard?.16:.09));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.2)}catch(e){}}
function draw(){bag.setAttribute('transform','rotate('+(-a*57.300).toFixed(2)+') scale('+(1+Math.abs(w)*.002).toFixed(4)+' 1)');bd.setAttribute('transform',sh>.05?'translate(0 '+(-sh).toFixed(2)+')':'')}
function step(t){var dt=Math.min(.034,(t-last)/1000);last=t;for(var i=0;i<4;i++){var h=dt/4;w+=(-46*Math.sin(a)-.55*w)*h;a+=w*h;if(Math.abs(a)>M){a=M*(a>0?1:-1);var v=Math.abs(w);w=-w*.76;if(v>1.200){knock(v/30,0);sh=Math.min(6,v/2.500)}}}sh*=.8;draw();if(Math.abs(w)>.02||Math.abs(a)>.004)raf=requestAnimationFrame(step);else{raf=0}}
function hit(d){var now=performance.now(),first=now-lastHit>2600,back=w*d<0||a*d>.62;lastHit=now;if(first)n=1;else if(back)n++;else n=0;w=d*9.500;if(Math.abs(a)>.9)a*=.9;knock(.42,1);N.textContent=n;if(n>best)best=n;T.textContent=(n===0?S.early:n<3?S.start2||S.start:n===best&&n>8?S.best:S.good).replace('#',n);if(!raf){last=now;raf=requestAnimationFrame(step)}}
R.querySelectorAll('[data-h]').forEach(function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();hit(+b.dataset.h)});b.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();hit(+b.dataset.h)}})});
R.querySelector('.sb__p').addEventListener('click',function(e){var q=this.getBoundingClientRect();hit(e.clientX>q.left+q.width/2?-1:1)});draw()})();
document.querySelectorAll('[data-plan]').forEach(function(r){var W=JSON.parse(r.dataset.plan),ns=r.querySelector('.pl__n'),i=0,j=1,q=function(s){return r.querySelector(s)},m=function(v){return '$'+v.toLocaleString('en-US')};function list(){var w=W[i],o=w.first?[[1].concat(w.first)]:[];return o.concat(w.packs)}function up(){var L=list(),x=L[Math.min(j,L.length-1)];q('[data-a]').textContent=m(x[1]);q('[data-al]').textContent=(x[0]===1?'First time only':x[0]+' sessions')+', '+W[i].per;q('[data-e]').textContent=m(Math.round(x[1]/x[0]*100)/100);q('[data-l]').textContent=x[2];ns.querySelectorAll('button').forEach(function(b,k){b.setAttribute('aria-pressed',k===Math.min(j,L.length-1))})}function row(){ns.innerHTML='';list().forEach(function(x,k){var b=document.createElement('button');b.type='button';b.innerHTML=x[0]+'<small>'+(x[0]===1?'first time':'sessions')+'</small>';b.addEventListener('click',function(){j=k;up()});ns.appendChild(b)});up()}
r.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){i=+b.dataset.w;r.querySelectorAll('[data-w]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});row()})});row()});