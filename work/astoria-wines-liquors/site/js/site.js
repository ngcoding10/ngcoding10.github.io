window.HOURS = [[["10:00","22:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]]];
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

(function(){
  var talk=document.querySelector('.talk');
  if(talk){var bs=[].slice.call(document.querySelectorAll('.bt'));bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});talk.querySelector('strong').textContent=b.dataset.n;talk.querySelector('em').textContent=b.dataset.p;talk.querySelector('span').textContent=b.dataset.s})})}
  var k=document.querySelector('.kinds');
  if(k){var slots=[].slice.call(document.querySelectorAll('.slot')),inn=[],say=document.querySelector('.case__say p'),mail=document.querySelector('.case__say .btn'),clr=document.querySelector('.case__say button'),kb=[].slice.call(k.querySelectorAll('button')),order=[8,9,10,11,4,5,6,7,0,1,2,3];
    function paint(){slots.forEach(function(s){var p=order.indexOf(+s.dataset.i),x=inn[p];s.classList.toggle('on',!!x);if(x)s.style.setProperty('--c',x.c)});
      kb.forEach(function(b){var n=inn.filter(function(x){return x.n===b.dataset.n}).length,i=b.querySelector('i');if(n){if(!i){i=document.createElement('i');b.appendChild(i)}i.textContent=n}else if(i)i.remove();b.disabled=inn.length>11});
      say.textContent=inn.length===12?'That is a full case of 12.':inn.length?inn.length+(inn.length===1?' bottle, ':' bottles, ')+'room for '+(12-inn.length)+' more':'Twelve empty slots. Tap a wine to start.';
      var c={};inn.forEach(function(x){c[x.n]=(c[x.n]||0)+1});var l=Object.keys(c).map(function(n){return c[n]+' x '+n});
      mail.href='mailto:'+mail.dataset.to+'?subject='+encodeURIComponent('Case order')+'&body='+encodeURIComponent('Hello,\n\nI would like to put together a case:\n'+l.join('\n')+'\n\nCan you suggest bottles and prices?\n\nName:\nPhone:')}
    kb.forEach(function(b){b.addEventListener('click',function(){if(inn.length<12){inn.push({n:b.dataset.n,c:b.dataset.c});paint()}})});clr.addEventListener('click',function(){inn=[];paint()});
    (k.dataset.start||'').split(',').filter(Boolean).forEach(function(i){var b=kb[+i];inn.push({n:b.dataset.n,c:b.dataset.c})});paint()}
  var p=document.querySelector('.pour');
  if(p){var P=JSON.parse(p.querySelector('script').textContent),h=document.querySelector('.hero'),pb=[].slice.call(p.querySelectorAll('.pour__k button')),ul=p.querySelector('.pour__l');
    pb.forEach(function(b,i){b.addEventListener('click',function(){var x=P[i];pb.forEach(function(q){q.setAttribute('aria-pressed',q===b)});h.style.cssText='--w1:'+x.c[0]+';--w2:'+x.c[1]+';--w3:'+x.c[2]+';--lvl:'+x.lvl+';--fizz:'+(x.fizz?1:0);ul.innerHTML=x.items.map(function(t){return '<li><span>'+t[0]+'</span>'+(t[1]?'<s>'+t[1]+'</s>':'')+'<b>'+t[2]+'</b></li>'}).join('')})})}
  document.querySelectorAll('.cat').forEach(function(c){var b=[].slice.call(c.querySelectorAll('.cat__k button')),u=[].slice.call(c.querySelectorAll('ul'));b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});u.forEach(function(y,j){y.hidden=j!==i})})})});
})();