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
(function(){var sv=document.querySelector('[data-hv]');if(sv){var sg=sv.querySelector('[data-sg]'),go=document.querySelector('[data-hg]'),y=0,LOW=330,raf=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches,UP="Put it up",DN="Take it down";
function set(v){y=Math.max(0,Math.min(LOW,v));sg.setAttribute('transform','translate(0 '+y.toFixed(1)+')');sv.classList.toggle('up',y<1);go.textContent=y<1?DN:UP}
function to(b,ms){cancelAnimationFrame(raf);if(still){set(b);return}var a=y,t0=0;raf=requestAnimationFrame(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;set(a+(b-a)*e);if(k<1)raf=requestAnimationFrame(f)})}
go.addEventListener('click',function(){to(y<1?LOW:0,y<1?1300:1900)});var d0=null;function at(e){var b=sv.getBoundingClientRect();return (e.clientY-b.top)/b.height*760}
sg.addEventListener('pointerdown',function(e){cancelAnimationFrame(raf);d0=at(e)-y;sg.setPointerCapture(e.pointerId);e.preventDefault()});sg.addEventListener('pointermove',function(e){if(d0!==null)set(at(e)-d0)});['pointerup','pointercancel'].forEach(function(n){sg.addEventListener(n,function(){if(d0===null)return;d0=null;if(y>0&&y<150)to(0,500)})});
var B=document.querySelectorAll('[data-s]'),S=sv.querySelectorAll('[data-si]');B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});S.forEach(function(x,j){x.style.display=j===i?'':'none'});if(!still)set(LOW);to(0,1700)})});
if(!still){set(LOW);setTimeout(function(){if(y===LOW)to(0,2200)},700)}}
var g=document.querySelector('[data-gt]');if(g){var D=JSON.parse(document.querySelector('[data-gj]').textContent),G=g.querySelectorAll('[data-g]'),I=g.querySelectorAll('[data-gi]');G.forEach(function(b,i){b.addEventListener('click',function(){G.forEach(function(x){x.setAttribute('aria-pressed',x===b)});I.forEach(function(x,j){x.style.display=j===i?'':'none'});g.querySelector('[data-gd]').textContent=D[i]})});var n=g.querySelector('[data-gi-no]');n.addEventListener('input',function(){var t=g.querySelector('[data-gn]');t.textContent=n.value;t.setAttribute('font-size',46);var w=t.getComputedTextLength();if(w>112)t.setAttribute('font-size',46*112/w)});n.dispatchEvent(new Event('input'));if(document.fonts)document.fonts.ready.then(function(){n.dispatchEvent(new Event('input'))})}})();