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
window.ASK=function(body){document.querySelectorAll('[data-ask]').forEach(function(a){if(a.dataset.ask)a.href='mailto:'+a.dataset.ask+'?subject='+encodeURIComponent(a.dataset.subj)+'&body='+encodeURIComponent(body)})};
(function(){document.querySelectorAll('[data-ah]').forEach(function(r){var i=r.querySelector('[data-ahd]');function up(){if(!i.value)return;var p=i.value.split('-'),now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));now.setHours(0,0,0,0);r.querySelectorAll('[data-ahn]').forEach(function(b){var d=new Date(+p[0],p[1]-1,+p[2]);d.setDate(d.getDate()-b.dataset.ahn);var late=d<now;b.className=late?'late':'';b.textContent=late?'Call first':'by '+d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})})}
var t=new Date();t.setDate(t.getDate()+21);i.value=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);i.addEventListener('input',up);i.addEventListener('change',up);up()})})();
(function(){var V=document.querySelector('[data-rv]');if(V){var J=JSON.parse(document.querySelector('[data-rj]').textContent),cur=0,hot=-1,T=document.querySelector('[data-rs]');
function ring(j){hot=j===hot?-1:j;V.classList.toggle('picked',hot>-1);V.querySelectorAll('.ring').forEach(function(g){g.classList.toggle('hot',g.closest('.on')&&+g.dataset.r===hot&&hot>-1)});document.querySelectorAll('[data-si="'+cur+'"] button').forEach(function(b,i){b.setAttribute('aria-pressed',i===hot)});T.textContent=hot>-1?J[cur].r[hot]:J[cur].d}
var B=document.querySelectorAll('[data-se]');B.forEach(function(b,i){b.addEventListener('click',function(){cur=i;hot=-1;ring(-1);B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});V.querySelectorAll('.sea').forEach(function(s,k){s.classList.toggle('on',k===i)});document.querySelectorAll('[data-si]').forEach(function(s,k){s.hidden=k!==i});V.classList.remove('picked');T.textContent=J[i].d})});
document.querySelectorAll('[data-ri]').forEach(function(b){b.addEventListener('click',function(){ring(+b.dataset.ri)})});V.addEventListener('click',function(e){var g=e.target.closest('.ring[data-r]');if(g)ring(+g.dataset.r)})}
var c=document.querySelector('[data-ct]');if(c){var per=+c.dataset.ct,h=+c.dataset.hrs,I=c.querySelector('[data-cti]'),D=c.querySelector('[data-ctd]');function up(){var n=Math.ceil(I.value/per),o='';for(var i=0;i<n;i++)o+='<i></i>';c.querySelector('[data-ctg]').textContent=I.value;c.querySelector('[data-ctp]').innerHTML=o;c.querySelector('[data-cts]').textContent=n+(n===1?' platter':' platters')+(n===1?' serves ':' serve ')+I.value;var t='';if(D.value){var p=D.value.split('-'),q=new Date(+p[0],p[1]-1,+p[2]);q.setDate(q.getDate()-h/24);t=q.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});var now=new Date();now.setHours(0,0,0,0);c.querySelector('[data-cto]').textContent=q<now?'That is very soon, so call first':'Order by '+t}window.ASK('Hello,\n\nI would like to order platters.\nGuests: '+I.value+'\nDay: '+(D.value||'')+'\nWhat we would like:\nWhere:\n\nThank you')}
var t=new Date();t.setDate(t.getDate()+14);D.value=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);I.addEventListener('input',up);D.addEventListener('input',up);D.addEventListener('change',up);up()}})();