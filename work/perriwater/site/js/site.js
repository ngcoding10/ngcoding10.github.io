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

(function(){var h=document.querySelector('.hero--qw');if(!h)return;var L=[["Blue stripe","Straight lines like a loose, round arrangement in front of them."],["French toile","For the Country French side of the shop."],["English chintz","The wall is already a garden, so the flowers stay one color."],["Red damask","The darker the wall, the whiter the flowers."],["Garden paper","Branches on the wall, blossoms on the mantel."],["Navy grasscloth","A quiet wall. One big white arrangement is plenty."],["Your own wall","Pick the paint color you live with and see."]],E="mailto:enquiries@perriwaterflowers.com",b=h.querySelectorAll('[data-qw]'),o=h.querySelector('[data-qw-own]'),w=h.querySelector('.qw__w'),l=o.parentNode;
function put(i,name){h.setAttribute('data-w',i);b.forEach(function(x,k){x.setAttribute('aria-pressed',k===i)});l.classList.toggle('on',i===L.length-1);h.querySelector('[data-qw-n]').textContent=L[i][0];h.querySelector('[data-qw-t]').textContent=L[i][1];w.style.background=i===L.length-1?o.value:'';
if(E)h.querySelector('[data-qw-go]').href=E+'?subject='+encodeURIComponent('Flowers for a room')+'&body='+encodeURIComponent('Hello, I would like a white arrangement for a room. The wall is: '+(name||L[i][0])+'.\n\nWhere it will stand: \nFor what day: \nPick up or deliver to: \nMy name and phone: ')}
b.forEach(function(x,i){x.addEventListener('click',function(){put(i)})});function mine(){l.style.setProperty('--own',o.value);put(L.length-1,'painted, close to '+o.value)}o.addEventListener('input',mine);o.addEventListener('change',mine)})();