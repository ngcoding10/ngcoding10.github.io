window.HOURS = [null,[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],null];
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
(function(){var sv=document.querySelector('[data-en]');if(!sv)return;var R=[["Priya","Gold frame","Tuesday"],["Mr. Cohen","Winter coat","Friday"],["Marisol","Class photo","Monday"],["Theo","Bicycle","Saturday"]],Y=["Mailing","Any weekday"],LINE="Your {b} is ready. Come by on {c} and we will have it waiting at the front desk.",q=function(s){return document.querySelector(s)},cur=0,busy=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
function T(s,a,p){var e=document.createElementNS(NS,s);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function write(i){var r=i<R.length?R[i]:[(q('[data-you]').value.trim()||'You'),Y[0],Y[1]],n=q('[data-dn]');n.textContent='Dear '+r[0]+',';n.setAttribute('font-size',68);var w=n.getComputedTextLength();if(w>450)n.setAttribute('font-size',68*450/w);q('[data-wn]').textContent=r[0];
var g=q('[data-db]');g.innerHTML='';var parts=[];LINE.split(/(\{[bc]\})/).forEach(function(p){if(p==='{b}'||p==='{c}'){var v=r[p==='{b}'?1:2];(p==='{b}'?v.charAt(0).toLowerCase()+v.slice(1):v).split(' ').forEach(function(x){parts.push([x,1])})}else p.split(' ').forEach(function(x){if(x)parts.push([x,0])})});
var x=92,y=244,H=[];parts.forEach(function(p,j){var glue=/^[.,!?]/.test(p[0]),t=T('text',{x:0,y:0},g);t.textContent=p[0];if(p[1])t.setAttribute('style','font-weight:700');var L=t.getComputedTextLength();if(glue)x-=8;if(x+L>540){x=92;y+=39}t.setAttribute('x',x);t.setAttribute('y',y);if(p[1])H.push([x,y,L]);x+=L+8});
H.forEach(function(h,j){var n=H[j+1],e=n&&n[1]===h[1]&&n[0]-h[0]-h[2]<9?n[0]-h[0]:h[2]+4,b=T('rect',{x:h[0]-4,y:h[1]-25,width:e+(n&&n[1]===h[1]&&n[0]-h[0]-h[2]<9?0:4),height:33,fill:'#ffe08a'});g.insertBefore(b,g.firstChild)})}
function mark(i){cur=i;document.querySelectorAll('[data-r]').forEach(function(d,j){d.classList.toggle('on',j===i);var b=d.querySelector('button');if(b)b.setAttribute('aria-pressed',j===i)})}
function go(i){if(i===cur&&i<R.length)return;mark(i);if(still){write(i);return}clearTimeout(busy);sv.classList.remove('off','new');sv.classList.add('in');busy=setTimeout(function(){sv.classList.add('off');busy=setTimeout(function(){write(i);sv.classList.add('new');sv.classList.remove('off');sv.getBoundingClientRect();busy=setTimeout(function(){sv.classList.remove('new');busy=setTimeout(function(){sv.classList.remove('in')},330)},40)},340)},330)}
document.querySelectorAll('[data-r]').forEach(function(d,i){var b=d.querySelector('button');if(b)b.addEventListener('click',function(){go(i)})});var you=q('[data-you]');you.addEventListener('focus',function(){if(cur!==R.length)go(R.length)});you.addEventListener('input',function(){if(!sv.classList.contains('in'))write(R.length)});
write(0);if(document.fonts)document.fonts.ready.then(function(){write(cur)})})();