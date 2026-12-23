window.HOURS = [[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]]];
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

(function(){var h=document.querySelector('.hero--duo'),P=[{"n":"Red and white roses in a vase","p":"$85","h":"https://www.guerreroflowers.com/product-page/red-and-white-roses-in-vase","s":"--t0a:#fbf7ee;--t0b:#ffffff;--t0d:#b9b48e;--t1a:#c51a2b;--t1b:#f0626a;--t1d:#5f0614;--fa:#c51a2b;--fb2:#f7ecd6;--g:#4c7a3a"},{"n":"White and pink roses in a vase","p":"$75","h":"https://www.guerreroflowers.com/product-page/white-and-pink-roses-in-vase","s":"--t0a:#ee8fb0;--t0b:#ffc9dc;--t0d:#b02d68;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--fa:#fbeee6;--fb2:#d9527f;--g:#4c7a3a"},{"n":"Red and pink roses in a vase","p":"$125","h":"https://www.guerreroflowers.com/product-page/red-and-pink-roses-in-vase","s":"--t0a:#c51a2b;--t0b:#f0626a;--t0d:#5f0614;--t1a:#ee8fb0;--t1b:#ffc9dc;--t1d:#b02d68;--fa:#f3b2c4;--fb2:#a81524;--g:#4c7a3a"},{"n":"Purple and white in a vase","p":"$75","h":"https://www.guerreroflowers.com/product-page/purple-and-white-table-arrangement-in-vase","s":"--t0a:#fbf7ee;--t0b:#ffffff;--t0d:#b9b48e;--t1a:#6f35a5;--t1b:#ab7fd6;--t1d:#31104f;--fa:#54298a;--fb2:#efe6f4;--g:#4c7a3a"},{"n":"Orange and purple in a vase","p":"$75","h":"https://www.guerreroflowers.com/product-page/orange-and-purple-in-arrangement-vase","s":"--t0a:#f08a24;--t0b:#ffc377;--t0d:#a8420b;--t1a:#6f35a5;--t1b:#ab7fd6;--t1d:#31104f;--fa:#5a2e8c;--fb2:#f39a35;--g:#4c7a3a"},{"n":"Blue and white in a vase","p":"$75","h":"https://www.guerreroflowers.com/product-page/blue-and-white-vase-arrangement","s":"--t0a:#fbf7ee;--t0b:#ffffff;--t0d:#b9b48e;--t1a:#4f72cf;--t1b:#a4bcf5;--t1d:#1f2f7c;--fa:#3558b4;--fb2:#eef0f4;--g:#4c7a3a"},{"n":"Purple and pink in a vase","p":"$75","h":"https://www.guerreroflowers.com/product-page/purple-and-pink-arrangement-in-vase","s":"--t0a:#6f35a5;--t0b:#ab7fd6;--t0d:#31104f;--t1a:#ee8fb0;--t1b:#ffc9dc;--t1d:#b02d68;--fa:#f2b5ca;--fb2:#4c2480;--g:#4c7a3a"},{"n":"Hot pink roses with eucalyptus","p":"$85","h":"https://www.guerreroflowers.com/product-page/hot-pink-roses-with-eucalyptus-in-vase","s":"--t0a:#dd2476;--t0b:#ff83b5;--t0d:#7d0a45;--t1a:#dd2476;--t1b:#ff83b5;--t1d:#7d0a45;--fa:#cfe0d0;--fb2:#2f6a4a;--g:#8fae9c"}];if(!h)return;var b=h.querySelectorAll('[data-duo]');b.forEach(function(x,i){x.addEventListener('click',function(){h.setAttribute('style',P[i].s);h.querySelector('[data-duo-n]').textContent=P[i].n;h.querySelector('[data-duo-p]').textContent=P[i].p;h.querySelector('[data-duo-go]').href=P[i].h;b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i)})})})})();