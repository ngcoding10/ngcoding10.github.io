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
document.querySelectorAll('[data-finder]').forEach(function(f){var B=[].slice.call(f.querySelectorAll('[data-p]')),v={};B.forEach(function(b){if(b.getAttribute('aria-pressed')==='true')v[b.dataset.p]=b.dataset.v});function up(){var n=0;f.querySelectorAll('.fd__d').forEach(function(d){var k=0;d.querySelectorAll('li').forEach(function(l){var ok=Object.keys(v).every(function(p){return v[p]==='all'||l.dataset.k.indexOf(' '+v[p]+' ')>-1});l.hidden=!ok;if(ok)k++});d.hidden=!k;n+=k});var c=f.querySelector('.fd__n');c.textContent=n+' '+(n===1?c.dataset.one:c.dataset.many);f.querySelector('.fd__0').hidden=n>0}
B.forEach(function(b){b.addEventListener('click',function(){v[b.dataset.p]=b.dataset.v;B.forEach(function(x){if(x.dataset.p===b.dataset.p)x.setAttribute('aria-pressed',x===b)});up()})})});
(function(){var D=[["x..x..x.x..x..x.","....x.......x...","x.......x.......","..x...x...x...x.","......x.......xx"],["x...x...x...x...","....x.......x...","x...x...x...x...","..x...x...x...x.","..........x...x."],["x.....x...x.....","....x.......x...","x...............","........x.....x.","..x.x.....x.x..."],["x..x....x..x....","....x..x....x...","x.......x.......","x.x.x.x.x.x.x.x.","......x.......x."],["x.......x.......","........x.......","x...............","....x.......x...","............x..."]],M=document.querySelectorAll('.dm'),B=document.querySelectorAll('.cl__b button'),V=document.querySelectorAll('[data-c]'),C=document.querySelectorAll('.cn li'),g=document.querySelector('.go'),ac,noise,sel=0,tm=0,k=0,by=[];if(!g)return;M.forEach(function(m){by[+m.dataset.i]=m});
var Z=[92,148,74,186,118];function audio(){var A=window.AudioContext||window.webkitAudioContext;if(!A)return 0;if(!ac){ac=new A();noise=ac.createBuffer(1,ac.sampleRate*.12,ac.sampleRate);var x=noise.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3)}if(ac.resume)ac.resume();return ac}
function hit(i,v){var m=by[i];m.classList.remove('hit');void m.getBoundingClientRect();m.classList.add('hit');setTimeout(function(){m.classList.remove('hit')},360);if(!audio())return;var t=ac.currentTime+.005,o=ac.createOscillator(),e=ac.createGain(),n=ac.createBufferSource(),b=ac.createBiquadFilter(),h=ac.createGain();o.frequency.setValueAtTime(Z[i]*1.9,t);o.frequency.exponentialRampToValueAtTime(Z[i],t+.06);e.gain.setValueAtTime(.55*v,t);e.gain.exponentialRampToValueAtTime(.001,t+(Z[i]<100?.55:.32));o.connect(e);e.connect(ac.destination);o.start(t);o.stop(t+.6);n.buffer=noise;b.type='bandpass';b.frequency.value=Z[i]*11;h.gain.value=.3*v;n.connect(b);b.connect(h);h.connect(ac.destination);n.start(t)}
function pick(i){sel=i;by.forEach(function(m,j){m.toggleAttribute('data-on',j===i)});B.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});V.forEach(function(v,j){v.hidden=j!==i})}
function step(){var p=D[sel];p.forEach(function(s,i){if(s[k%16]==='x')hit(i,k%4?.7:1)});C.forEach(function(c,i){c.classList.toggle('b',i===Math.floor(k%16/2))});k++;if(k>=64)stop()}function stop(){clearInterval(tm);tm=0;C.forEach(function(c){c.classList.remove('b')});g.firstChild.textContent='Play the beat'}
g.addEventListener('click',function(){if(tm)return stop();audio();k=0;g.firstChild.textContent='Stop';step();tm=setInterval(step,140)});
M.forEach(function(m){var i=+m.dataset.i;m.addEventListener('click',function(){pick(i);hit(i,1)});m.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i);hit(i,1)}})});B.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})})})();