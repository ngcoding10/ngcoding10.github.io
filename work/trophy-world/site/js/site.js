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

(function(){var h=document.querySelector('.hero'),E=[].slice.call(document.querySelectorAll('[data-e]')),T=[["Coach","Coach of the Year","Maria Santos","Livingston Street League"],["Work","25 years on the job","Dennis Webb","Thank you from all of us"],["School","First place","Spelling Bee","Grade 5"],["Chili","Best chili in Brooklyn","Aunt Rosa","Undefeated"]];if(!E.length)return;var S=[[17,17],[27,14],[16,19]];
function up(){E.forEach(function(e,i){var t=document.querySelector('[data-p'+i+']'),v=e.value;t.textContent=v;t.setAttribute('font-size',Math.min(S[i][0],S[i][0]*S[i][1]/Math.max(1,v.length)).toFixed(1));});var mt=document.querySelector('[data-m][aria-pressed=true]');document.querySelector('[data-send]').href='mailto:sales@trophyworld.com?subject='+encodeURIComponent("An award from Trophy World")+'&body='+encodeURIComponent('Hello,\n\nPlease quote me an award with these words:\n\n'+E.map(function(e){return e.value}).join('\n')+'\n\nFinish: '+mt.textContent+'\nHow many: \nNeeded by: ');}
E.forEach(function(e){e.addEventListener('input',up)});document.querySelectorAll('[data-try]').forEach(function(b){b.addEventListener('click',function(){var t=T[+b.dataset.try];E.forEach(function(e,i){e.value=t[i+1]});up()})});document.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){h.dataset.metal=b.dataset.m;document.querySelectorAll('[data-m]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});up()})});up();})();
(function(){var E=[].slice.call(document.querySelectorAll('[data-e]')),P=document.querySelectorAll('[data-pw]');if(!E.length||!P.length)return;var W={'0':24,'1':14,'2':26};function up(){P.forEach(function(t){var v=E[+t.dataset.pw].value,s=+t.dataset.ps,m=t.dataset.pw==='1'?12:22;t.textContent=v;t.setAttribute('font-size',Math.min(s,s*m/Math.max(1,v.length)).toFixed(1))})}E.forEach(function(e){e.addEventListener('input',up)});document.querySelectorAll('[data-try]').forEach(function(b){b.addEventListener('click',function(){setTimeout(up,0)})});up()})();