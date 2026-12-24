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
(function(){var spin=function (rot) { var N = 7, R = 205, o = '', back = '', p = '', w = 2 * Math.PI / N, i, c = []; for (i = 0; i < N; i++) { var a = i * w - rot * Math.PI / 180, x1 = R * Math.sin(a - w / 2), x2 = R * Math.sin(a + w / 2), z = Math.cos(a); if (x2 - x1 > 1.5 && z > 0) { o += '<g transform="translate(' + x1.toFixed(1) + ' 0) scale(' + ((x2 - x1) / 178).toFixed(4) + ' 1)"><use href="#ln-' + i + '"/><rect width="178" height="300" fill="#3a0408" opacity="' + (.62 * (1 - z)).toFixed(2) + '"/></g>'; } if (Math.cos(a + w / 2) > -.02) c.push([x2, Math.cos(a + w / 2)]); }
  c.forEach(function (q) { var x = q[0], k = (5 + 3 * q[1]).toFixed(1), h = 1.13; p += '<rect x="' + (x - k).toFixed(1) + '" y="-14" width="' + (2 * k) + '" height="328" rx="3" fill="#4a1410"/><rect x="' + (x - k * .3).toFixed(1) + '" y="-14" width="' + (k * .5).toFixed(1) + '" height="328" fill="#a8542f" opacity=".8"/><path d="M' + (x * h).toFixed(1) + ' -30V14" stroke="#f1b542" stroke-width="2.500"/><circle cx="' + (x * h).toFixed(1) + '" cy="20" r="7" fill="#1c8a7d" stroke="#f1b542" stroke-width="2"/><path d="M' + (x * h - 6).toFixed(1) + ' 28H' + (x * h + 6).toFixed(1) + 'L' + (x * h + 9).toFixed(1) + ' 96H' + (x * h - 9).toFixed(1) + 'Z" fill="#d3202c"/><path d="M' + (x * h - 3).toFixed(1) + ' 34V94M' + (x * h + 3).toFixed(1) + ' 34V94" stroke="#7d0a12" stroke-width="1.200"/>'; });
  return o + p; },wall=function (rot) { var o = '', i; for (i = 0; i < 7; i++) { var a = (i * 360 / 7 - rot + 25 + 720) % 360; if (a > 180) a -= 360; if (Math.abs(a) > 100) continue; o += '<use href="#lw-' + i + '" transform="translate(' + (640 + a * 11).toFixed(1) + ' 330) scale(' + (2.5 + Math.abs(a) / 120).toFixed(2) + ' 2.500)"/>'; } return o; },S=document.querySelector('.ln');if(!S)return;var G=S.querySelector('[data-s]'),W=document.querySelector('[data-w]'),B=document.querySelectorAll('.dy__b button'),V=document.querySelectorAll('[data-v]'),F=360/7,rot=102.857,to=rot,raf=0,day=2,dn=null,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(){G.innerHTML=spin(rot);W.innerHTML=wall(rot)}function tick(){rot+=(to-rot)*.11;if(Math.abs(to-rot)<.15){rot=to;raf=0}else raf=requestAnimationFrame(tick);draw()}function run(){if(still){rot=to;draw()}else if(!raf)raf=requestAnimationFrame(tick)}
function show(i){day=i;B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});V.forEach(function(v,k){v.hidden=k!==i})}function near(a){return ((Math.round(a/F)%7)+7)%7}
B.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.d,x=i*F;while(x-to>180)x-=360;while(x-to<-180)x+=360;to=x;show(i);run()})});
S.addEventListener('pointerdown',function(e){dn={x:e.clientX,r:to,m:0}});addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-dn.x;if(Math.abs(dx)>5)dn.m=1;if(!dn.m)return;to=dn.r-dx*.55;run();var n=near(to);if(n!==day)show(n)});function up(e){if(!dn)return;if(!dn.m&&e.type==='pointerup')to+=F;to=Math.round(to/F)*F;dn=null;show(near(to));run()}addEventListener('pointerup',up);addEventListener('pointercancel',up);
if(!still){rot-=F*1.6;run()}})();