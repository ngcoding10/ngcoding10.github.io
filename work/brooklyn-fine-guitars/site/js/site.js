window.HOURS = [[["12:00","17:00"]],null,[["12:30","19:30"]],[["12:30","19:30"]],[["12:30","19:30"]],[["12:30","19:30"]],[["12:00","19:00"]]];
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
(function(){var h=document.querySelector('.pl');if(h){var D=[["Small bodies","Parlor, concert and junior guitars. Easy to hold on a couch and easy to carry.","7 listed, from $499.99 to $4,799.99"],["000 and OM","A deeper waist and a clear, even sound. Good for playing with your fingers.","7 listed, from $849.99 to $3,699.99"],["Dreadnoughts","The wide-shouldered shape Martin made famous. Loud, full, built for strumming.","12 listed, from $399 to $6,699.99"]],B=document.querySelectorAll('[data-sz]'),G=h.querySelectorAll('[data-b]'),n=document.querySelector('.szn');function go(i){B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});G.forEach(function(g){g.classList.toggle('on',+g.dataset.b===i)});n.innerHTML='<strong>'+D[i][0]+'</strong><p>'+D[i][1]+' <b>'+D[i][2]+'.</b></p>'}B.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});go(1)}
document.querySelectorAll('[data-rack]').forEach(function(k){var r=k.querySelector('input'),o=k.querySelector('output'),L=k.querySelectorAll('li'),z='',m='',n=k.querySelector('.rk__n');function up(){var c=0;L.forEach(function(l){var s=+l.dataset.p<=+r.value&&(!z||l.dataset.z===z)&&(!m||l.dataset.m===m);l.hidden=!s;if(s)c++});o.textContent='$'+(+r.value).toLocaleString('en-US');r.style.setProperty('--at',(r.value-r.min)/(r.max-r.min)*100+'%');n.textContent=c?c+(c===1?' guitar':' guitars'):'Nothing in that range. Slide it up, or ask what’s used.'}r.addEventListener('input',up);k.querySelectorAll('.rk__f').forEach(function(f){var B=f.querySelectorAll('button');B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});if('z' in b.dataset)z=b.dataset.z;else m=b.dataset.m;up()})})});up()})})();
(function(){var u=document.querySelector('[data-rack] ul');if(!u)return;var b=document.createElement('button');b.type='button';b.className='btn btn--line q2more';b.textContent='Show them all';u.after(b);u.classList.add('q2-8');b.onclick=function(){u.classList.remove('q2-8');b.remove()};document.querySelector('[data-rack]').addEventListener('input',function(){u.classList.remove('q2-8');b.remove()},{once:true});document.querySelectorAll('.rk__f button').forEach(function(x){x.addEventListener('click',function(){u.classList.remove('q2-8');b.remove()})})})();