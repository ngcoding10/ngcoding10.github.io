window.HOURS = [null,[["10:00","16:00"]],[["10:00","16:00"]],[["10:00","16:00"]],[["10:00","16:00"]],[["10:00","16:00"]],null];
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

(function(){var h=document.querySelector('.hero--oo');if(!h)return;var O=[["Large single stem orchid",95,"1"],["Large natural double stem orchid",135,"2"],["XL double stem orchid",190,"2x"],["Large triple stem orchid",235,"3"],["XL triple stem orchid",285,"3x"],["Large five stem orchid",365,"5"]],P=[["Clay",0,"in a clay pot"],["Glass, moss",35,"in glass with moss"],["Ceramic",35,"in a ceramic container"]],T=["Willow twigs",15,"with seasonal twigs"];
function go(){var i=+h.querySelector('[name=oo-s]:checked').value,p=+h.querySelector('[name=oo-p]:checked').value,t=h.querySelector('[name=oo-t]').checked,sum=O[i][1]+P[p][1]+(t?T[1]:0),plus=P[p][1]||t,say=O[i][0]+' '+P[p][2]+(t?', '+T[2]:'');
h.querySelectorAll('[data-oo-k]').forEach(function(g){g.toggleAttribute('hidden',g.getAttribute('data-oo-k')!==O[i][2])});h.querySelectorAll('[data-oo-pot]').forEach(function(g,k){g.toggleAttribute('hidden',k!==p)});h.querySelector('[data-oo-tw]').toggleAttribute('hidden',!t);
h.querySelector('[data-oo-sum]').textContent=(plus?'From $':'$')+sum;h.querySelector('[data-oo-say]').textContent=say;h.querySelector('[data-oo-go]').href='mailto:info@sterlingfell.com?subject='+encodeURIComponent('Orchid order')+'&body='+encodeURIComponent('Hello, I would like to order an orchid plant.\n\n'+say+' ('+(plus?'from ':'')+'$'+sum+')\nColor: \nDeliver to: \nDelivery date: \nCard message: \nMy name and phone: ')}
h.addEventListener('change',go);go()})();
document.querySelectorAll('.sec--water').forEach(function(s){var J=JSON.parse(s.querySelector('[data-ow-j]').textContent),b=s.querySelectorAll('[data-ow]');b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i)});s.querySelector('[data-ow-e]').textContent=J[i][0];s.querySelector('[data-ow-d]').textContent=J[i][1];s.querySelectorAll('[data-day]').forEach(function(l,k){l.classList.toggle('on',J[i][2].indexOf(k)>-1)})})})});