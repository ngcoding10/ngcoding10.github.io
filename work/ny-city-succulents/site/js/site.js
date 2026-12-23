window.HOURS = [[["11:00","18:30"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]]];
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

(function(){var P=[["Snake Plant","","Loves bright sun, puts up with low light.","Every two to three weeks, once the soil is dry."],["Echeveria Orion","2 inch from $9.99, 6 inch from $33.99","Bright, partial light.","When the soil is completely dry."],["Zebra Plant","","Bright and indirect. Tolerates lower light.","Wait until dry. Too much water is what kills it."],["Fairy Castle","4 inch from $19.99","Bright, indirect sun.","Wait until the soil is dry."],["String of Pearls","","Bright and indirect, never direct sun.","About every two weeks. Easy to overwater."],["Moon Cactus","","Bright and indirect. Direct sun can burn it.","Very little, and only when dry."],["Elephant Bush","Variegated, 4 inch from $22.99","Bright and indirect. Sunny sills work well.","Every week or two, less in winter."],["Bunny Ear Cactus","","Bright, direct sun.","Wait until dry. Every two to four weeks in winter."],["Aeonium Kiwi","","Full sun with a little shade.","Wait until the soil is dry."],["Gollum Jade","","Bright, direct sun.","Wait until dry. Very prone to overwatering."]],h=document.querySelector('.hero--sill'),b=[].slice.call(document.querySelectorAll('[data-su]'));if(!h)return;var q=function(s){return document.querySelector(s)};
function hit(x){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var p=P[x.dataset.su];q('[data-su-t]').textContent=p[0];q('[data-su-p]').textContent=p[1];q('[data-su-l]').textContent=p[2];q('[data-su-w]').textContent=p[3]}
function light(k,mv){h.dataset.light=k;document.querySelectorAll('[data-light-set]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.lightSet===k)});var f=null;b.forEach(function(x){var ok=(' '+x.dataset.l+' ').indexOf(' '+k+' ')>-1;x.classList.toggle('ok',ok);var o=ok?x.dataset.l.split(' ').length:9;x.style.order=o;if(ok&&(!f||o<+f.style.order))f=x});if(f){hit(f);var r=q('.sl__row');if(mv)r.scrollTo({left:0,behavior:'smooth'})}}
b.forEach(function(x){x.addEventListener('click',function(){hit(x)})});document.querySelectorAll('[data-light-set]').forEach(function(x){x.addEventListener('click',function(){light(x.dataset.lightSet,1)})});light('bright')})();