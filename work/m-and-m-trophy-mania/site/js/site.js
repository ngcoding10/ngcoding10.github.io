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

(function(){var M=document.querySelector('[data-mk]');if(!M)return;var S=["Fits on a desk","Respectable","Now we’re talking","Bring a car","Bring a truck"],R=document.getElementById('tl'),G=document.querySelector('.tro'),T=document.querySelector('.topper'),st=document.querySelectorAll('.st'),tb=M.querySelectorAll('[data-t]'),cb=M.querySelectorAll('[data-c]'),L=M.querySelectorAll('[data-l]');
function on(l){for(var i=0;i<l.length;i++)if(l[i].getAttribute('aria-pressed')==='true')return l[i]}
function draw(){var n=+R.value,tall=100+n*168+190,k=Math.min(1.2,700/tall);G.style.transform='translate(0px,'+(712-92*k).toFixed(1)+'px) scale('+k.toFixed(3)+')';T.style.transform='translate(0px,'+(-n*168)+'px)';st.forEach(function(g,i){g.classList.toggle('on',i<n)});M.querySelector('[data-say]').textContent=S[n-1];var t=on(tb);document.querySelectorAll('[data-top]').forEach(function(g){g.classList.toggle('on',g.dataset.top===t.dataset.t)});L.forEach(function(e,i){var x=document.querySelector('[data-pl="'+i+'"]');x.textContent=e.value;x.setAttribute('font-size',Math.min(i?21:17,186/(Math.max(1,e.value.length)*.56)).toFixed(1))});
M.querySelector('[data-send]').href='mailto:info@mmtrophymania.com?subject='+encodeURIComponent('A trophy like this')+'&body='+encodeURIComponent('Hello,\n\nI built this on your website:\n\nHeight: '+n+(n>1?' stories':' story')+'\nOn top: '+t.textContent+'\nColumns: '+on(cb).getAttribute('aria-label')+'\nPlate: '+L[0].value+' / '+L[1].value+'\n\nHow many: \nNeeded by: \n')}
function pick(l,f){l.forEach(function(b){b.addEventListener('click',function(){l.forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(f)f(b);draw()})})}
pick(tb);pick(cb,function(b){document.documentElement.style.setProperty('--p1',b.dataset.c)});R.addEventListener('input',draw);L.forEach(function(e){e.addEventListener('input',draw)});draw()})();