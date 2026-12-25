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
(function(){var F=document.querySelector('[data-spots]');if(F){var I=[].slice.call(F.querySelectorAll('input')),full=+F.dataset.spots,S=F.querySelector('[data-sum]'),P=F.querySelector('[data-say]');
function up(){var t=0,k=[];I.forEach(function(x){F.classList.toggle('on-'+x.value,x.checked);if(x.checked){t+=+x.dataset.p;k.push(x.dataset.n.toLowerCase())}});S.textContent='$'+(t>full?full:t);
P.textContent=t>full?'Ask for the full face, $'+full+'. One by one these would be $'+t+'.':!k.length?'Nothing picked yet.':(k.length>1?k.slice(0,-1).join(', ')+' and '+k[k.length-1]:k[0]).replace(/^./,function(q){return q.toUpperCase()})+', threaded.'}
I.forEach(function(x){x.addEventListener('change',up)});up()}
var A=document.querySelector('[data-pass]');if(A){var r=A.querySelector('input'),g=A.querySelector('svg'),t=A.querySelector('[data-tw]'),h=[].slice.call(A.querySelectorAll('.sr')),l=A.querySelector('[data-pl]'),say=JSON.parse(A.dataset.say),M=[262,262,262,258,252,247,241,236,232,224,215,207,198,190,183,175,169,162,156,151,146,142,138,135,133,132,133,135,138,142,148,154,161,169,177,187,197,199,199,199,199];
function go(){var v=+r.value/100,x=v*1040-10,i=Math.min(39.99,Math.max(0,v*40)),y=M[i|0]+(M[(i|0)+1]-M[i|0])*(i%1);t.setAttribute('transform','translate('+x+' '+y+') rotate('+(-16+v*42)+')');h.forEach(function(q){q.classList.toggle('x',+q.dataset.x<x)});l.textContent=say[v>.97?1:0]}
r.addEventListener('input',go);var on=false;function mv(e){var b=g.getBoundingClientRect();r.value=Math.round((e.clientX-b.left)/b.width*100);go()}g.addEventListener('pointerdown',function(e){on=true;try{g.setPointerCapture(e.pointerId)}catch(q){}mv(e)});g.addEventListener('pointermove',function(e){if(on)mv(e)});['pointerup','pointercancel'].forEach(function(n){g.addEventListener(n,function(){on=false})});go()}
})();