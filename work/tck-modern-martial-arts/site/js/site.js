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

(function(){var s=document.querySelector('.q1k__s');if(!s)return;var f=[].slice.call(s.querySelectorAll('.q1k__f')),b=[].slice.call(document.querySelectorAll('.q1k__p button')),n=[].slice.call(document.querySelectorAll('.q1k__n>div'));
// every figure as big as the room allows; on a computer it stands clear of the words
function size(){var W=s.clientWidth,H=s.clientHeight,big=innerWidth>=900,L=(W-Math.min(1180,W-40))/2;f.forEach(function(e){var w=+e.dataset.w,h=+e.dataset.h,v=e.querySelector('svg'),x0=big?L+500:0,rw=big?W-x0-Math.max(10,L*.5):W,q=Math.min((H-(big?66:26))/h,(rw+(big?70:26))/w);v.style.width=w*q+'px';v.style.height=h*q+'px';v.style.left=(big?x0+(rw-w*q)/2-10:(W-w*q)/2+2)+'px'})
document.querySelectorAll('.q1kl__a').forEach(function(e){var q=Math.min(e.clientHeight/1.72,e.clientWidth/(innerWidth>=900?1.62:1.5)),v=e.lastElementChild,h=+e.dataset.h*q,w=+e.dataset.w*q;if(innerWidth<900){var z=Math.min(1.25,(e.clientWidth+16)/w,e.clientHeight/h);w*=z;h*=z}v.style.width=w+'px';v.style.height=h+'px';v.style.left=(e.clientWidth-w)*(e.children.length>1?.12:innerWidth>=900?.3:.5)+'px'})}
function pick(i,go){f.forEach(function(e,j){e.classList.toggle('is-on',i===j);e.classList.remove('is-go')});b.forEach(function(e,j){e.setAttribute('aria-pressed',i===j)});n.forEach(function(e,j){e.hidden=i!==j});if(go){void s.offsetWidth;f[i].classList.add('is-go')}}
b.forEach(function(e,i){e.addEventListener('click',function(){pick(i,1)})});f[0].classList.add('is-go');size();addEventListener('resize',size)})();