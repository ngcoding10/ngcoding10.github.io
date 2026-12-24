window.HOURS = [[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]]];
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
window.ASK=function(body){document.querySelectorAll('[data-ask]').forEach(function(a){if(a.dataset.ask)a.href='mailto:'+a.dataset.ask+'?subject='+encodeURIComponent(a.dataset.subj)+'&body='+encodeURIComponent(body)})};
(function(){document.querySelectorAll('[data-ah]').forEach(function(r){var i=r.querySelector('[data-ahd]');function up(){if(!i.value)return;var p=i.value.split('-'),now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));now.setHours(0,0,0,0);r.querySelectorAll('[data-ahn]').forEach(function(b){var d=new Date(+p[0],p[1]-1,+p[2]);d.setDate(d.getDate()-b.dataset.ahn);var late=d<now;b.className=late?'late':'';b.textContent=late?'Call first':'by '+d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})})}
var t=new Date();t.setDate(t.getDate()+21);i.value=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);i.addEventListener('input',up);i.addEventListener('change',up);up()})})();
(function(){var V=document.querySelector('[data-vv]');if(V){var c=V.querySelector('canvas'),g=c.getContext('2d'),say=JSON.parse(document.querySelector('[data-vj]').textContent),on=1,P=[],still=matchMedia('(prefers-reduced-motion:reduce)').matches,vis=1,sc=1,ox=0,oy=0,dp=Math.min(2,devicePixelRatio||1);
function size(){var r=V.getBoundingClientRect();c.width=r.width*dp;c.height=r.height*dp;sc=Math.max(r.width/860,r.height/1010);ox=(r.width-900*sc)*.8;oy=r.height-(r.width>r.height*1.2?700:738)*sc;V.querySelector('svg').setAttribute('viewBox',(-ox/sc).toFixed(1)+' '+(-oy/sc).toFixed(1)+' '+(r.width/sc).toFixed(1)+' '+(r.height/sc).toFixed(1))}
function born(p,x){p=p||{};p.x=x==null?-60-Math.random()*120:x;p.y=-120+Math.random()*730;p.vx=2.6+Math.random()*2.6;p.vy=.35+Math.random()*.9;p.s=Math.random();p.a=1;p.w=0;p.life=1;return p}
for(var i=0;i<230;i++)P.push(born(null,Math.random()*470-60));
function step(p){var nx=p.x+p.vx,ny=p.y+p.vy,hit=0;
if(p.w===0){if(on&&p.x<290&&nx>=290&&ny>334&&!(ny>420&&Math.random()<.05))hit=1;else if(on&&ny>300&&nx>286&&nx<470&&p.y<345-(nx-286)*.2&&ny>=330-(nx-286)*.2){p.vy=-.6;p.vx*=.8;ny=p.y-1}else if(p.x<462&&nx>=462){if(ny>344&&ny<598)p.w=1;else hit=1}
if(hit){p.a-=.14;p.vx=-(.4+Math.random()*1.1);p.vy=-(.6+Math.random()*1.8);nx=p.x+p.vx;ny=p.y+p.vy}else p.vx+=(3.6+p.s*2.2-p.vx)*.03;p.vy+=(.8+p.s*.5-p.vy)*.02;if(on&&nx>300&&ny>345)p.a-=.03}
else{p.vx*=.988;p.vy=Math.sin(nx*.03+p.s*9)*1.1;p.a-=.0052+(nx>720?.012:0);if(ny>594)ny=594;if(ny<290)ny=290;if(on)p.a-=.05}
if(ny>602&&p.w===0){if(Math.random()<.5)born(p);else ny=600;p.a-=.1}p.x=nx;p.y=ny;if(p.a<=0||p.x<-220||p.y<-220)born(p)}
function draw(){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(dp*sc,0,0,dp*sc,dp*ox,dp*oy);g.lineCap='round';P.forEach(function(p){g.globalAlpha=Math.max(0,p.a)*(.55+p.s*.45);g.strokeStyle=p.w?'#d8e9ff':'#fff';g.lineWidth=2+p.s*3;var k=p.w?5:2.4;g.beginPath();g.moveTo(p.x-p.vx*k,p.y-p.vy*k);g.lineTo(p.x,p.y);g.stroke()});g.globalAlpha=1}
function loop(){if(vis){P.forEach(step);draw()}requestAnimationFrame(loop)}function settle(){for(var k=0;k<260;k++)P.forEach(step);draw()}
size();settle();addEventListener('resize',function(){size();draw()});if(!still){if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(V);requestAnimationFrame(loop)}
var B=document.querySelectorAll('[data-v]');B.forEach(function(b){b.addEventListener('click',function(){on=+b.dataset.v;V.dataset.on=on;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelector('[data-vs]').textContent=say[on?0:1];if(still)settle()})});
var C=document.querySelectorAll('[data-cl]');C.forEach(function(b){b.addEventListener('click',function(){C.forEach(function(x){x.setAttribute('aria-pressed',x===b)});V.style.setProperty('--v',b.dataset.cl)})})}
var L=document.querySelector('[data-lb]');if(L){var f=L.querySelector('[data-lbf]'),r=L.querySelector('[data-lbr]'),t=L.querySelector('[data-lbt]'),w=L.querySelector('[data-lbw]');function sl(){f.setAttribute('transform','translate('+(r.value*9.05).toFixed(1)+' 0)')}function wd(){t.textContent=w.value.toUpperCase();t.setAttribute('font-size',150);var l=t.getComputedTextLength();if(l>820)t.setAttribute('font-size',150*820/l)}r.addEventListener('input',sl);w.addEventListener('input',wd);sl();wd();if(document.fonts)document.fonts.ready.then(wd)}})();