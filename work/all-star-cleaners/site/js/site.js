window.HOURS = [null,[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","18:00"]]];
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
(function(){var F=document.querySelector('.fan');if(!F)return;var D=[["Shirts","Washed and pressed","White, striped, five for the week. Laundered and pressed, ready to wear."],["Suits","Dry cleaned, altered too","Cleaned and pressed. If it doesn’t fit any more, the tailor can alter it while it’s here."],["Ugg boots","Cleaned","Salt lines and city slush are what Uggs hate most. Bring them in and they get cleaned here."],["Wedding gowns","Cleaned and preserved","After the party, the gown is cleaned and preserved so it keeps."],["Leather coats","Leather, suede and fur","Skins need their own kind of cleaning. Coats, jackets and fur are all welcome."],["Drapes","Dry cleaned","Drapes and other things from around the house, cleaned like clothes."],["Pants","Hemmed by the tailor","A simple hem or a bigger change. The tailor does both."],["Handbags","Cleaned","Handbags are on the list too. Bring it in and ask what can be done."],["Ties","Dry cleaned","Soup happens. Ties are cleaned and pressed."]],C=[].slice.call(F.querySelectorAll('.cd')),o=document.querySelector('.scout'),k=0,n=C.length;
function show(m){C.forEach(function(c,i){var p=(i-k+n)%n;c.dataset.p=p<3?p:p===n-1?'out':'x'});var t=D[k];o.querySelector('strong').textContent=t[0];o.querySelector('em').textContent=t[1];o.querySelector('p').textContent=t[2];o.querySelector('i').textContent='Card '+(k+1)+' of '+n}
function go(j){k=(k+j+n)%n;show()}F.addEventListener('click',function(){go(1)});document.querySelector('[data-deal]').addEventListener('click',function(){go(1)});document.querySelector('[data-back]').addEventListener('click',function(){go(-1)});
var x0=null;F.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});F.addEventListener('touchend',function(e){if(x0===null)return;var q=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(q)>40){e.preventDefault();go(q<0?1:-1)}});
try{var w=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date()));document.querySelectorAll('[data-bd="'+w+'"]').forEach(function(e){e.classList.add('now')})}catch(e){}})();