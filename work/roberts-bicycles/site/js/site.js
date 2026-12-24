window.HOURS = [[["11:30","16:30"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]]];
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
(function(){var h=document.querySelector('.hero'),K=[["","Go ahead, count them","There are 250 bikes in this picture. The shop has more than that on display."],["kid","Kids","From a first bike on up. Good bikes come in sizes that fit now and leave room to grow."],["bmx","SE Bikes","The shop carries a large selection of them. Come see which ones are on the floor."],["mtb","Mountain and dual suspension","Front suspension or both ends, for trails and for rough streets."],["road","Road","Drop bars and skinny tires, for going far or going fast."],["flat","Flat bar road","The wheels of a road bike with straight bars, so you sit up a little more."]],c=h.querySelector('.cr'),U=[].slice.call(c.querySelectorAll('svg.ct use')),G=[].slice.call(c.querySelectorAll('.bg svg')),B=[].slice.call(h.querySelectorAll('.kn__b button'));
B.forEach(function(b,i){b.addEventListener('click',function(){var k=K[i][0];U.forEach(function(u){u.classList.toggle('y',u.classList.contains('k-'+k))});if(k)c.setAttribute('data-on','');else c.removeAttribute('data-on');G.forEach(function(g,j){g.classList.toggle('on',j===i)});B.forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});h.querySelector('[data-t]').textContent=K[i][1];h.querySelector('[data-d]').textContent=K[i][2]})});
document.querySelectorAll('.f3').forEach(function(f){var s=f.querySelector('input'),S=JSON.parse(f.dataset.says),say=f.querySelector('[data-say]'),b=f.querySelector('[data-fix]'),q=function(m){return f.querySelector('[data-m="'+m+'"]')},tm=0;
function put(){var v=+s.value,t=v/30;f.querySelector('[data-h]').textContent=v;q('cable').setAttribute('d','M40 24Q'+(100-t*26)+' '+(60+t*62)+' 160 96');q('pl').setAttribute('transform','translate('+(4-t*20)+' 0)');q('pr').setAttribute('transform','translate('+(-4+t*20)+' 0)');q('wheel').setAttribute('transform','rotate('+(t*13)+' 100 60)');q('ball').setAttribute('transform','translate('+(t*4)+' '+(t*6)+')')}
s.addEventListener('input',function(){clearInterval(tm);put();var v=+s.value;say.textContent=S[v<8?0:v<24?1:2]});
b.addEventListener('click',function(){clearInterval(tm);say.textContent=b.dataset.fixed;if(matchMedia('(prefers-reduced-motion:reduce)').matches){s.value=0;put();return}tm=setInterval(function(){s.value=Math.max(0,s.value-1);put();if(+s.value===0)clearInterval(tm)},28)});put()})})();