window.HOURS = [[["11:00","18:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["10:00","19:00"]]];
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

(function(){var R={"kitchen":{"t":"Kitchen","d":"Recyclable and sustainable things to cook and store with, and something to drink while you do.","items":["Kitchen supplies","Kitchen towels","Coffee and tea","Chocolate"]},"laundry":{"t":"Laundry and cleaning","d":"For the jobs nobody likes, minus the harsh stuff.","items":["Cleansers","Sponges","Bio bags"]},"living":{"t":"Living room","d":"Light it and charge it with less.","items":["Efficient bulbs","Solar-powered chargers","Books"]},"bath":{"t":"Bathroom","d":"Soap, lotion and a good towel.","items":["Soaps","Lotions","Nail polish","Bath towels","Recycled toilet paper"]},"bed":{"t":"Bedroom","d":"Something soft at the foot of the bed.","items":["Blankets","Towels"]},"nursery":{"t":"Kids’ room","d":"For the smallest person in the house.","items":["Toys","Pacifiers","Diapers"]},"study":{"t":"Desk","d":"Paper that has already been something else once.","items":["Recycled stationery","Craft supplies","Books"]}};var b=document.querySelectorAll('[data-rm]');function go(x){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var r=R[x.dataset.rm];document.querySelector('[data-rm-t]').textContent=r.t;document.querySelector('[data-rm-d]').textContent=r.d;var u=document.querySelector('[data-rm-i]');u.innerHTML='';r.items.forEach(function(i){var l=document.createElement('li');l.textContent=i;u.appendChild(l)})}b.forEach(function(x){x.addEventListener('click',function(){go(x)});x.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go(x)}})});
document.querySelectorAll('[data-gf]').forEach(function(x){x.addEventListener('click',function(){document.querySelectorAll('[data-gf]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});document.querySelector('[data-gf-v]').textContent='$'+x.dataset.gf})});var i=document.querySelector('[data-gf-in]');if(i)i.addEventListener('input',function(){document.querySelector('[data-gf-t]').textContent=i.value||i.placeholder})})();