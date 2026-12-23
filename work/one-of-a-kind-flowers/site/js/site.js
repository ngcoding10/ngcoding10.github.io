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

(function(){var h=document.querySelector('.hero--ch');if(!h)return;var X=[330,850,1400,1990,2460],D=["The bride’s chair, with a draped wall behind it and flowers on both sides.","Drapery to divide the room, with flowers along the top.","A canopy covered in flowers, with drapery on the posts.","Centerpieces for the tables, drawn here raised on a stand.","A round bridal bouquet. The shop’s photos show them in roses and in orchids."],T=["--t0a:#fbf7ee;--t0b:#ffffff;--t0d:#b9b48e;--t1a:#f8ebcd;--t1b:#fff9ea;--t1d:#c39a55;--t2a:#7d1838;--t2b:#bd5475;--t2d:#33051a","--t0a:#f6cfc9;--t0b:#ffeceb;--t0d:#c4707a;--t1a:#ee8fb0;--t1b:#ffc9dc;--t1d:#b02d68;--t2a:#fbf7ee;--t2b:#ffffff;--t2d:#b9b48e","--t0a:#fbf7ee;--t0b:#ffffff;--t0d:#b9b48e;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#f8ebcd;--t2b:#fff9ea;--t2d:#c39a55","--t0a:#f9b98c;--t0b:#ffe0c6;--t0d:#cd6f45;--t1a:#f8ebcd;--t1b:#fff9ea;--t1d:#c39a55;--t2a:#f08a24;--t2b:#ffc377;--t2d:#a8420b","--t0a:#b79bd8;--t0b:#e5d8f6;--t0d:#664399;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#6f35a5;--t2b:#ab7fd6;--t2d:#31104f"],N=["Burgundy and white","Blush and pink","All white","Peach and orange","Lavender"],x=2,t=0,c=document.querySelector('[data-plan-c]'),o=c&&c.value;
function put(){h.setAttribute('style',T[t]+';--x:'+X[x])}function on(a,i){h.querySelectorAll('['+a+']').forEach(function(b){b.setAttribute('aria-pressed',+b.getAttribute(a)===i)})}
h.querySelectorAll('[data-ch-b]').forEach(function(b){b.addEventListener('click',function(){x=+b.getAttribute('data-ch-b');on('data-ch-b',x);h.querySelector('[data-ch-d]').textContent=D[x];put()})});
h.querySelectorAll('[data-ch-f]').forEach(function(b){b.addEventListener('click',function(){t=+b.getAttribute('data-ch-f');on('data-ch-f',t);h.querySelector('[data-ch-n]').textContent=N[t];if(c&&c.value===o){c.value=N[t];o=N[t]}put()})});
var f=document.querySelector('[data-plan]');if(f)f.addEventListener('submit',function(e){e.preventDefault();var L=[];f.querySelectorAll('input[type=checkbox]:checked').forEach(function(i){L.push(i.value)});var s='We need: '+(L.join(', ')||'not sure yet');f.querySelectorAll('.fld input').forEach(function(i){if(i.value)s+='\n'+i.name+': '+i.value});location.href='mailto:oneofakindflowers@gmail.com?subject='+encodeURIComponent('Wedding flowers')+'&body='+encodeURIComponent(s)})})();