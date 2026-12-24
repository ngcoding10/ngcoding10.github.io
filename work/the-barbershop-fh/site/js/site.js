window.HOURS = [[["09:30","18:00"]],[["09:30","19:30"]],[["09:30","19:30"]],[["09:30","19:30"]],[["09:30","19:30"]],null,null];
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
(function(){var LAT=40.72,LON=-73.845,BEF=60;var R=document.querySelector('[data-week]');function sun(t){var J=t/864e5+2440587.5,n=Math.round(J-2451545),s=n-LON/360,q=Math.PI/180,M=(357.5291+.98560028*s)%360,C=1.9148*Math.sin(M*q)+.02*Math.sin(2*M*q)+.0003*Math.sin(3*M*q),L=(M+C+282.9372)%360,T=2451545+s+.0053*Math.sin(M*q)-.0069*Math.sin(2*L*q),D=Math.asin(Math.sin(L*q)*Math.sin(23.4397*q)),w=Math.acos((Math.sin(-.833*q)-Math.sin(LAT*q)*Math.sin(D))/(Math.cos(LAT*q)*Math.cos(D)))/q;return{set:(T+w/360-2440587.5)*864e5,d:D/q}}
var TZ='America/New_York';function f(t,o){o.timeZone=TZ;return new Intl.DateTimeFormat('en-US',o).format(new Date(t))}function hm(t){return f(t,{hour:'numeric',minute:'2-digit'}).replace(/\u202f/g,' ')}
var ny=new Date(new Date().toLocaleString('en-US',{timeZone:TZ})),noon=Date.UTC(ny.getFullYear(),ny.getMonth(),ny.getDate(),17),add=(5-ny.getDay()+7)%7,F0=noon+add*864e5;
var st=document.querySelector('.scene'),sn=document.querySelector('.scene .sun'),q=function(s){return document.querySelector(s)};
var LEAF=[null,null,'#c9b06a','#b9c06a','#8d9c55','#5a8455','#46704e','#46704e','#7b8447','#dd8433','#b9552f',null];
function show(){var t=F0+(+R.value)*7*864e5,s=sun(t),c=s.set-BEF*6e4;q('[data-fd]').textContent=(+R.value===0?(add===0?'Today, ':'This Friday, '):'Friday, ')+f(t,{month:'long',day:'numeric'});q('[data-fc]').textContent=hm(c);q('[data-fs]').textContent=hm(s.set);sn.style.transform='translateX('+(560+s.d/23.44*128)+'px)';var m=+f(t,{month:'numeric'})-1;st.style.setProperty('--leaf',LEAF[m]||'transparent');R.setAttribute('aria-valuetext',f(t,{month:'long',day:'numeric'})+', closes at '+hm(c))}
R.addEventListener('input',show);show();
var fc=sun(F0).set-BEF*6e4;document.querySelectorAll('[data-fri-now]').forEach(function(e){e.textContent='an hour before sunset, '+hm(fc)+(add===0?' today':' this week')});
function patch(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:TZ})),d=n.getDay(),m=n.getHours()*60+n.getMinutes(),x=null,o=null;if(d===5){var c=new Date(new Date(sun(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate(),17)).set-BEF*6e4).toLocaleString('en-US',{timeZone:TZ})),cm=c.getHours()*60+c.getMinutes();if(m<cm){x='Friday: closes at '+hm(sun(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate(),17)).set-BEF*6e4)+' today'}else x='Closed now, opens Sunday at 9:30 AM';}else if(d===4&&m>=1170)x='Closed now, open tomorrow until '+hm(fc);if(x)document.querySelectorAll('[data-open-status]').forEach(function(e){e.setAttribute('data-open-status',/^Closed/.test(x)?'closed':'friday');e.querySelector('[data-open-text]').textContent=x})}
patch();setInterval(patch,60000)})();