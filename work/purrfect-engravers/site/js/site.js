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

(function(){var E=document.querySelector('[data-et]');if(!E)return;var P=E.querySelector('.pl'),W=E.querySelector('[data-w]'),D=E.querySelector('.dot'),I=document.getElementById('etx'),B=E.querySelectorAll('.ct__m button'),S=E.querySelector('.ct p'),Q=E.querySelector('.pp'),C=E.querySelector('.et__c svg'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,raf=0,tm=0;
function size(){var n=Math.max(4,W.textContent.length);P.style.setProperty('--fs',Math.min(17,160/n).toFixed(1));var w=W.offsetWidth/P.clientWidth;if(w>.9)P.style.setProperty('--fs',(Math.min(17,160/n)*.9/w).toFixed(1))}
function look(x,y){if(Q)Q.setAttribute('transform','translate('+((x-.5)*30).toFixed(1)+' '+(6+y*10).toFixed(1)+')')}
function cut(){cancelAnimationFrame(raf);if(C)C.classList.remove('sw');var pr=P.getBoundingClientRect(),r=W.getBoundingClientRect(),t0=0,T=still?1:900+W.textContent.length*70;function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/T),x=(r.left-pr.left+r.width*p)/pr.width,y=.5+(p<1?Math.sin(p*W.textContent.length*4.2)*.13:.16);P.style.setProperty('--p',p);D.style.left=x*100+'%';D.style.top=y*100+'%';look(x,y);if(p<1)raf=requestAnimationFrame(f);else if(C&&!still)C.classList.add('sw')}raf=requestAnimationFrame(f)}
function txt(){W.textContent=I.value.trim()||'Your name';size();clearTimeout(tm);tm=setTimeout(cut,160)}
I.addEventListener('input',txt);B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});P.className='pl m-'+b.dataset.k;S.textContent=b.dataset.d;cut()})});
size();look(.8,.62);document.fonts.ready.then(function(){size();if(!still)cut()})})();