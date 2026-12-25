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

(function(){var h=document.querySelector('.hero--duo'),P=[{"n":"Barbara’s Desert Sunrise","p":"$85","h":"https://www.barbarasflowershop.net/bouquet/barbaras-desert-sunrise-bouquet/p_ef_tev55-6a","s":"--t0a:#f08a24;--t0b:#ffc377;--t0d:#a8420b;--t1a:#f7cb35;--t1b:#fff0a1;--t1d:#bd7c0c;--fa:#7b1f4b;--fb2:#f3a7b8;--g:#4c7a3a"},{"n":"Turn Up The Pink","p":"$65","h":"https://www.barbarasflowershop.net/bouquet/turn-up-the-pink-bouquet/p_ef_tev33-1a","s":"--t0a:#dd2476;--t0b:#ff83b5;--t0d:#7d0a45;--t1a:#f6cfc9;--t1b:#ffeceb;--t1d:#c4707a;--fa:#0f5a55;--fb2:#ffc94a;--g:#8fae9c"},{"n":"Limelight","p":"$125","h":"https://www.barbarasflowershop.net/flower-arrangement/limelight-bouquet/prod10720337","s":"--t0a:#a9c45b;--t0b:#e0edaf;--t0d:#557029;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--fa:#3a2a7a;--fb2:#f59a72;--g:#7f9f3d"},{"n":"Colors Of The Rainbow","p":"$115","h":"https://www.barbarasflowershop.net/bouquet/colors-of-the-rainbow-bouquet/p_ef_t282-9a","s":"--t0a:#6f35a5;--t0b:#ab7fd6;--t0d:#31104f;--t1a:#f2745c;--t1b:#ffb7a0;--t1d:#a62b26;--fa:#5a2a6e;--fb2:#f4c430;--g:#4c7a3a"},{"n":"Dreams From the Heart","p":"$100","h":"https://www.barbarasflowershop.net/bouquet/dreams-from-the-heart-bouquet/p_ef_t208-1a","s":"--t0a:#c51a2b;--t0b:#f0626a;--t0d:#5f0614;--t1a:#ee8fb0;--t1b:#ffc9dc;--t1d:#b02d68;--fa:#153a5b;--fb2:#f7d6c4;--g:#2f5a34"}];if(!h)return;var b=h.querySelectorAll('[data-duo]');b.forEach(function(x,i){x.addEventListener('click',function(){h.setAttribute('style',P[i].s);h.querySelector('[data-duo-n]').textContent=P[i].n;h.querySelector('[data-duo-p]').textContent=P[i].p;h.querySelector('[data-duo-go]').href=P[i].h;b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i)})})})})();
(function(){var s={},t=document.querySelector('[data-dz-say]'),go=document.querySelector('[data-dz-go]');function say(){document.querySelectorAll('[data-dz][aria-pressed=true]').forEach(function(b){s[b.dataset.dz]=b.textContent});var m='Something '+s.how+' for '+s.who+', around '+s.pay+'.';t.textContent=m;go.href='mailto:barbarasflowershop@gmail.com?subject='+encodeURIComponent('Designer’s choice')+'&body='+encodeURIComponent(m+'\n\nDeliver to: \nOn what day: \nCard message: \nMy phone number: \n')}document.querySelectorAll('[data-dz]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('[data-dz="'+b.dataset.dz+'"]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});say()})});say();
var B=["11203","11205","11206","11207","11211","11212","11213","11215","11216","11217","11221","11222","11225","11226","11237","11238"],H=["10026","10027","10030","10031","10035","10037","10039"],i=document.querySelector('[data-zp]'),a=document.querySelector('[data-zp-a]');i.addEventListener('input',function(){var v=i.value.replace(/\D/g,'').slice(0,5);i.value=v;a.textContent=v.length<5?'Type it in and see which shop delivers there.':B.indexOf(v)>-1?'Yes. That one is on the Brooklyn list.':H.indexOf(v)>-1?'Yes. That one is on the Harlem list.':'Not on either list. Call (718) 773-6644 and ask.'})})();