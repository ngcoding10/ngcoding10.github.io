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
(function(){document.querySelectorAll('[data-tally]').forEach(function(f){var I=f.querySelectorAll('[data-a]'),n=f.querySelector('[data-tn]'),t=f.querySelector('[data-tt]');function up(){var k=f.querySelector('[name=ty]:checked').value==='1'?'b':'a',s=0,c=0;I.forEach(function(x){var v=+x.dataset[k];x.closest('label').querySelector('b').textContent='$'+v;if(x.checked){s+=v;c++}});t.textContent='$'+s;n.textContent=c?c+(c===1?' thing':' things')+' ticked':'Tick what you’re having'}f.addEventListener('change',up);up()})})();
(function(){var P={"guasha":50,"led":50,"micro":50,"peel":50,"diamond":50,"glass":25,"nano":50,"blade":85},N={"guasha":"Gua sha","led":"Light therapy","micro":"Micro­current","peel":"Chemical peel","diamond":"Micro­derm","glass":"High frequency","nano":"Nano infusion","blade":"Derma­planing"},W=[{"of":["led"],"n":"LED Rejuvenation Facial","p":210,"d":"Less than adding light to the basic facial, so book it by this name."},{"of":["micro"],"n":"Contour & Lift Facial","p":210,"d":"Less than adding microcurrent to the basic facial, so book it by this name."},{"of":["peel"],"n":"Chemical Peel Facial","p":210,"d":"Less than adding a peel to the basic facial, so book it by this name."},{"of":["diamond"],"n":"Resurfacing Facial","p":210,"d":"Less than adding the diamond tip to the basic facial, so book it by this name."},{"of":["nano"],"n":"Nano Infusion Facial","p":210,"d":"Less than adding it to the basic facial, so book it by this name."},{"of":["guasha"],"n":"Lymphatic Drainage & Sculpting","p":220,"d":"Gua sha with drainage massage of the face, neck and chest."},{"of":["blade"],"n":"Dermaplaning Facial","p":280,"d":"Light therapy is part of this one already."},{"of":["blade","led"],"n":"Dermaplaning Facial","p":280,"d":"Light therapy is part of this one already."}],Q={"not":["blade","glass"],"n":"Customized Facial","p":240,"d":"Two add-ons are in the price. Sue looks at your skin first, then settles on the two."},O={"n":"Deep Pore Cleansing Facial","p":180,"d":"The one to start with, for any skin. Tap a tool to add it."},M="The basic facial with each add-on at its own price. Ask Sue if it all suits your skin.",B=document.querySelectorAll('[data-t]'),q=function(s){return document.querySelector(s)};
function up(){var k=[];B.forEach(function(b){if(b.getAttribute('aria-pressed')==='true')k.push(b.dataset.t)});var r=null;if(!k.length)r={n:O.n,p:O.p,d:O.d};W.forEach(function(w){if(w.of.length===k.length&&w.of.every(function(x){return k.indexOf(x)>-1}))r=w});if(!r&&Q&&k.length===2&&!k.some(function(x){return Q.not.indexOf(x)>-1}))r=Q;if(!r)r={n:O.n+' plus '+k.length,p:k.reduce(function(a,x){return a+P[x]},O.p),d:M};q('[data-sn]').textContent=r.n;q('[data-sd]').textContent=r.d;q('[data-sp]').textContent='$'+r.p}
B.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');up()})});up()})();