window.HOURS = [[["12:00","18:00"]],[["11:30","19:30"]],[["11:30","19:30"]],[["11:30","19:30"]],[["11:30","19:30"]],[["11:30","19:30"]],[["11:00","19:30"]]];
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
(function(){var r=document.querySelector('.cp');if(r){var S=[[50,0.5],[1000,0.6],[4000,0.7]],lo=50,hi=10000,q=function(s){return document.querySelector(s)},ck=q('.ck__p'),cs=q('.ck__s'),pv=q('.pv'),sh=q('.sv'),st=document.querySelectorAll('[data-fx]'),bg=q('.bg'),tm;function u(n){return'$'+Math.round(n).toLocaleString('en-US')}
function val(){var v=lo*Math.pow(hi/lo,r.value/1000),k=v<500?10:v<2000?25:v<5000?50:100;return Math.max(lo,Math.min(hi,Math.round(v/k)*k))}
function up(a){var p=val(),s=0;S.forEach(function(x){if(p>=x[0])s=x[1]});ck.textContent=u(p*s);cs.textContent=Math.round(s*100)+'% of '+u(p);pv.textContent=u(p);sh.textContent=u(p*s);r.setAttribute('aria-valuetext',u(p)+', you get '+u(p*s));st.forEach(function(e){e.textContent=u(p*e.dataset.fx)});if(a){bg.classList.add('nudge');clearTimeout(tm);tm=setTimeout(function(){bg.classList.remove('nudge')},260)}}
r.addEventListener('input',function(){up(1)});up()}
document.querySelectorAll('[data-names]').forEach(function(n){var i=n.querySelector('input'),L=[].slice.call(n.querySelectorAll('li')),s=n.querySelector('.nms__s'),base=s.textContent;function f(t){return t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')}i.addEventListener('input',function(){var v=f(i.value),c=0;L.forEach(function(l){var h=v&&f(l.textContent).indexOf(v)>=0;l.classList.toggle('hit',!!h);l.classList.toggle('dim',!!v&&!h);if(h)c++});s.textContent=!v?base:c?(c===1?'Yes, it’s on the list.':c+' names match.'):'Not on this list, but the list isn’t everything. Call and ask.'})})})();