window.HOURS = [[["09:00","19:00"]],[["09:00","21:00"]],[["09:00","21:00"]],[["09:00","21:00"]],[["09:00","21:00"]],[["09:00","22:00"]],[["09:00","22:00"]]];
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

(function(){var B=document.querySelectorAll('[data-seat]'),W=document.querySelectorAll('[data-who]'),f=document.querySelector('[data-textme]');
B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){var y=x===b;x.classList.toggle('on',y);x.setAttribute('aria-pressed',y)});W.forEach(function(w){w.hidden=w.dataset.who!==b.dataset.seat});var cb=document.querySelector('.callbar'),k=cb.getBoundingClientRect(),low=innerHeight-(innerWidth<760?58:0);if(k.bottom>low)scrollBy({top:k.bottom-low,behavior:'smooth'});if(f){var r=f.querySelectorAll('[name=w]')[+b.dataset.seat];r.checked=true;say()}})});
function txt(){var g=function(k){return f.querySelector('[data-k='+k+']').value},w=f.querySelector('[name=w]:checked');return 'Hi '+w.value+', are you free '+g('on')+' '+g('at')+' for '+g('for').toLowerCase()+'?'+(g('nm').trim()?' This is '+g('nm').trim()+'.':'')}
function say(){f.querySelector('[data-sms-out]').textContent=txt()}if(!f)return;f.addEventListener('input',say);say();f.addEventListener('submit',function(e){e.preventDefault();location.href='sms:'+f.querySelector('[name=w]:checked').dataset.t+'?&body='+encodeURIComponent(txt())})})();
(function(){var B=document.querySelectorAll('[data-seat]'),W=document.querySelectorAll('[data-who]'),f=document.querySelector('[data-textme]'),k=Math.floor(Math.random()*B.length);B.forEach(function(x,i){x.classList.toggle('on',i===k);x.setAttribute('aria-pressed',i===k)});W.forEach(function(w,i){w.hidden=i!==k});if(f){var r=f.querySelectorAll('[name=w]')[k];if(r)r.checked=true;var d=f.querySelector('[data-k=on]');if(d&&new Date().getHours()>=12)d.value='tomorrow';f.dispatchEvent(new Event('input',{bubbles:true}));if(d)d.dispatchEvent(new Event('change',{bubbles:true}))}})();