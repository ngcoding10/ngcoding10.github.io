window.HOURS = [[["10:00","23:00"]],[["9:00","23:00"]],[["9:00","23:00"]],[["9:00","23:00"]],[["9:00","23:00"]],[["9:00","14:00"]],null];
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

(function(){var st=document.querySelector('.stage'),f=document.querySelector('.flt'),F=window.FAULTS;if(!st||!f)return;var o=document.querySelector('.fix');function go(i){st.setAttribute('data-on',F[i].ly);o.innerHTML='';var b=document.createElement('b');b.textContent=F[i].fix;o.appendChild(b);o.appendChild(document.createTextNode(F[i].d));}
f.addEventListener('change',function(e){go(+e.target.value);});
st.addEventListener('click',function(e){var l=e.target.closest('.ly');if(!l)return;var k=l.dataset.ly;for(var i=0;i<F.length;i++)if(F[i].ly===k){f.querySelectorAll('input')[i].checked=true;go(i);return;}});
st.querySelectorAll('.dev button').forEach(function(b){b.addEventListener('click',function(){st.querySelectorAll('.dev button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});st.querySelectorAll('[data-dev]').forEach(function(x){x.hidden=x.dataset.dev!==b.dataset.k;});});});})();
(function(){var s=document.getElementById('rentals'),R=[{"k":"Laptop","day":35,"week":75,"n":"Internet is rented separately."},{"k":"Smartphone","day":20,"week":50,"n":"Add a plan: $20 for 3GB, $30 for 10GB, $40 for 15GB or $50 for 40GB, all with unlimited talk and text."},{"k":"Tablet","day":25,"week":60,"n":"Internet is extra: $35 for 15GB, $55 for 50GB, $90 for 100GB. A filtered iPad with service is $100 a week."},{"k":"Hotspot","day":10,"week":25,"n":"Add data: $35 for 15GB or $55 for 50GB."},{"k":"Basic phone","week":32.5,"n":"Rented by the week, talk and text included."},{"k":"Israel SIM","week":24,"n":"Seven days, with a free US number and talk, text and data."},{"k":"Europe or world SIM","day":14.99,"n":"By the day, with a free US number and talk, text and data."}];if(!s)return;var i=0,g=s.querySelector('#rnd'),q=function(x){return s.querySelector('[data-rn-'+x+']');};function m(v){return '$'+v.toFixed(2).replace('.00','');}
function paint(){var r=R[i],n=+g.value,D=r.day||1e9,W=r.week||1e9,all=D*n,wk=Math.floor(n/7),mix=W*wk+Math.min(D*(n-7*wk),(n%7)?W:0),t=Math.min(all,mix),c=n===1?'1 day':n+' days';q('d').textContent=c;q('k').textContent=r.k+', '+c;q('t').textContent=m(t);q('w').textContent=r.day&&r.week&&t<all?'The weekly rate saves you '+m(all-t)+'.':'';q('n').textContent=r.n;q('a').href='mailto:info@thecomputerstoreny.com?subject='+encodeURIComponent('Rental: '+r.k)+'&body='+encodeURIComponent('Item: '+r.k+'\nFor: '+c+'\nBy your posted rates: '+m(t)+' plus $200 deposit\nPick-up date: \nShop (Williamsburg or Borough Park): \nName and phone: ');}
s.querySelectorAll('[data-r]').forEach(function(b){b.addEventListener('click',function(){i=+b.dataset.r;s.querySelectorAll('[data-r]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});paint();});});g.addEventListener('input',paint);paint();})();