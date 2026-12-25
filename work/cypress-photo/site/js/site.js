window.HOURS = [[["11:00","17:30"]],[["11:00","18:30"]],[["11:00","17:30"]],[["11:00","18:30"]],[["11:00","17:30"]],[["11:00","18:30"]],[["11:00","18:30"]]];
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

(function(){function paint(cv) {
  var c = cv.getContext('2d'), s = 7, i, W = cv.width = 520, H = cv.height = 330; function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  for (i = 0; i < 520; i++) { var x = r() * W, y = r() * H, a = 14 + r() * 58, g, w = r() > 0.52; c.save(); c.translate(x, y); c.rotate(r() * 3.14); c.scale(1, 0.34 + r() * 0.5); g = c.createRadialGradient(0, 0, 0, 0, 0, a); g.addColorStop(0, w ? 'rgba(255,236,206,.075)' : 'rgba(18,6,4,.10)'); g.addColorStop(0.6, w ? 'rgba(255,236,206,.04)' : 'rgba(18,6,4,.05)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-a, -a, a * 2, a * 2); c.restore(); }
}
var h=document.querySelector('[data-q1c]'),D=[{"k":"family","t":"Family","d":"Two of you or all of you.","ask":"Family","bg":["#e0a55c","#80542f","#2f1c10"]},{"k":"baby","t":"Babies and kids","d":"Newborns, birthdays and kids of every size.","ask":"Babies and kids","bg":["#a9c0cf","#567488","#22343f"]},{"k":"communion","t":"Baptism and communion","d":"Portraits for the day, in the outfit.","ask":"Baptism or communion","bg":["#d3bb8d","#7f6a43","#352a18"]},{"k":"quince","t":"Sweet 16 and quinceañera","d":"Portraits, plus rentals for the shoot.","ask":"Sweet 16 or quinceañera","bg":["#c39fc6","#6f4a79","#2f1c36"]},{"k":"grad","t":"Graduation","d":"Cap, gown and whoever got you there.","ask":"Graduation","bg":["#c9a9a0","#7d5550","#352220"]},{"k":"wedding","t":"Weddings","d":"Call with the date to talk it through.","ask":"Wedding","bg":["#b9a99a","#6b5b52","#2e2520"]},{"k":"headshot","t":"Headshots","d":"Professional headshots for work.","ask":"Headshots","bg":["#d08a68","#854630","#361a11"]},{"k":"pet","t":"Pets","d":"They get a portrait too.","ask":"Pets","bg":["#8fae8a","#4a6849","#1e2d21"]}],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ask(o){var q=document.querySelector('#ask select');if(q&&o)[].slice.call(q.options).forEach(function(x){if(x.textContent===o){q.value=x.value;q.dispatchEvent(new Event('change',{bubbles:true}))}})}
if(h){paint(h.querySelector('canvas'));var b=[].slice.call(h.querySelectorAll('[data-k]')),q=function(s){return h.querySelector(s)};
b.forEach(function(x){x.addEventListener('click',function(){var o=D[x.dataset.k];b.forEach(function(z){z.setAttribute('aria-pressed',z===x)});h.classList.remove('go');void h.offsetWidth;h.classList.add('go');q('[data-t]').textContent=o.t;q('[data-d]').textContent=o.d;q('[data-ask]').dataset.ask=o.ask;setTimeout(function(){q('[data-u]').setAttribute('href','#cy-'+o.k);['--g1','--g2','--g3'].forEach(function(v,i){h.style.setProperty(v,o.bg[i])})},still?0:80);var p=x.parentNode;if(p.scrollWidth>p.clientWidth)p.scrollTo({left:x.offsetLeft-(p.clientWidth-x.offsetWidth)/2,behavior:still?'auto':'smooth'})})})}
document.addEventListener('click',function(e){var a=e.target.closest('[data-ask]');if(a)ask(a.dataset.ask)});
var r=document.querySelector('[data-rs]');if(r)r.querySelector('input').addEventListener('input',function(){r.style.setProperty('--x',this.value+'%')});
})();