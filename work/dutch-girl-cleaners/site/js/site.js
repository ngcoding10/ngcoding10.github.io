window.HOURS = [null,[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["08:00","14:00"]]];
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
(function(){var W=document.querySelector('.dwall');if(!W)return;var D=[["Dry cleaning","Each piece is looked over first. Then it is dry cleaned, wet cleaned or cleaned by hand, whichever suits the cloth."],["Shirts, washed and pressed","Stains out, collar and cuffs pressed, and a missing or broken button replaced."],["Table and bed linens","Tablecloths, sheets, shams, duvet covers, blankets, comforters, bedspreads and quilts."],["Evening and wedding gowns","Sequins, beads and delicate cloth. Wedding gowns can be cleaned and preserved."],["Alterations and repairs","Hems, zippers, patches and buttons. Clothes taken in or let out, with a fitting."],["Leather and suede","Cleaned, dyed and refinished. Rips can be mended and linings replaced."],["Pillows","Cleaned, fluffed and sanitized. If the cover is worn out, it gets a new one."],["Free pickup and delivery","Call us and ask for a pickup. Delivery back to you is free too."]],c=W.querySelector('.cart'),B=W.querySelectorAll('[data-tl]');B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var t=D[+b.dataset.tl];c.innerHTML='<strong>'+t[0]+'</strong><p>'+t[1]+'</p>'})})})();
(function(){if(!matchMedia('(max-width:759px)').matches)return;var N=1,P={},G=[].slice.call(document.querySelectorAll('.plist')),I=document.querySelector('.mn__find input');G.forEach(function(g){var h=g.querySelector('h3');if(!h)return;var pt=g.closest('.mn__part'),k=pt?pt.id:'a';P[k]=(P[k]||0)+1;var first=P[k]<=N,b=document.createElement('button');b.type='button';b.className='q2f';b.textContent=h.textContent;h.textContent='';h.appendChild(b);function set(o){b.setAttribute('aria-expanded',o);g.classList.toggle('q2-shut',!o)}set(first);b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});g.q2=set;g.q1=first});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(t&&t.q2)t.q2(true)},true);if(I)I.addEventListener('input',function(){var q=I.value.trim();G.forEach(function(g){if(g.q2)g.q2(q?true:g.q1)})})})();