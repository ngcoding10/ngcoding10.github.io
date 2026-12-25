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
(function(){var b=document.querySelector('[data-sm]');if(!b)return;var sv=b.querySelector('svg'),p=b.querySelector('[data-pr]'),g=b.querySelector('[data-g]'),c=b.querySelector('[data-c]'),r=document.querySelector('[data-hr]'),t=+b.dataset.h,D=["Half inch plywood. Leave the ink off the sky and the grain shows through.","Clear acrylic, a quarter inch to an inch thick. It lets the light through.","Mirror polished metal, a quarter or half inch. The bare parts reflect the room.","Half inch Corian, the stuff of kitchen counters."];
function vis(){var s=sv.getBoundingClientRect(),q=b.getBoundingClientRect();return Math.min(960,(Math.min(q.right,document.documentElement.clientWidth)-s.left)/(s.width/960))}
function draw(){var W=vis(),x=20+(W-20-90)*t/100;g.setAttribute('transform','translate('+x+' 0)');p.setAttribute('width',Math.max(0,x-76+66));c.setAttribute('transform','translate(0 '+(330+Math.sin(x/21)*190)+')');r.value=t}
var on=0;function at(e){var s=sv.getBoundingClientRect();t=Math.max(0,Math.min(100,((e.clientX-s.left)/(s.width/960)-66-20)/(vis()-110)*100));draw()}
b.addEventListener('pointerdown',function(e){on=1;try{b.setPointerCapture(e.pointerId)}catch(_){}at(e)});b.addEventListener('pointermove',function(e){if(on)at(e)});['pointerup','pointercancel'].forEach(function(n){b.addEventListener(n,function(){on=0})});r.addEventListener('input',function(){t=+r.value;draw()});
document.querySelectorAll('[data-z]').forEach(function(B){B.addEventListener('click',function(){var z=B.dataset.z;document.querySelectorAll('[data-z]').forEach(function(x){x.setAttribute('aria-pressed',x===B)});b.querySelectorAll('[data-m]').forEach(function(m){m.setAttribute('class',m.dataset.m===z?'on':'')});document.querySelector('[data-sd]').textContent=D[z]})});addEventListener('resize',draw);draw()})();
document.querySelectorAll('[data-lib]').forEach(function(l){var B=l.querySelectorAll('[data-by]');B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});l.querySelectorAll('[data-k]').forEach(function(i){i.hidden=!!b.dataset.by&&i.dataset.k!==b.dataset.by})})})});
(function(){document.querySelectorAll('.visit a[href*="google.com/maps"]').forEach(function(a){a.href='mailto:steve@fullbleedprinting.com?subject=Where%20is%20the%20warehouse%3F';a.removeAttribute('target');a.textContent='Ask for the address'})})();