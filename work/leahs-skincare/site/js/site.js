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
(function(){var H=document.querySelector('.hero'),r=document.querySelector('[data-tr]');if(r){var t=H.querySelector('[data-tw]'),s=[].slice.call(H.querySelectorAll('.sr')),L=document.querySelector('label[for=tr-r]'),W=["Pull the thread across","Start, arch, end"];
var mid=function(q){q=Math.min(1,Math.max(0,q));return 196-122*Math.sin(Math.min(1,q/.64)*1.5708)+(q>.64?Math.pow((q-.64)/.36,1.7)*96:0)},half=function(q){q=Math.min(1,Math.max(0,q));return q<.16?40+q*105:57*(1-Math.pow((q-.16)/.84,1.35))+2.5};
function u(){var q=r.value/100,x=20+q*980,k=(x-60)/880;t.setAttribute('transform','translate('+x.toFixed(1)+' '+(mid(k)+half(k)+20).toFixed(1)+') rotate('+((mid(k+.04)+half(k+.04)-mid(k-.04)-half(k-.04))/70.4*28).toFixed(1)+')');s.forEach(function(e){e.classList.toggle('off',+e.dataset.x<x)});var z=q>.985;H.classList.toggle('done',z);L.textContent=W[z?1:0]}
r.addEventListener('input',u);u();var sv=H.querySelector('.br'),on=false;function mv(e){var b=sv.getBoundingClientRect();r.value=Math.round(((e.clientX-b.left)/b.width*1000-20)/9.8);u()}sv.style.touchAction='pan-y';sv.addEventListener('pointerdown',function(e){on=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}mv(e)});sv.addEventListener('pointermove',function(e){if(on)mv(e)});['pointerup','pointercancel'].forEach(function(n){sv.addEventListener(n,function(){on=false})})}
var b=document.querySelectorAll('[data-sh]');b.forEach(function(x){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});document.querySelectorAll('[data-shape]').forEach(function(g){g.style.display=g.dataset.shape===x.dataset.sh?'':'none'});document.querySelector('[data-sht]').textContent=x.dataset.t})})})();
;(function(){var b=document.querySelectorAll('[data-rm]');b.forEach(function(x){x.addEventListener('click',function(){var s=x.dataset.rm==='1';b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});document.querySelectorAll('.lp [data-a]').forEach(function(p){p.textContent=s?p.dataset.b:p.dataset.a||p.dataset.b;p.classList.toggle('dif',s&&p.dataset.a!==p.dataset.b)});document.querySelectorAll('.lp [data-only]').forEach(function(p){p.hidden=!s})})})})();