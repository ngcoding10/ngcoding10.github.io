window.HOURS = [[["11:00","17:00"]],[["11:00","19:30"]],[["11:00","19:30"]],[["11:00","19:30"]],[["11:00","19:30"]],[["11:00","19:30"]],[["11:00","19:30"]]];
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

(function(){var h=document.querySelector('.hero--bn');if(!h)return;var A=[["Designer Choice Bouquet Deluxe",65,"https://www.studioarts.florist/product-page/vd-designer-choice-bouquet",0],["Red Forever Rose",88,"https://www.studioarts.florist/product-page/vd-red-single-forever-rose",1],["Alice’s Garden",125,"https://www.studioarts.florist/product-page/alice-s-garden",2],["Wooden Flower Box",158,"https://www.studioarts.florist/product-page/flower-box-wooden-box",3],["Romantic Proposal Rose",418,"https://www.studioarts.florist/product-page/52-stem-rose-bouquet",4],["99 Stem Rose Bouquet",650,"https://www.studioarts.florist/product-page/99-stem-rose-bouquet",5]],X=[130,330,540,868,1140,1385],P=[65,88,125,158,418,650],r=h.querySelector('input'),o=h.querySelector('[data-bn-d]');
function go(){var a=A[+r.value],i=a[3];if(i<0){var m=1e9;P.forEach(function(p,k){var q=Math.abs(p-a[1]);if(q<m){m=q;i=k}})}h.querySelectorAll('[data-bn-i]').forEach(function(g,k){g.classList.toggle('on',k===i)});h.querySelectorAll('[data-bn-l]').forEach(function(g,k){g.classList.toggle('on',k===i)});h.style.setProperty('--x',X[i]);o.textContent='$'+Math.round(a[1]);r.setAttribute('aria-valuetext',a[0]+', $'+a[1]);h.querySelector('[data-bn-n]').textContent=a[0];h.querySelector('[data-bn-p]').textContent=a[3]<0?'not pictured':'';h.querySelector('[data-bn-go]').href=a[2]}
r.addEventListener('input',go);h.querySelectorAll('[data-bn-i]').forEach(function(g,k){g.style.cursor='pointer';g.addEventListener('click',function(){A.forEach(function(a,j){if(a[3]===k)r.value=j});go()})});go()})();