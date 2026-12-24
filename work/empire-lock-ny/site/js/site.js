window.HOURS = [null,[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["10:00","16:00"]]];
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
(function(){var h=document.querySelector('.hero');if(h&&h.querySelector('.fb')){var F=[{"k":"home","t":"Locked out at home","d":"Emergency lockouts, new locks and replacements for apartments and houses.","h":"tel:+17185990464","l":"Call (718) 599-0464"},{"k":"shop","t":"Locks for a business","d":"Installation and replacement for shops, offices and other commercial doors.","h":"#quote","l":"Ask for a quote"},{"k":"car","t":"Car and transponder keys","d":"Keys with a chip inside, copied, and help when you are locked out of the car.","h":"tel:+17185990464","l":"Call with the make and year"},{"k":"copy","t":"A copy of a key","d":"Bring the key to the counter on Grand Street, Monday to Saturday.","h":"https://www.google.com/maps/search/?api=1&query=Empire%20Lock%20NY%2C%20648%20Grand%20Street%2C%20Brooklyn%2C%20NY%2011211","l":"Get directions"}],B=h.querySelectorAll('[data-b]'),w=h.querySelector('.fbw'),p=h.querySelector('.fp'),bl=h.querySelectorAll('.bd'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,tm;
function go(i){var f=F[i];B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});p.innerHTML='<h2>'+f.t+'</h2><p>'+f.d+'</p><a href="'+f.h+'">'+f.l+'</a>';function sw(){bl.forEach(function(b){b.style.display=b.dataset.k===f.k?'':'none'});w.classList.remove('shut')}clearTimeout(tm);w.classList.add('blink');setTimeout(function(){w.classList.remove('blink')},700);if(still)return sw();w.classList.add('shut');tm=setTimeout(sw,300)}
B.forEach(function(b,i){b.addEventListener('click',function(){go(i)})})}
document.querySelectorAll('.dy').forEach(function(e){var C=JSON.parse(e.dataset.dy);function f(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),c=C[n.getDay()],q=e.querySelector('.dy__c');e.querySelector('.dy__n').style.left=(n.getHours()*60+n.getMinutes())/14.4+'%';q.style.display=c?'':'none';if(c){q.style.left=c[0]/.24+'%';q.style.width=(c[1]-c[0])/.24+'%'}}f();setInterval(f,60000)})})();