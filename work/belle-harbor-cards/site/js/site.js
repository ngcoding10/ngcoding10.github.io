window.HOURS = [[["9:00","14:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]]];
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

(function(){var h=document.querySelector('.hero--qf');if(!h)return;var C=[["Gold",["#8a5a0c","#e2a92c","#ffe9a3"]],["Silver",["#5d6a78","#b4c0cb","#ffffff"]],["Pink",["#a01f58","#ee5c95","#ffc6dc"]],["Blue",["#123f8c","#2f78d8","#a9d2ff"]],["Red",["#7a0d18","#dc2733","#ffa49d"]]],a=16,c=0,A=function(s){return h.querySelectorAll(s)},q=function(s){return h.querySelector(s)};
function art(n){return n===8||n===11||n===18||(n>79&&n<90)?'an':'a'}
function go(){var t=String(a),two=t.length>1;q('[data-qf-two]').toggleAttribute('hidden',!two);q('[data-qf-one]').toggleAttribute('hidden',two);A('[data-qf-s]').forEach(function(g,i){var n=two?t[i]:t[0];g.querySelectorAll('[data-n]').forEach(function(x){x.toggleAttribute('hidden',x.getAttribute('data-n')!==n)})});
C[c][1].forEach(function(x,i){h.style.setProperty('--f'+i,x)});q('[data-qf-o]').textContent=a;q('[data-qf-c]').textContent=a;A('[data-qf-f]').forEach(function(b,i){b.setAttribute('aria-pressed',i===c)});A('[data-qf-a]').forEach(function(b){b.setAttribute('aria-pressed',+b.getAttribute('data-qf-a')===a)});
var k=C[c][0].toLowerCase();q('[data-qf-t]').textContent=two?'Ask for a '+t[0]+' and '+(t[1]==='8'?'an ':'a ')+t[1]+' in '+k+'.':'Ask for '+art(a)+' '+t+' in '+k+'.'}
A('[data-qf-d]').forEach(function(b){b.addEventListener('click',function(){a=Math.max(1,Math.min(99,a+ +b.getAttribute('data-qf-d')));go()})});A('[data-qf-a]').forEach(function(b){b.addEventListener('click',function(){a=+b.getAttribute('data-qf-a');go()})});A('[data-qf-f]').forEach(function(b,i){b.addEventListener('click',function(){c=i;go()})});go()})();
document.querySelectorAll('[data-qh]').forEach(function(b){var i=b.querySelector('[data-qh-i]');i.addEventListener('input',function(){var v=+i.value,m=function(n){return '$'+n.toFixed(2)};b.querySelector('[data-qh-a]').textContent=m(v);b.querySelector('[data-qh-t]').textContent=m(v);b.querySelector('[data-qh-h]').textContent=m(Math.round(v*50)/100)})});
document.querySelectorAll('[data-qy]').forEach(function(b){var i=b.querySelector('input');function go(){var t=i.value.trim()||'YOUR WORDS';b.querySelectorAll('[data-qs-t]').forEach(function(e){var w=+e.getAttribute('data-w'),m=+e.getAttribute('data-h');e.textContent=t;e.style.fontSize=m+'px';var g=e.getComputedTextLength();if(g>w)e.style.fontSize=(m*w/g).toFixed(1)+'px'})}i.addEventListener('input',go);i.addEventListener('keydown',function(e){if(e.key==='Enter')i.blur()});go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go)});