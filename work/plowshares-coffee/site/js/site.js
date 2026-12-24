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

(function(){var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];function c(t){var p=t.split(':'),h=+p[0];return((h+11)%12+1)+(p[1]==='00'?'':':'+p[1])+(h>=12?' PM':' AM')}function m(t){t=t.split(':');return t[0]*60+ +t[1]}
function go(){var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=ny.getDay(),n=ny.getHours()*60+ny.getMinutes();document.querySelectorAll('[data-hrs]').forEach(function(e){var H=JSON.parse(e.dataset.hrs),t=H[d]&&H[d][0],s='closed',x='',i;if(t&&n>=m(t[0])&&n<m(t[1])){s='open';x='Open now, until '+c(t[1])}else if(t&&n<m(t[0]))x='Closed now, opens today at '+c(t[0]);for(i=1;i<8&&!x;i++){var q=H[(d+i)%7];if(q)x='Closed now, opens '+(i===1?'tomorrow':D[(d+i)%7])+' at '+c(q[0][0])}e.setAttribute('data-open-status',s);e.firstElementChild.textContent=x})}go();setInterval(go,60000)})();
(function(){var C=[{"v":"a","l":["A-Train"],"k":"Espresso blend","o":["Costa Rica and Guatemala","Two washed coffees, half and half","12 oz or 5 lb"],"c":"#1f4fa3","href":"https://www.plowsharescoffee.com/product/a-train/"},{"v":"d","l":["D-Train"],"k":"Decaf espresso blend","o":["Swiss Water process","No chemicals used","12 oz or 5 lb"],"c":"#d9681d","href":"https://www.plowsharescoffee.com/product/dtrain/"},{"v":"b","l":["Daterra"],"k":"Brazil","o":["Sweet Blue Bourbon","Grown at about 3,800 feet","12 oz or 5 lb"],"c":"#2f7d5b","href":"https://www.plowsharescoffee.com/product/daterra/"},{"v":"g","l":["Santa","Isabel"],"k":"Cobán, Guatemala","o":["Caturra, fully washed","1,400 to 1,600 meters","12 oz or 5 lb"],"c":"#a5302a","href":"https://www.plowsharescoffee.com/product/guatemalasantaisabel/"},{"v":"c","l":["Don","Joel"],"k":"West Valley, Costa Rica","o":["SL-28, white honey","1,600 meters","12 oz or 5 lb"],"c":"#c79a1e","href":"https://www.plowsharescoffee.com/product/costa-rica-don-joel-kenia-sl-28-wh-2/"}],f=document.querySelector('[data-pick=coffee]');if(!f)return;f.addEventListener('change',function(e){var i=e.target,c=C.filter(function(x){return x.v===i.value})[0],q=function(s){return document.querySelector(s)};q('[data-band]').setAttribute('fill',c.c);q('[data-l1]').textContent=c.l[0];q('[data-l1]').setAttribute('y',c.l.length>1?312:338);q('[data-l2]').textContent=c.l[1]||'';q('[data-kind]').textContent=c.k;[0,1,2].forEach(function(n){q('[data-o="'+n+'"]').textContent=c.o[n]||''});var s=f.querySelector('.ch__say');s.querySelector('[data-n]').textContent=i.dataset.n;s.querySelector('[data-p]').textContent=i.dataset.p;s.querySelector('[data-d]').textContent=i.dataset.d;q('.pk__a').href=c.href})})();