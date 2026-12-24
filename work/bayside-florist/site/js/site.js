window.HOURS = [[["11:00","18:30"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","19:30"]],[["10:00","19:30"]]];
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

(function(){var h=document.querySelector('.hero--pk');if(!h)return;var S=[["Sunlight","$58","Sunflowers and white roses, wrapped.","https://www.baysideflorist.com/product-page/sunlight"],["Petal Poetry","$65","White roses with blue, in cream paper.","https://www.baysideflorist.com/product-page/petal-poetry"],["Red Rose, wrapped","$98","Red roses and eucalyptus in black paper.","https://www.baysideflorist.com/product-page/two-dozen-red-rose-with-ins-style-wrapped-up"],["Made for Mum","$118","Pink lilies and sunflowers in blue paper.","https://www.baysideflorist.com/product-page/made-for-mum"],["Tulip Trio","$128","Tulips in every color, in a glass vase.","https://www.baysideflorist.com/product-page/tulip-trio"],["Stylish Spring","$150","Pink lilies, roses, hydrangea and tall purple stems.","https://www.baysideflorist.com/product-page/stylish-spring"],["Summer Sun","$180","Orange, yellow and white roses with tall lavender stems.","https://www.baysideflorist.com/product-page/summer-sun"],["Cherry Blossom","$260","Orchids up high, then lilies and deep pink roses.","https://www.baysideflorist.com/product-page/cherry-blossom"]],b=h.querySelectorAll('[data-pk-b]'),g=h.querySelectorAll('[data-pk]'),snd=h.querySelector('.pk__snd'),on=true,ac;
function note(f){if(!on)return;var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=ac||new C();if(ac.state==='suspended')ac.resume();var t=ac.currentTime,o=ac.createGain();o.gain.setValueAtTime(.0001,t);o.gain.exponentialRampToValueAtTime(.32,t+.006);o.gain.exponentialRampToValueAtTime(.0001,t+2.1);o.connect(ac.destination);[[1,1,2],[2,.42,1.3],[3,.2,.9],[4,.11,.6],[5,.05,.4],[7,.03,.25]].forEach(function(p){var q=ac.createOscillator(),v=ac.createGain();q.type='sine';q.frequency.value=f*p[0]*(1+.0004*p[0]*p[0]);v.gain.setValueAtTime(p[1],t);v.gain.exponentialRampToValueAtTime(.0001,t+p[2]);q.connect(v);v.connect(o);q.start(t);q.stop(t+2.200)})}
h.querySelectorAll('[data-hz]').forEach(function(k){k.addEventListener('click',function(){note(+k.getAttribute('data-hz'))})});
b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i);g[k].toggleAttribute('hidden',k!==i)});h.querySelector('[data-pk-n]').textContent=S[i][0];h.querySelector('[data-pk-p]').textContent=S[i][1];h.querySelector('[data-pk-d]').textContent=S[i][2];h.querySelector('[data-pk-go]').href=S[i][3]})});
snd.addEventListener('click',function(){on=!on;snd.textContent=on?'Sound on':'Sound off';snd.setAttribute('aria-pressed',on)})})();