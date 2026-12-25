window.HOURS = [[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]]];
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
(function(){var s=document.querySelector('.pt');if(s){var F={"tartan":["red tartan",1],"wave":["indigo wave print",1],"gingham":["green gingham",0],"bloom":["flower print",1],"stripe":["blue stripe",0],"denim":["washed denim",1],"hound":["houndstooth wool",1],"dots":["mustard dots",0],"linen":["plain linen",0],"star":["asanoha print",1]},K=Object.keys(F),N=["the left sleeve","the right sleeve","the left forearm","the right forearm","the left shoulder","the right shoulder","the left chest","the right side","the left hem","the pocket"],W=["none","one","two","three","four","five","six","seven","eight","nine","ten"],c=["bloom","stripe","hound","dots","denim","tartan","wave","linen","gingham","star"],pc=s.querySelectorAll('[data-pc]'),say=document.querySelector('.ps1'),n=document.querySelector('.ps2'),sw=s.querySelector('.swg');
function cnt(){return c.filter(function(k){return F[k][1]}).length}function set(i,k){c[i]=k;pc[i].setAttribute('fill','url(#p'+i+'-'+k+')')}function cap(t){return t[0].toUpperCase()+t.slice(1)}
function tell(t){var v=cnt();say.textContent=t;n.textContent='Made of '+W[v]+' old '+(v===1?'cloth':'cloths')+' and '+W[10-v]+' new '+(10-v===1?'one.':'ones.')}
pc.forEach(function(p,i){p.addEventListener('click',function(){var k=K[(K.indexOf(c[i])+1)%K.length];set(i,k);tell(cap(N[i])+' is now '+F[k][0]+(F[k][1]?', vintage.':', new.'))})});
document.querySelector('.again').addEventListener('click',function(){var last;c.forEach(function(x,i){var k;do{k=K[Math.floor(Math.random()*K.length)]}while(k===last||k===x);last=k;set(i,k)});tell('Sewn again from ten other cloths.');sw.classList.remove('go');void sw.getBoundingClientRect();sw.classList.add('go')})}
var now=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York'}).format(new Date());document.querySelectorAll('[data-shows]').forEach(function(u){var L=u.querySelectorAll('[data-until]'),k=0;L.forEach(function(l){if(l.dataset.until<now)l.hidden=true;else k++});u.querySelector('.none').hidden=k>0})})();