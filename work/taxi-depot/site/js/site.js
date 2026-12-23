window.HOURS = [null,[["8:00","17:00"]],[["8:00","17:00"]],[["8:00","17:00"]],[["8:00","17:00"]],[["8:00","17:00"]],null];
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

window.paintMeter=function(root,fare,side){var M={0:'012345',1:'12',2:'01643',3:'01236',4:'5612',5:'05623',6:'056234',7:'012',8:'0123456',9:'012356',' ':'','-':'6'};
function put(sel,str){var g=root.querySelectorAll(sel);for(var i=0;i<g.length;i++){var on=M[str[i]]||'';g[i].querySelectorAll('path').forEach(function(p,k){p.classList.toggle('on',on.indexOf(k)>-1);});}}
function pad(v,n){var s=(Math.round(v*100)+'');while(s.length<3)s='0'+s;while(s.length<n)s=' '+s;return s;}
put('.mt-f',pad(fare,6));put('.mt-x',side==null?'    ':pad(side,4));root.querySelectorAll('.mt-dot').forEach(function(d,i){d.classList.toggle('on',i===0||side!=null);});};
(function(){var h=document.querySelector('.hero'),t=document.querySelector('.rl-t'),s=document.querySelector('.sign');if(t&&s){var i=s.querySelector('[data-rl]'),a=s.querySelector('[data-ask]'),b=s.querySelector('.sign__sw');
function fit(){var v=(i.value.trim()||i.placeholder).toUpperCase();t.textContent=v;t.style.fontSize='150px';var w=t.getComputedTextLength(),z=Math.min(190,150*440/w);t.style.fontSize=z+'px';t.setAttribute('y',219+z*.42);var c=s.querySelector('input[type=radio]:checked');a.href='mailto:'+a.dataset.mail+'?subject='+encodeURIComponent('Roof light, lettered')+'&body='+encodeURIComponent('Lettering: '+v+'\nLens: '+c.value+'\nMagnetic or permanent: \nQuantity: \nName and phone: ');}
i.addEventListener('input',fit);s.querySelectorAll('input[type=radio]').forEach(function(r){r.addEventListener('change',function(){h.style.setProperty('--glass',r.dataset.g);h.style.setProperty('--lit',r.dataset.l);h.style.setProperty('--lk',r.dataset.k);fit();});});
b.addEventListener('click',function(){var o=h.classList.toggle('off');b.textContent=o?'Switch on':'Switch off';b.setAttribute('aria-pressed',!o);});document.fonts.ready.then(fit);}
var m=document.querySelector('.hero .mt');if(m){var B=document.querySelectorAll('.mtpick button');B.forEach(function(x){x.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===x);});paintMeter(m,+x.dataset.p,x.dataset.s?+x.dataset.s:null);});});B[0].click();}})();
(function(){var s=document.getElementById('prices');if(!s)return;var m=s.querySelector('.mt'),n=s.querySelector('[data-pm-n]');s.querySelectorAll('.mt-lab text').forEach(function(t,i){if(i===1)t.setAttribute('display','none');if(i===2)t.removeAttribute('display');});
function pick(b){s.querySelectorAll('.pm__l button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});n.textContent=b.querySelector('span').firstChild.textContent;paintMeter(m,+b.dataset.p,0);}
s.querySelectorAll('.pm__l button').forEach(function(b){b.addEventListener('click',function(){pick(b);});});s.querySelectorAll('.pm__tabs button').forEach(function(t){t.addEventListener('click',function(){s.querySelectorAll('.pm__tabs button').forEach(function(x){x.setAttribute('aria-pressed',x===t);});s.querySelectorAll('.pm__l').forEach(function(l){l.hidden=l.dataset.l!==t.dataset.t;if(!l.hidden)pick(l.querySelector('button'));});});});pick(s.querySelector('.pm__l button'));})();