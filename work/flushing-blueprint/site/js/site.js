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
(function(){var b=document.querySelector('[data-bs]');if(!b)return;var sv=b.querySelector('svg'),o=b.querySelector('[data-old]'),r=b.querySelector('[data-roll]'),i=document.querySelector('[data-rr]'),B=document.querySelectorAll('[data-to]'),t=+b.dataset.s,q=0;
function range(){var s=sv.getBoundingClientRect(),w=Math.min(b.getBoundingClientRect().right,document.documentElement.clientWidth)-s.left;return Math.min(1180,w/(s.width/1180))}
function draw(){var W=range(),x=-10+(W-46)*t/100;o.setAttribute('width',Math.max(0,x+34));r.setAttribute('transform','translate('+x+' 0)');i.value=t;B.forEach(function(e){e.setAttribute('aria-pressed',Math.abs(t-e.dataset.to)<1)})}
function go(to){cancelAnimationFrame(q);if(matchMedia('(prefers-reduced-motion:reduce)').matches){t=to;return draw()}var a=t,s=performance.now();(function f(n){var k=Math.min(1,(n-s)/700);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;t=a+(to-a)*k;draw();if(k<1)q=requestAnimationFrame(f)})(s)}
function at(e){cancelAnimationFrame(q);var s=sv.getBoundingClientRect(),W=range(),x=(e.clientX-s.left)/(s.width/1180);t=Math.max(0,Math.min(100,(x-17)/(W-46)*100));draw()}
var on=0;b.addEventListener('pointerdown',function(e){on=1;try{b.setPointerCapture(e.pointerId)}catch(_){}at(e)});b.addEventListener('pointermove',function(e){if(on)at(e)});['pointerup','pointercancel'].forEach(function(n){b.addEventListener(n,function(){on=0})});
i.addEventListener('input',function(){cancelAnimationFrame(q);t=+i.value;draw()});B.forEach(function(e){e.addEventListener('click',function(){go(+e.dataset.to)})});addEventListener('resize',draw);draw()})();
document.querySelectorAll('[data-scale]').forEach(function(s){var wall=+s.dataset.wall,sh=s.dataset.sheet.split(',').map(Number),V=s.querySelectorAll('[data-v]'),F=s.querySelectorAll('[data-f]');
function fr(n){var e=Math.round(n*32),w=Math.floor(e/32),p=e%32,d=32;while(p&&p%2===0){p/=2;d/=2}return (w||!p?w:'')+(p?(w?' ':'')+p+'/'+d:'')}
function on(B){return [].filter.call(B,function(b){return b.getAttribute('aria-pressed')==='true'})[0]}
function up(){var v=+on(V).dataset.v,f=+on(F).dataset.f,L=wall*v*f;s.querySelector('[data-say]').textContent='A '+wall+' foot wall measures '+fr(L)+(L===1?' inch.':' inches.');s.querySelector('[data-line]').setAttribute('d','M0 16H'+Math.min(600,L*60));s.querySelector('[data-ends]').setAttribute('d','M1.500 4V34M'+(Math.min(600,L*60)-1.500)+' 4V34');s.querySelector('[data-big]').textContent=f<1?sh[0]+' x '+sh[1]:'';var m=s.querySelector('[data-small]');m.style.width=f*100+'%';m.style.height=f*100+'%';m.textContent=fr(sh[0]*f)+' x '+fr(sh[1]*f)+(f>.45?' inches':'')}
[V,F].forEach(function(B){B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});up()})})});up()});