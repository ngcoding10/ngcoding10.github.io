window.HOURS = [null,null,[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["8:30","18:00"]]];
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

(function(){var H=document.querySelector('[data-table]');if(!H)return;var B=[].slice.call(H.querySelectorAll('.works button[data-k]')),A=H.querySelector('.works__all'),run,M=H.querySelector('.works>p'),t;
B.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true',k=b.dataset.k;b.setAttribute('aria-pressed',on);H.classList.toggle('is-'+k,on);B.forEach(function(q){H.classList.remove('t-'+q.dataset.k)});clearTimeout(t);if(on){H.classList.add('t-'+k);t=setTimeout(function(){H.classList.remove('t-'+k)},1500)}
var all=B.every(function(q){return q.getAttribute('aria-pressed')==='true'});H.classList.toggle('is-all',all);A.textContent=all?'Start over':'Do it all';M.textContent=all?M.dataset.done:on?b.dataset.d:'Back to how it was.'})});
A.addEventListener('click',function(){clearInterval(run);var on=!H.classList.contains('is-all');if(!on){B.forEach(function(b){b.click()});return}var q=B.filter(function(b){return b.getAttribute('aria-pressed')!=='true'});q.shift().click();run=setInterval(function(){if(!q.length)return clearInterval(run);q.shift().click()},900)});
document.querySelectorAll('.shots__c').forEach(function(f){f.addEventListener('change',function(){var c=[].slice.call(f.querySelectorAll('input')),n=c.filter(function(x){return x.checked}).length;f.querySelector('.shots__m').textContent=n===c.length?f.dataset.done:n?(c.length-n)+' to go.':'Tick what you have proof of.'})});})();
(function(){var H=document.querySelector('[data-table]'),A=H&&H.querySelector('.works__all'),touched;if(A&&!matchMedia('(prefers-reduced-motion:reduce)').matches){H.addEventListener('pointerdown',function(){touched=1});setTimeout(function(){if(!touched&&!H.classList.contains('is-all'))A.click()},1600)}var t=[].slice.call(document.querySelectorAll('.tags h3')).filter(function(h){return h.textContent==='Cats too'})[0];if(t)t.insertAdjacentHTML('beforebegin','<svg class="ct" viewBox="0 0 120 100" aria-hidden="true"><path d="M18 8L46 26Q60 22 74 26L102 8Q108 34 104 52Q100 92 60 94Q20 92 16 52Q12 34 18 8Z" fill="#4b0834"/><path d="M25 20L41 31L27 42ZM95 20L79 31L93 42Z" fill="#ffb3da"/><path d="M32 54Q42 44 52 54Q42 62 32 54ZM68 54Q78 44 88 54Q78 62 68 54Z" fill="#ffe48a"/><path d="M42 49V59M78 49V59" stroke="#4b0834" stroke-width="4"/><path d="M55 66H65L60 72Z" fill="#ffb3da"/><path d="M60 72Q58 80 49 79M60 72Q62 80 71 79M8 62L30 66M8 76L31 73M112 62L90 66M112 76L89 73" stroke="#ffb3da" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>')})();