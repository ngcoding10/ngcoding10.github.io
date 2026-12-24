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
(function(){var geo=function (n, L) { var R = 900, T = 118, a = L / 2 / R, o = '', cx = 600, cy = 330 + R, f = function (v) { return v.toFixed(1); }, P = function (r, t) { return f(cx + r * Math.sin(t)) + ' ' + f(cy - r * Math.cos(t)); };
  for (var i = 0; i < n; i++) { var t0 = -a + 2 * a * i / n, t2 = -a + 2 * a * (i + 1) / n, t1 = (t0 + t2) / 2, w = Math.min(9, L / n * .3), r1 = R - T, r2 = R + T;
    o += '<path d="M' + P(r1, t0) + 'L' + P(r2, t0) + 'L' + P(r2 + w, t1) + 'L' + P(r1 - w, t1) + 'Z" fill="url(#bn-a)"/><path d="M' + P(r1 - w, t1) + 'L' + P(r2 + w, t1) + 'L' + P(r2, t2) + 'L' + P(r1, t2) + 'Z" fill="url(#bn-b)"/>';
    [22, 34].forEach(function (k) { o += '<path d="M' + P(r2 - k, t0) + 'L' + P(r2 + w - k, t1) + 'L' + P(r2 - k, t2) + 'M' + P(r1 + k, t0) + 'L' + P(r1 - w + k, t1) + 'L' + P(r1 + k, t2) + '" fill="none" stroke="#e8b64a" stroke-width="' + (k === 22 ? 3.5 : 1.4) + '"/>'; });
    o += '<path d="M' + P(r2 - 13, t0) + 'L' + P(r2 + w + 1.5, t1) + 'L' + P(r2 - 13, t2) + 'L' + P(r2 - 1, t2) + 'L' + P(r2 + w + 2, t1) + 'L' + P(r2 - 1, t0) + 'ZM' + P(r1 + 13, t0) + 'L' + P(r1 - w - 1.5, t1) + 'L' + P(r1 + 13, t2) + 'L' + P(r1 + 1, t2) + 'L' + P(r1 - w - 2, t1) + 'L' + P(r1 + 1, t0) + 'Z" fill="#dfe3e6" stroke="#7c848a" stroke-width=".7"/><path d="M' + P(r1 - w, t1) + 'L' + P(r2 + w, t1) + '" stroke="#ff8d7c" stroke-opacity=".5" stroke-width="1.3"/>'; }
  return { h: o, l: [cx - R * Math.sin(a), cy - R * Math.cos(a), -a * 180 / Math.PI], r: [cx + R * Math.sin(a), cy - R * Math.cos(a), a * 180 / Math.PI] }; },len=function (c, wide) { return (wide ? 1 : .8) * (34 + 178 * Math.log(1 + c * .9) + c * 7); },P=[{"n":"Group classes","d":"For advanced beginners and up. Each session is 120 minutes.","steps":[{"c":1,"l":"One class","p":50,"m":45},{"c":4,"l":"Four classes in a row","p":190,"m":171},{"c":8,"l":"Eight classes in a row","p":368,"m":331},{"c":20,"l":"Twenty classes","p":900,"m":810}]},{"n":"Private lessons","d":"55 minutes, for one person or two.","steps":[{"c":1,"l":"One lesson","p":145,"m":135},{"c":3,"l":"Three lessons","p":420,"m":392},{"c":5,"l":"Five lessons","p":685,"m":641},{"c":10,"l":"Ten lessons","p":1330,"m":1242}]}],ml="Members",S=document.querySelector('.bn');if(!S)return;var q=function(s){return document.querySelector(s)},B=S.querySelector('[data-b]'),l=S.querySelector('[data-e=l]'),r=S.querySelector('[data-e=r]'),R=q('.ct input'),g=0,s=2,mq=matchMedia('(min-width:900px)'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,cur=0,to=0,raf=0,ac;
function T(k){return 'translate('+k[0].toFixed(1)+' '+k[1].toFixed(1)+') rotate('+k[2].toFixed(2)+')'}function draw(L){var o=geo(P[g].steps[s].c,L);B.innerHTML=o.h;l.setAttribute('transform',T(o.l));r.setAttribute('transform',T(o.r))}
function tick(){cur+=(to-cur)*.16;if(Math.abs(to-cur)<.6){cur=to;raf=0}else raf=requestAnimationFrame(tick);draw(cur)}
function m(v){return '$'+v.toLocaleString('en-US')}function set(now){var x=P[g].steps[s];q('[data-l]').textContent=x.l;q('[data-p]').textContent=m(x.p);q('[data-m]').textContent=[x.c>1?'$'+(x.p/x.c).toFixed(2).replace('.00','')+' a class':'',x.m?ml+' '+m(x.m):''].filter(Boolean).join('. ');q('[data-n]').textContent=P[g].d;R.value=s;to=len(x.c,mq.matches);if(now||still){cur=to;draw(cur)}else if(!raf)raf=requestAnimationFrame(tick)}
R.addEventListener('input',function(){s=+R.value;set()});document.querySelectorAll('.ct [data-g]').forEach(function(b){b.addEventListener('click',function(){g=+b.dataset.g;document.querySelectorAll('.ct [data-g]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});R.max=P[g].steps.length-1;s=Math.min(s,+R.max);set()})});
var dn=null;S.addEventListener('pointerdown',function(e){dn={x:e.clientX,s:s,m:0,d:e.clientX<S.getBoundingClientRect().left+S.getBoundingClientRect().width/2?-1:1}});addEventListener('pointermove',function(e){if(!dn)return;var dx=(e.clientX-dn.x)*dn.d,w=innerWidth<900?46:90,k=Math.max(0,Math.min(P[g].steps.length-1,dn.s+Math.round(dx/w)));if(Math.abs(dx)>10)dn.m=1;if(k!==s){s=k;set()}});addEventListener('pointerup',function(e){var h=dn;dn=null;if(h&&!h.m){var z=e.target.closest&&e.target.closest('.be');if(z)play(z)}});addEventListener('pointercancel',function(){dn=null});
var N={l:[110,164.8,220,261.6],r:[329.6,440,523.3,659.3]};function play(z){var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=ac||new A();if(ac.resume)ac.resume();var t=ac.currentTime+.02,o=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2100;o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(.09,t+.12);o.gain.setValueAtTime(.09,t+.7);o.gain.exponentialRampToValueAtTime(.001,t+1.35);f.connect(o);o.connect(ac.destination);N[z.dataset.e].forEach(function(h){[0,h*.0045,h].forEach(function(b,i){var w=ac.createOscillator(),v=ac.createGain();v.gain.value=i===2?.3:.55;w.type=i===2?'square':'sawtooth';w.frequency.value=h+b;w.connect(v);v.connect(f);w.start(t);w.stop(t+1.4)})});z.classList.add('on');setTimeout(function(){z.classList.remove('on')},700);cur+=mq.matches?26:18;if(!raf&&!still)raf=requestAnimationFrame(tick)}
if(mq.addEventListener)mq.addEventListener('change',function(){set(1)});if(!mq.matches)set(1)})();