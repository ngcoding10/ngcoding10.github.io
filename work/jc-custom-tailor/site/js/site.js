window.HOURS = [null,[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["08:00","17:00"]]];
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
(function(){var h=document.querySelector('.hero');if(!h||!h.querySelector('.sp'))return;var T=[["Cranberry","#a3203a"],["Rust","#a8431a"],["Olive","#5f6416"],["Forest","#1d6644"],["Teal","#0e6573"],["Navy","#234790"],["Plum","#6d3183"],["Charcoal","#3a3632"]],X=[54,147.1,240.3,333.4,426.6,519.7,612.9,706],S=[["Wedding dresses and gowns","Walk in with the gown, no appointment needed. Bring the shoes too, so the hem comes out right."],["Women’s alterations","Repaired, resized or restyled. Say what bothers you about it and start from there."],["Men’s alterations","Jackets, suits and coats, changed to fit the person wearing them."],["Pants and jeans","Put them on, stand straight, and the tailor marks where they should stop."]],R=document.documentElement.style,B=h.querySelectorAll('[data-t]'),G=h.querySelectorAll('[data-s]'),P=h.querySelectorAll('.pc'),C=h.querySelectorAll('.cn'),n=h.querySelector('.swt'),E=["M640 398C704 470 700 686 556 667","M640 398C704 470 700 682 490 663","M640 398C704 470 700 682 480 663","M640 398C704 470 700 698 490 679"],cur=1;
function path(x){return 'M'+x+' 40C'+(x+34)+' 150 '+(x<380?x-40:x+40)+' 210 '+(x+640)/2+' 236S700 250 676 330Q660 384 640 398'}
function sew(){var p=P[cur];p.classList.remove('go');void p.getBoundingClientRect();p.classList.add('go')}
function thr(i){B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});C.forEach(function(c,k){c.classList.toggle('on',k===i)});['--th','--acc','--btn'].forEach(function(v){R.setProperty(v,T[i][1])});h.querySelectorAll('.run').forEach(function(r){r.setAttribute('d',path(X[i]))});sew()}
function gar(i){cur=i;G.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});P.forEach(function(p,k){p.style.display=k===i?'':'none'});h.querySelector('.tail').setAttribute('d',E[i]);n.innerHTML='<strong>'+S[i][0]+'</strong><p>'+S[i][1]+'</p>';sew()}
B.forEach(function(b,i){b.addEventListener('click',function(){thr(i)})});G.forEach(function(b,i){b.addEventListener('click',function(){gar(i)})});C[4].classList.add('on');sew()})();(function(){var e=document.querySelector('[data-same] span');if(!e)return;var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=n.getDay(),m=n.getHours()*60+n.getMinutes(),N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];if(d&&m<570){var l=570-m,h=Math.floor(l/60);e.textContent=(h?h+' hr ':'')+l%60+' min left for today'}else{var k=(d+1)%7;if(!k)k=1;e.textContent='AM. Next chance: '+(k===(d+1)%7?'tomorrow, ':'')+N[k]+' morning'}})();