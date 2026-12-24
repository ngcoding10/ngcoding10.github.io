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
(function(){var h=document.querySelector('[data-room]');if(!h)return;var R=[{"id":"me","l":"Just me","t":"Private session","m":"50 minutes","p":"$200","d":"One to one, on the mat, built around what you want to work on.","href":"https://www.samanthapellpilates.com/booking-calendar/parasympathetic-pilates-private","go":"Book a private"},{"id":"two","l":"Two of us","t":"Duet","m":"50 minutes","p":"Price varies","d":"Bring a partner or a friend. Two mats, one teacher.","href":"https://www.samanthapellpilates.com/booking-calendar/parasympathetic-pilates-duet","go":"Book a duet"},{"id":"zoom","l":"On Zoom","t":"By video","m":"50 minutes","p":"$200","d":"The same private session with the laptop at the end of the mat. Handy if you live outside New York.","href":"https://www.samanthapellpilates.com/booking-calendar/parasympathetic-pilates-private","go":"Book by video"},{"id":"soon","l":"Expecting","t":"Perinatal Pilates","m":"1 hour","p":"$220","d":"For every stage of pregnancy, whether you’re new to Pilates or have done it for years.","href":"https://www.samanthapellpilates.com/booking-calendar/perinatal-pilates","go":"Book perinatal"},{"id":"kid","l":"My child","t":"Anatomy assessment for children","m":"1 hour","p":"$220","d":"A look at how your child stands and moves, at home. A parent or guardian stays in the room.","href":"https://www.samanthapellpilates.com/booking-calendar/anatomy-assessment-for-children-1","go":"Book for a child"},{"id":"office","l":"The office","t":"Classes at work","m":"1 hour","p":"Price varies","d":"Push the conference table back and bring the whole team.","href":"https://www.samanthapellpilates.com/booking-calendar/corporate-pilates-classes","go":"Ask for a date"}],q=function(s){return h.querySelector(s)};
h.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){var x=R[+b.dataset.w],a=q('[data-go]');h.querySelectorAll('[data-w]').forEach(function(o){o.setAttribute('aria-pressed',o===b)});h.querySelectorAll('[data-v]').forEach(function(g){g.style.display=g.dataset.v===x.id?'':'none'});q('[data-t]').textContent=x.t;q('[data-m]').textContent=x.m;q('[data-p]').textContent=x.p;q('[data-d]').textContent=x.d;a.textContent=x.go;a.href=x.href})})})();