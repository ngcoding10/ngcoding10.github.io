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

(function(){var W=document.querySelector('[data-lot]');if(W){var K=["car","van","pickup","box"],T=["Cars","Vans","Pickups","Box trucks"],N={},bays=[].slice.call(W.querySelectorAll('.bay')),nm=W.querySelector('[data-nm]'),go=W.querySelector('[data-ask]'),B=W.querySelectorAll('[data-d]');
var park=bays.map(function(b){var v=b.querySelector('.v');return v?v.getAttribute('class').match(/v--(\w+)/)[1]:''});K.forEach(function(k){N[k]=park.filter(function(p){return p===k}).length});
function names(){var t=(nm.value.trim()||nm.placeholder);W.querySelectorAll('.nm').forEach(function(x){var w=+x.dataset.w,s=+x.dataset.s;x.textContent=t;x.style.fontSize=Math.min(s,w/(t.length*.5)).toFixed(1)+'px'})}
function paint(){var r=W.querySelector('[name=paint]:checked'),h=r.dataset.h,l=parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5,7),16)*.11;W.style.setProperty('--p',h);W.style.setProperty('--n',l>150?'#231a17':'#fff')}
function mail(){var n=0,l=[];K.forEach(function(k,i){n+=N[k];W.querySelector('[data-n='+k+']').textContent=N[k];if(N[k])l.push(T[i]+': '+N[k])});B.forEach(function(b){b.disabled=b.dataset.d==='1'?n>=8:!N[b.dataset.k]});go.href='mailto:fleetautoenterpr@aol.com?subject='+encodeURIComponent('Fleet service')+'&body='+encodeURIComponent('Hello, we would like a quote for looking after our vehicles:\n\n'+l.join('\n')+(nm.value.trim()?'\n\nCompany: '+nm.value.trim():'')+'\n\nBest number to call: ')}
function add(k){var i=park.indexOf('');if(i<0)return;park[i]=k;N[k]++;var b=bays[i];b.appendChild(document.querySelector('[data-v='+k+']').content.cloneNode(true));b.classList.add('full');var v=b.lastElementChild;names();v.getBoundingClientRect();requestAnimationFrame(function(){v.classList.remove('in')})}
function off(k){var i=park.lastIndexOf(k);if(i<0)return;park[i]='';N[k]--;var b=bays[i],v=b.querySelector('.v:not(.in)')||b.querySelector('.v');v.classList.add('in');b.classList.remove('full');setTimeout(function(){v.remove()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:650)}
B.forEach(function(b){b.addEventListener('click',function(){b.dataset.d==='1'?add(b.dataset.k):off(b.dataset.k);mail()})});nm.addEventListener('input',function(){names();mail()});W.querySelectorAll('[name=paint]').forEach(function(r){r.addEventListener('change',paint)});names();paint();mail()}
document.querySelectorAll('[data-xr]').forEach(function(X){var b=X.querySelectorAll('[data-k]');b.forEach(function(q){q.addEventListener('click',function(){X.dataset.on=q.dataset.k;b.forEach(function(z){z.setAttribute('aria-pressed',z===q)})})})})
})();