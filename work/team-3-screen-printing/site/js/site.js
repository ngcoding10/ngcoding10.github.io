window.HOURS = [null,[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],null];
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

(function(){var r=document.querySelector('[data-pp]');if(r){var q=function(s){return document.querySelector(s)},sv=r.querySelector('svg'),sq=q('[data-sq]'),A=112,Z=462,p=0,busy=0;
function set(v){p=Math.max(0,Math.min(1,v));var y=A+(Z-A)*p;sq.setAttribute('transform','translate(0 '+y+')');sq.setAttribute('aria-valuenow',Math.round(p*100));q('[data-ink]').setAttribute('height',Math.max(0,y+28-150));q('[data-film]').setAttribute('height',Math.max(0,y+26-96));r.classList.toggle('go',p>.12)}
function done(){r.classList.add('up')}function again(){cancelAnimationFrame(busy);r.classList.remove('up');set(0)}
function run(){if(r.classList.contains('up'))again();cancelAnimationFrame(busy);if(matchMedia('(prefers-reduced-motion:reduce)').matches){set(1);done();return}var t0=0,s=p;busy=requestAnimationFrame(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/1100/(1-s||1));set(s+(1-s)*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2));if(k<1)busy=requestAnimationFrame(f);else setTimeout(done,180)})}
var drag=null;function at(e){var b=sv.getBoundingClientRect();return (e.clientY-b.top)/b.height*580}
sq.addEventListener('pointerdown',function(e){cancelAnimationFrame(busy);drag=at(e)-(A+(Z-A)*p);sq.setPointerCapture(e.pointerId);e.preventDefault()});sq.addEventListener('pointermove',function(e){if(drag===null)return;set((at(e)-drag-A)/(Z-A));if(p>.985){drag=null;setTimeout(done,120)}});['pointerup','pointercancel'].forEach(function(n){sq.addEventListener(n,function(){drag=null;if(p>.8&&!r.classList.contains('up')){set(1);done()}})});
sq.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){set(p+.1);e.preventDefault();if(p>=1)done()}if(e.key==='ArrowUp'){set(p-.1);e.preventDefault()}});q('[data-go]').addEventListener('click',run);q('[data-again]').addEventListener('click',again);
function words(){var n=q('[data-pn]').value.trim().toUpperCase(),z=q('[data-pz]').value.trim();document.querySelectorAll('[data-tn]').forEach(function(t){t.firstChild.textContent=n;t.setAttribute('font-size',50);var L=t.getComputedTextLength()||1;t.setAttribute('font-size',Math.min(64,50*306/L))});document.querySelectorAll('[data-tz]').forEach(function(t){t.textContent=z})}
[q('[data-pn]'),q('[data-pz]')].forEach(function(i){i.addEventListener('input',words)});words();if(document.fonts)document.fonts.load('400 20px "Alfa Slab One"').then(words,words);
function pick(sel,fn){document.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll(sel).forEach(function(x){x.setAttribute('aria-pressed',x===b)});fn(b)})})}
pick('[data-ps]',function(b){q('[data-shirt]').setAttribute('fill',b.dataset.ps)});pick('[data-pi]',function(b){['[data-print]','[data-film]','[data-wet]'].forEach(function(s){q(s).setAttribute('fill',b.dataset.pi)})});set(0.36)}
var m=document.querySelector('[data-me]');if(m){var W=m.querySelectorAll('[data-mw]'),R=m.querySelectorAll('[data-mr]');function up(){var w=m.querySelector('[data-mw][aria-pressed=true]').dataset.mw,k=w==='run'?m.querySelector('[data-mr][aria-pressed=true]').dataset.mr:w;R.forEach(function(x){x.disabled=w!=='run'});m.querySelectorAll('[data-mm]').forEach(function(x){x.hidden=x.dataset.mm!==k})}[W,R].forEach(function(G){G.forEach(function(b){b.addEventListener('click',function(){G.forEach(function(x){x.setAttribute('aria-pressed',x===b)});up()})})})}})();