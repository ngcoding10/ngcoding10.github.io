window.HOURS = [[["11:00","20:00"]],[["10:30","20:30"]],[["10:30","20:30"]],[["10:30","20:30"]],[["10:30","20:30"]],[["10:30","20:30"]],[["10:00","20:30"]]];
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
(function(){var D=[[["The Classic","$18","A plain manicure"],["Minty Signature","$22","The salon’s own"],["Keratin Gloves","$25","Manicure with keratin gloves"],["Dazzle Dry","$31","Manicure with Dazzle Dry polish"],["Color Gel","$43","Taking gel off is $10"],["Milk & Honey","$50","An organic manicure"],["Lemongrass & Green Tea","$50","An organic manicure"],["Powder Gel","$54","Taking it off is $10"],["Hard Gel","$55","Manicure with hard gel"],["Lavender & Mint","$55","An organic manicure"],["Powder extensions","$73","A full set"],["Gel-X tips","$85","Aprés Gel-X"]],[["The Classic","$31","A plain pedicure"],["Minty Signature","$37","Sea salt, then a sugar scrub"],["Dazzle Dry","$43","Pedicure with Dazzle Dry polish"],["Callus Pedi","$45","For rough heels"],["Lemongrass & Green Tea","$51","With a mask and a foot massage"],["Color Gel","$53","Taking gel off is $10"],["Milk & Honey","$65","With white chocolate"],["Powder Gel","$69","Taking it off is $10"],["Jasmine Coconut","$70","For sensitive skin"],["Lavender & Mint","$79","The full herbal one"],["Mini Me","$25","For kids under 10"],["Polish change","$20","Only the color"]]],q=function(s){return document.querySelector(s)},M=document.querySelectorAll('.mnt button'),S=document.querySelectorAll('.tin__t button');
function show(s,i){var x=D[s][i];q('[data-n]').textContent=x[0];q('.lid [data-p]').textContent=x[1];q('.lid [data-d]').textContent=x[2]||'';M.forEach(function(m){m.setAttribute('aria-pressed',+m.dataset.s===s&&+m.dataset.i===i)})}
M.forEach(function(m){m.addEventListener('click',function(){show(+m.dataset.s,+m.dataset.i)})});S.forEach(function(b,k){b.addEventListener('click',function(){S.forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.mnt').forEach(function(g){g.hidden=+g.dataset.g!==k});show(k,4)})});
var P=q('.pt');if(P){var r=P.querySelector('input'),R=P.querySelectorAll('[data-rate]'),t=+R[0].dataset.rate;function up(){var v=Math.ceil(+P.dataset.goal/(r.value*t));P.querySelector('[data-sp]').textContent='$'+r.value;P.querySelector('[data-v]').textContent=v+(v===1?' visit':' visits')}r.addEventListener('input',up);R.forEach(function(b){b.addEventListener('click',function(){t=+b.dataset.rate;R.forEach(function(x){x.setAttribute('aria-pressed',x===b)});up()})})}})();