window.HOURS = [null,[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","13:00"]],null];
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

(function(){var h=document.querySelector('.hero--pb'),P=[["Seaside Floral","$12","100 boxes in rose gold foil.","https://www.themivtzoimshop.com/product-page/seaside-floral"],["Coral Reeds","$12","100 boxes, with challah stickers to match.","https://www.themivtzoimshop.com/product-page/coral-reeds"],["Moon Dusk","$12","100 boxes in gold foil.","https://www.themivtzoimshop.com/product-page/moon-dusk"],["The Princess","$12","50 boxes in rose gold foil, with a guide to match.","https://www.themivtzoimshop.com/product-page/the-princess"],["Pink Halo","$12","100 boxes, from the Brush Hour edition.","https://www.themivtzoimshop.com/product-page/pink-halo"]],N=5;if(!h)return;var b=h.querySelectorAll('[data-pb]');function put(s){b.forEach(function(e,i){var o=((i-s)%N+N)%N;if(o>N/2)o-=N;e.style.setProperty('--o',o);e.style.setProperty('--a',Math.abs(o));e.style.setProperty('--i',i);e.style.zIndex=N-Math.abs(o);e.setAttribute('aria-pressed',i===s)});h.querySelector('[data-pb-n]').textContent=P[s][0];h.querySelector('[data-pb-p]').textContent=P[s][1];h.querySelector('[data-pb-d]').textContent=P[s][2];h.querySelector('[data-pb-go]').href=P[s][3]}b.forEach(function(e,i){e.addEventListener('click',function(){put(i)})});put(0);
var c=document.querySelector('[data-ct]');if(!c)return;var K=JSON.parse(c.dataset.ct),r=c.querySelector('input'),L=c.querySelectorAll('[data-ct-l]'),q=function(s){return c.querySelector(s)},l=0;function go(){var n=+r.value,k=Math.ceil(n/K.per),w=k===1?' pack':' packs';q('[data-ct-n]').textContent=n;q('[data-ct-b]').textContent=k+w+' of '+K.per+' boxes';q('[data-ct-bp]').textContent='$'+k*K.box;q('[data-ct-g]').textContent=k+w+' of '+K.per+' guides in '+L[l].textContent;q('[data-ct-gp]').textContent='$'+k*K.guide;q('[data-ct-t]').textContent='$'+k*(K.box+K.guide);q('[data-ct-go]').href=L[l].getAttribute('data-ct-l')}r.addEventListener('input',go);L.forEach(function(e,i){e.addEventListener('click',function(){l=i;L.forEach(function(x){x.setAttribute('aria-pressed',x===e)});go()})});go()})();