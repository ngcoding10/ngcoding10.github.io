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
(function(){var frame=function (P, sel, rot, X0, W7, CY, R) { var o = '', rad = Math.PI / 180, i, a, y, z; for (i = 0; i < 8; i++) { a = (i * 45 - rot) * rad; z = Math.cos(a); if (z > .12) { y = (CY - R * Math.sin(a)).toFixed(1); o += '<path d="M' + X0 + ' ' + y + 'H' + (X0 + 7 * W7) + '" stroke="#6b4508" stroke-opacity="' + (.5 * z).toFixed(2) + '" stroke-width="1.6"/>'; } }
  for (i = 0; i < P.length; i++) { var p = P[i], on = p[2] === sel; a = (p[1] - rot) * rad; z = Math.cos(a); if (z < .05) continue; y = CY - R * Math.sin(a); var x = X0 + (p[0] + p[3]) * W7, r = on ? 8.5 : 3.4; o += on ? '<ellipse cx="' + (x + 1.5).toFixed(1) + '" cy="' + (y + 3).toFixed(1) + '" rx="' + r + '" ry="' + (r * (.35 + .65 * z)).toFixed(1) + '" fill="#3d2503" opacity=".45"/><ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + r + '" ry="' + (r * (.35 + .65 * z)).toFixed(1) + '" fill="#d5122a" stroke="#fff3df" stroke-width="2"/>' : '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + r + '" ry="' + (r * (.35 + .65 * z)).toFixed(1) + '" fill="#fff0c4" stroke="#7d5410" stroke-width="1"/>'; } return o; },P=[[2,7.5,0,0.12],[1,97.5,1,0.357],[3,97.5,1,0.357],[5,11.3,1,0.357],[6,15,1,0.357],[1,97.5,2,0.595],[3,97.5,2,0.595],[5,22.5,2,0.595],[6,30,2,0.595],[1,97.5,3,0.833],[4,112.5,3,0.833],[5,7.5,3,0.833],[6,15,3,0.833],[1,97.5,4,0.263],[4,112.5,4,0.263],[5,22.5,4,0.263],[6,26.3,4,0.263],[1,112.5,5,0.5],[3,131.3,5,0.5],[5,33.8,5,0.5],[6,41.3,5,0.5],[1,112.5,6,0.738],[3,108.8,6,0.738],[5,37.5,6,0.738],[6,41.3,6,0.738],[2,108.8,7,0.167],[4,105,7,0.167],[5,60,7,0.167],[6,41.3,7,0.167],[0,105,8,0.405],[2,108.8,8,0.405],[3,108.8,8,0.405],[4,105,8,0.405],[5,48.8,8,0.405],[6,56.3,8,0.405],[0,105,9,0.642],[2,108.8,9,0.642],[3,108.8,9,0.642],[4,127.5,9,0.642],[5,48.8,9,0.642],[6,56.3,9,0.642],[0,127.5,10,0.88],[1,127.5,10,0.88],[2,131.3,10,0.88],[3,131.3,10,0.88],[4,127.5,10,0.88],[5,97.5,10,0.88],[6,56.3,10,0.88],[0,127.5,11,0.31],[1,127.5,11,0.31],[2,131.3,11,0.31],[3,131.3,11,0.31],[4,127.5,11,0.31],[5,97.5,11,0.31],[6,56.3,11,0.31],[3,150,12,0.547],[1,150,13,0.785],[2,97.5,14,0.215],[1,135,15,0.453],[0,161.3,16,0.69],[1,161.3,16,0.69],[1,165,16,0.69],[2,161.3,16,0.69]],A=[112,78,392,62],S=document.querySelector('.mb');if(!S)return;var G=S.querySelector('[data-pins]'),C=S.querySelector('[data-crank]'),T=S.querySelectorAll('.th'),sel=5,rot=82,base=82,play=0,t0=0,last=0,ac,B=document.querySelector('.wind'),pk=document.querySelector('.pk select');
function draw(){G.innerHTML=frame(P,sel,rot,A[0],A[1],A[2],A[3]);C.setAttribute('transform','rotate('+(35+rot*4-base*4)+' 14 0)')}
var N=[698.5,784,880,1046.5,1174.7,1396.9,1568];function note(day,loud){if(!ac)return;var t=ac.currentTime,g=ac.createGain();g.gain.setValueAtTime(loud?.24:.045,t);g.gain.exponentialRampToValueAtTime(.0008,t+(loud?1.7:1));g.connect(ac.destination);[[1,1],[3,.22],[5.4,.07]].forEach(function(h){var o=ac.createOscillator(),v=ac.createGain();v.gain.value=h[1];o.frequency.value=N[day]*h[0];o.connect(v);v.connect(g);o.start(t);o.stop(t+1.8)})}
// a pin meets the comb when it has turned down to the bottom edge
function hit(p){var on=p[2]===sel;note(p[0],on);if(!on)return;var t=T[p[0]],l=document.querySelector('[data-l="'+sel+'"] li[data-k="'+(p[0]+1)+'"]');[t,l].forEach(function(e){if(!e)return;e.classList.add('hit');setTimeout(function(){e.classList.remove('hit')},420)})}
function step(n){if(!play)return;var e=n-t0,a=Math.min(1,e/7400),r=base+(e<6000?160*e/6000:160+200*Math.min(1,(e-6000)/1400));P.forEach(function(p){for(var c=p[1]+68,k=-1;k<3;k++){var q=c+k*360;if(q>last&&q<=r)hit(p)}});last=r;rot=r;draw();if(a<1)requestAnimationFrame(step);else stop()}
function stop(){play=0;rot=base;draw();B.firstChild.textContent='Wind it up'}function go(){if(play)return stop();var K=window.AudioContext||window.webkitAudioContext;if(K){ac=ac||new K();if(ac.resume)ac.resume()}play=1;t0=performance.now();last=base;B.firstChild.textContent='Stop';requestAnimationFrame(step)}
B.addEventListener('click',go);S.addEventListener('click',go);pk.addEventListener('change',function(){sel=+pk.value;document.querySelectorAll('[data-l]').forEach(function(x){x.hidden=+x.dataset.l!==sel});draw()})})();