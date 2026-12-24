window.HOURS = [[["09:00","13:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","17:00"]]];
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
(function(){var L=[{"n":"Check engine","c":"amber","at":34,"m":"Steady: the car's computer has stored a fault. Flashing: the engine is misfiring, so slow down and call.","d":"We plug in, read the fault and look for the part behind it."},{"n":"Oil pressure","c":"red","at":98,"m":"Oil isn't getting round the engine. Pull over, switch off and check the level before you start it again.","d":"Oil, filter and engine work."},{"n":"Running hot","c":"red","at":94,"m":"Pull over and switch off. Leave the radiator cap alone until everything is cold.","d":"Radiator, hoses and water pump."},{"n":"Not charging","c":"red","at":72,"m":"The car is running on what's left in the battery. It will quit when that's gone.","d":"Alternator, belts or battery, whichever one gave up."},{"n":"Brakes","c":"red","at":88,"m":"Is the parking brake on? If it's off, the fluid may be low. Stop as soon as it's safe.","d":"Pads and rotors, or drums and shoes, checked for wear."},{"n":"ABS","c":"amber","at":48,"m":"The normal brakes still work. The part that stops the wheels locking doesn't, so leave more room.","d":"Computer and electrical diagnosis."},{"n":"Low tire","c":"amber","at":40,"m":"At least one tire is short of air. If it comes back after you fill it, there's a leak or a tired sensor.","d":"Flats fixed, tires new and used, sensors replaced and programmed."},{"n":"Power steering","c":"amber","at":58,"m":"The wheel goes heavy, most of all when you park. You can still steer, it just takes muscle.","d":"Power steering pump or motor."},{"n":"Bulb out","c":"amber","at":18,"m":"One of the outside lights has gone. Walk round the car with them on and see which.","d":"Lights replaced. A dead one can fail your inspection."},{"n":"Service due","c":"amber","at":8,"m":"Nothing is broken. The car has counted the miles since its last service.","d":"Oil change, filters, belts and a look underneath."}],B=document.querySelectorAll('[data-l]'),nd=document.querySelector('[data-nd]'),sc=document.querySelector('[data-sc]'),di=document.querySelector('[data-di]'),cur=0,tm=[],still=matchMedia('(prefers-reduced-motion:reduce)').matches;function q(s){return document.querySelector(s)}
function rot(v){nd.style.setProperty('--n',(-135+v*2.7)+'deg')}
function show(i){cur=i;var l=L[i],h=l.c==='red';B.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});rot(l.at);sc.style.setProperty('--c',h?'#ff7a6f':'#ffb020');q('[data-sn]').textContent=l.n;q('[data-sm]').textContent=l.m;q('[data-sd]').textContent=l.d;var s=B[i].querySelector('g').outerHTML;di.innerHTML='<g transform="scale(1.5)">'+s+'</g>';di.style.color=h?'#ff5a4d':'#ffb020'}
B.forEach(function(b,i){b.addEventListener('click',function(){tm.forEach(clearTimeout);show(i)})});
function key(){if(still)return;tm.forEach(clearTimeout);tm=[];B.forEach(function(b){b.classList.add('on')});rot(100);tm.push(setTimeout(function(){rot(0)},650));tm.push(setTimeout(function(){show(cur)},1350))}
q('[data-key]').addEventListener('click',function(){cur=(cur+1)%L.length;key();if(still)show(cur)});show(cur)})();