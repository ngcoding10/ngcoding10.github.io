window.HOURS = [null,null,[["17:00","23:00"]],[["10:30","17:30"]],[["17:00","23:00"]],[["10:30","17:30"]],[["10:30","17:30"]]];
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
(function(){var B=document.querySelector('[data-fade]');if(!B)return;var D=[{"n":"In the chair","h":"#33301a","o":1,"l":"Fresh line under a bandage. Keep it on for 30 to 45 minutes.","r":"Dark wet paste. It takes about 45 minutes to dry, longer in the cold."},{"n":"That night","h":"#ef6a14","o":1,"l":"Washed by hand with antibacterial soap, then a thin layer of ointment.","r":"After 4 to 8 hours the paste peels off, and what is under it is bright orange."},{"n":"Day 1","h":"#c94a10","o":1,"l":"A little seepage is normal. Wash, pat dry, let it air, then ointment.","r":"Going darker by the hour. Keep it away from water for the first 24."},{"n":"Day 2","h":"#7c2710","o":1,"l":"Still washing. A thin layer of ointment three or four times a day.","r":"As dark as it gets, a deep reddish brown."},{"n":"Day 4","h":"#8f3514","o":0.8,"l":"Off the ointment and on to an unscented lotion.","r":"Past its peak. It starts to fade a little each day."},{"n":"Day 7","h":"#a84c1e","o":0.46,"l":"It may scab or peel. That is normal. Don’t pick, don’t scratch.","r":"Most stains last 7 to 10 days, longest on hands and feet."},{"n":"Day 10","h":"#b8622e","o":0.12,"l":"Still there. It will be there next year too.","r":"All but gone. Time for another one."}],h=B.querySelector('.fd__h'),i=B.querySelector('input'),o=B.querySelector('output'),l=B.querySelector('[data-l]'),r=B.querySelector('[data-r]');i.addEventListener('input',function(){var x=D[+i.value];h.style.color=x.h;h.style.opacity=x.o;o.textContent=x.n;l.textContent=x.l;r.textContent=x.r})})();
(function(){var s=document.querySelector('.q2ip'),b=s&&s.querySelector('button');if(!b)return;var F=s.querySelectorAll('figure'),k=s.querySelector('.q2ip__k'),i=0,t=0;b.addEventListener('click',function(){t+=360;k.style.transform='rotate('+t+'deg)';s.classList.remove('go');void s.offsetWidth;F[i].hidden=true;i=(i+1)%F.length;F[i].hidden=false;s.classList.add('go')})})();