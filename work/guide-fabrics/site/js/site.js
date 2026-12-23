window.HOURS = [null,[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],null];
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

;(function(){var h=document.querySelector('.hero'),bs=[].slice.call(document.querySelectorAll('.bolt')),g=h.querySelector('.goods'),n=h.querySelector('.next'),r=h.querySelector('.rollr'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,run=0;
bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(o){o.setAttribute('aria-pressed',o===b)});h.querySelector('[data-bn]').textContent=b.textContent;h.querySelector('[data-bt]').textContent=b.dataset.t;var c=b.dataset.c,id=++run;function done(){g.style.setProperty('--c',c);h.style.setProperty('--c0',c);n.style.height='0';r.style.transform='translateY(-90px)'}if(still)return done();n.style.setProperty('--c',c);r.style.setProperty('--c',c);var H=h.clientHeight,t0=null;requestAnimationFrame(function go(t){if(id!==run)return;t0=t0||t;var q=Math.min(1,(t-t0)/900);q=q<.5?2*q*q:1-Math.pow(2-2*q,2)/2;var y=q*(H+90);n.style.height=Math.min(H,Math.max(0,y-39))+'px';r.style.transform='translateY('+(y-78)+'px) scaleY('+(1-.45*q)+')';if(q<1)requestAnimationFrame(go);else done()})})})})();
;(function(){var S=[].slice.call(document.querySelectorAll('[data-sheet]'));if(!S.length)return;var B=document.querySelectorAll('[data-lift]');function go(k){var n=S.length;S.forEach(function(s,i){var up=s.dataset.sheet===k,y=(i-(n-1)/2)*58+(up?-34:0);s.parentNode.style.zIndex=n-i;s.style.transform='translate(-50%,-50%) translateY('+y+'px) translateX('+(up?26:0)+'px) rotateX(58deg) rotateZ(-38deg)'});B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lift===k)})}B.forEach(function(b){b.addEventListener('click',function(){go(b.dataset.lift)})});go(S[0].dataset.sheet)})();
;document.querySelectorAll('form.cut').forEach(function(f){var R=f.querySelector('.cut__rows');f.querySelector('.cut__add').addEventListener('click',function(){var r=R.lastElementChild.cloneNode(true);r.querySelectorAll('input').forEach(function(i){i.value=''});R.appendChild(r);r.querySelector('input').focus()});R.addEventListener('click',function(e){var x=e.target.closest('.cut__x');if(x&&R.children.length>1)x.parentNode.remove()});f.addEventListener('submit',function(e){e.preventDefault();var L=[];[].forEach.call(R.children,function(r){var i=r.querySelectorAll('input');if(i[0].value||i[1].value||i[2].value)L.push('Article '+(i[0].value||'?')+', color '+(i[1].value||'?')+', '+(i[2].value||'?')+' yards')});var b='Hi, I would like to order:\n'+L.join('\n')+'\n\nName: '+f.elements.Name.value+'\nPhone: '+f.elements.Phone.value+'\nShipping: '+f.elements.Shipping.value+'\nShip to: ';location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(b)})});