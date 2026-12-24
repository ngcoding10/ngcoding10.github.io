window.HOURS = [null,[["07:00","17:30"]],[["07:00","17:30"]],[["07:00","17:30"]],[["07:00","17:30"]],[["07:00","17:30"]],[["07:00","13:00"]]];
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
(function(){var w=document.querySelector('[data-lw]');if(w){var F=[{"p":"ball","n":"Ball joints","d":"The hinge the wheel turns on. When it's worn there is play in it, and you hear it."},{"p":"tie","n":"Tie rod ends","d":"They pass your steering on to the wheels. Loose ones also wear a tire down on one edge."},{"p":"strut","n":"Struts and shocks","d":"They stop the spring after one bounce. Tired ones let the nose dive when you brake."},{"p":"spring","n":"Springs","d":"They hold the car up. A broken one drops its corner and can rub on the tire."},{"p":"rotor","n":"Pads and rotors","d":"A squeal is the pads getting thin. Grinding is metal on metal, so don't wait."},{"p":"caliper","n":"Calipers and hoses","d":"One side is squeezing harder than the other: a sticking caliper or a tired hose."}],ID=["Still on the ground","Tap what you feel and the car goes up."],UP="Lift it",DN="Let it down",B=document.querySelectorAll('[data-f]'),lb=document.querySelector('[data-lift]'),n=document.querySelector('[data-fn]'),t=document.querySelector('[data-fd]'),up=false,Z={ball:[196,-86,2.500],tie:[168,-136,2.300],strut:[176,-226,1.350],spring:[176,-276,1.900],rotor:[226,-114,1.500],caliper:[222,-160,2.500]};
function lift(v){up=v;w.classList.toggle('up',v);w.style.setProperty('--l',v?1:0);lb.textContent=v?DN:UP}
function pick(i){B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});w.classList.toggle('has',i>=0);w.querySelectorAll('.pt').forEach(function(g){var h=i>=0&&g.dataset.p===F[i].p;if(h)g.style.setProperty('--k','#ff3324');else g.style.removeProperty('--k')});n.textContent=i<0?ID[0]:F[i].n;t.textContent=i<0?ID[1]:F[i].d;if(i>=0){var z=Z[F[i].p];w.querySelector('[data-lz]').setAttribute('transform','translate(0 -134) scale('+z[2]+') translate('+(-z[0])+' '+(-z[1])+')');w.querySelector('[data-ll]').setAttribute('d','M'+z[0]+' '+(z[1]-236)+'L'+z[0]+' -200L60 -134')}}
B.forEach(function(b,i){b.addEventListener('click',function(){pick(i);lift(true)})});lb.addEventListener('click',function(){if(up){pick(-1);lift(false)}else lift(true)});
pick(0);lift(true)}
var rd=document.querySelector('[data-rd]');if(rd){var S=JSON.parse(rd.dataset.say),I=rd.querySelectorAll('[data-r]'),o=rd.querySelector('[data-rs]');I.forEach(function(x){x.addEventListener('change',function(){var k=0;I.forEach(function(y){if(y.checked)k++});o.textContent=!k?S.none:k===I.length?S.all:S.some.replace('#',I.length-k)})})}})();