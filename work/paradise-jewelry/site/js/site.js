window.HOURS = [[["10:30","17:00"]],[["10:30","17:00"]],[["10:30","17:00"]],[["10:30","17:00"]],[["10:30","17:00"]],[["10:30","17:00"]],[["10:30","17:00"]]];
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

(function(){var t=document.querySelector('[data-tw]');if(!t)return;var M={"rose":["#5a2a1c","#7d3d29","#a05a40","#bd7759","#d29277","#e2ab92","#eec3ae","#f7d8c8","#fdeae0","#fffaf6"],"white":["#3c4652","#5b6774","#7d8996","#9ba6b2","#b4bec8","#c9d1d9","#dae0e6","#e8ecf0","#f4f6f8","#ffffff"],"yellow":["#573a08","#7c560f","#a3771b","#c3952d","#d8ae45","#e7c364","#f2d687","#f9e6ab","#fdf3cf","#fffcf0"]},U={"rose":["#5a2a1c","#663020","#713725","#7d3d29","#894731","#945038","#a05a40","#aa6448","#b36d51","#bd7759","#c48063","#cb896d","#d29277","#d79a80","#dda389","#e2ab92","#e6b39b","#eabba5","#eec3ae","#f1cab7","#f4d1bf","#f7d8c8","#f9ded0","#fbe4d8","#fdeae0","#feefe7","#fef5ef","#fffaf6"],"white":["#3c4652","#46515d","#515c69","#5b6774","#66727f","#727e8b","#7d8996","#87939f","#919ca9","#9ba6b2","#a3aeb9","#acb6c1","#b4bec8","#bbc4ce","#c2cbd3","#c9d1d9","#cfd6dd","#d4dbe2","#dae0e6","#dfe4e9","#e3e8ed","#e8ecf0","#eceff3","#f0f3f5","#f4f6f8","#f8f9fa","#fbfcfd","#ffffff"],"yellow":["#573a08","#63430a","#704d0d","#7c560f","#896113","#966c17","#a3771b","#ae8121","#b88b27","#c3952d","#ca9d35","#d1a63d","#d8ae45","#ddb54f","#e2bc5a","#e7c364","#ebc970","#eed07b","#f2d687","#f4db93","#f7e19f","#f9e6ab","#faeab7","#fcefc3","#fdf3cf","#fef6da","#fef9e5","#fffcf0"]},r=document.querySelector('.ctl input'),b=document.querySelector('[data-go]'),c=document.querySelector('[data-ct]'),m=document.querySelector('[data-mm]');
function up(){var v=+r.value,mm=6.5*Math.cbrt(v),w=mm*22;t.style.setProperty('--k',w/100);t.style.setProperty('--h',w/2+'px');t.style.setProperty('--gy',(460-w*.52)+'px');c.textContent=(+v.toFixed(2))+' ct';m.textContent='about '+mm.toFixed(1)+' mm across'}r.addEventListener('input',up);up();
b.addEventListener('click',function(){var h=t.classList.toggle('is-held');b.textContent=h?b.dataset.a:b.dataset.b;var q=t.getBoundingClientRect();if(q.top<60||q.bottom>innerHeight)t.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
document.querySelectorAll('[data-m]').forEach(function(x){x.addEventListener('click',function(){document.querySelectorAll('[data-m]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});M[x.dataset.m].forEach(function(h,i){t.style.setProperty('--m'+i,h)});U[x.dataset.m].forEach(function(h,i){t.style.setProperty('--u'+i,h)})})})})();
(function(){document.querySelectorAll('[data-try]').forEach(function(w){var B=w.querySelectorAll('button'),T=w.querySelectorAll('template'),k=w.querySelector('.tk');B.forEach(function(x,i){x.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});k.innerHTML=T[i].innerHTML;if(k.getBoundingClientRect().top>innerHeight-220)k.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})})})})();