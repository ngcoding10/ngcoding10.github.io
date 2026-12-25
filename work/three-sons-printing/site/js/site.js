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
(function(){var r=document.querySelector('.oo');if(!r)return;var q=function(s){return r.querySelector(s)},B=r.querySelectorAll('[data-ot]'),n=q('[data-on]'),pan=q('[data-pan]'),all=q('[data-oall]'),L=q('[data-ol]');
function names(){var v=n.value.trim()||' ';r.querySelectorAll('[data-name]').forEach(function(t){t.textContent=t.hasAttribute('data-caps')?v.toUpperCase():v;var s=+t.dataset.size,w=+t.dataset.fit;t.setAttribute('font-size',s);var k=t.getComputedTextLength();if(k>w)t.setAttribute('font-size',s*w/k)});link()}
function link(){var a=[];B.forEach(function(b){if(b.getAttribute('aria-pressed')==='true')a.push(b.textContent)});L.href='mailto:info@threesonsprinting.com?subject='+encodeURIComponent('Quote for '+(n.value.trim()||'a new shop'))+'&body='+encodeURIComponent('Hi,\n\nCould I get a quote for these?\n\n'+a.map(function(x){return '- '+x}).join('\n')+'\n\nName of the business: '+n.value.trim()+'\nMy phone: \n');all.textContent=a.length===B.length?'Start bare':'Do it all'}
function move(id){var w=q('.oo__s').clientWidth;if(w>=900){return}pan.style.transform=id==='van'?'translateX(-220px)':id==='lawn'?'translateX(120px)':''}
function put(id,v){r.querySelectorAll('[data-t="'+id+'"]').forEach(function(x){x.classList.toggle('on',v)})}
B.forEach(function(b){var id=b.dataset.ot;put(id,b.getAttribute('aria-pressed')==='true');b.addEventListener('click',function(){var v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);put(id,v);move(id);link()})});
all.addEventListener('click',function(){var v=all.textContent!=='Start bare';B.forEach(function(b){b.setAttribute('aria-pressed',v);put(b.dataset.ot,v)});move('');link()});n.addEventListener('input',names);
r.querySelectorAll('[data-oc]').forEach(function(b){b.addEventListener('click',function(){var c=b.dataset.oc.split(',');['--oa','--od','--ol'].forEach(function(k,i){r.style.setProperty(k,c[i])});r.querySelectorAll('[data-oc]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});
names();if(document.fonts)document.fonts.ready.then(names)})();
(function(){if(!matchMedia('(min-width:960px)').matches)return;var r=document.querySelector('[data-menu]');if(!r)return;var t=r.querySelectorAll('[data-tab]');r.classList.add('q2all');r.querySelectorAll('.mn__p').forEach(function(p,i){p.hidden=false;var h=document.createElement('h3');h.textContent=t[i]?t[i].textContent:'';p.prepend(h)})})();