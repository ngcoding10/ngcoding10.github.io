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

var UF={group:function(s,sel,fn){var a=s.querySelectorAll(sel);a.forEach(function(b){b.addEventListener('click',function(){a.forEach(function(x){x.setAttribute('aria-pressed',x===b);});fn(b);});});},
cover:function(root,id){root.querySelectorAll('[data-o]').forEach(function(e){e.setAttribute(e.dataset.s?'stroke':'fill','url(#fab-'+id+'-'+e.dataset.o+')');});},
text:function(s,sel,v){s.querySelectorAll(sel).forEach(function(n){n.textContent=v;});},
say:function(n,v){document.querySelectorAll('form.rq [name="'+n+'"]').forEach(function(i){i.value=v;});}};
var SHADE=(function SHADE_CODE() { // the shade as it folds up. v: 0 all the way down, 100 all the way up
  return function (v, fab) {
    var f1 = function (n) { return Math.round(n * 10) / 10; }, x = 322, w = 556, y0 = 104, S = 92, L = 6 * S, len = L - (L - 120) * v / 100, i, o = '', up = (L - len) / S, n = Math.ceil(up - 0.001), lip = n ? Math.min(n * 17, len * 0.62) : 0, flat = len - lip, d;
    var pan = function (y, h, dark) { d = 'M' + x + ' ' + f1(y) + 'H' + (x + w) + 'V' + f1(y + h) + 'Q' + (x + w / 2) + ' ' + f1(y + h + 9) + ' ' + x + ' ' + f1(y + h) + 'Z'; return '<path d="' + d + '" fill="url(#fab-' + fab + '-0)"/><path d="' + d + '" fill="url(#rmf)" opacity="' + dark + '"/><path d="M' + x + ' ' + f1(y + h) + 'Q' + (x + w / 2) + ' ' + f1(y + h + 9) + ' ' + (x + w) + ' ' + f1(y + h) + '" fill="none" stroke="#000" stroke-opacity=".42" stroke-width="3"/>'; };
    for (i = n - 1; i >= 0; i--) o += pan(y0 + flat - 26, 26 + (i + 1) * (lip / n), 1);
    var k = Math.floor(flat / S); o += '<g>'; for (i = 0; i <= k; i++) { var a = y0 + i * S, h = Math.min(S, flat - i * S); if (h > 1) o = pan(a, h, 0.8) + o; }
    var top = ''; for (i = k; i >= 0; i--) { var a2 = y0 + i * S, h2 = Math.min(S, flat - i * S); if (h2 > 1) top += pan(a2, h2, 0.8); }
    o = ''; for (i = n - 1; i >= 0; i--) o += pan(y0 + flat - 26, 26 + (i + 1) * (lip / n), 1);
    return '<g filter="url(#rms)">' + o + top + '</g><rect x="' + (x - 4) + '" y="88" width="' + (w + 8) + '" height="24" rx="3" fill="url(#fab-' + fab + '-0)"/><rect x="' + (x - 4) + '" y="88" width="' + (w + 8) + '" height="24" rx="3" fill="url(#rmf)"/>';
  };
})();
(function(){var s=document.querySelector('[data-uf=shade]');if(!s)return;var on={},g=s.querySelector('[data-shade]'),r=s.querySelector('[data-pull]'),cur='shade',first=s.querySelector('[data-fab][aria-pressed=true]').dataset.fab;on.shade=first;
s.querySelectorAll('[data-part]').forEach(function(p){var e=p.querySelector('[data-o]');on[p.dataset.part]=(e.getAttribute('fill')+e.getAttribute('stroke')).match(/fab-([a-z0-9]+)-/)[1];});
function pull(){g.innerHTML=SHADE(+r.value,on.shade);}
function mark(){s.querySelectorAll('[data-fab]').forEach(function(b){var y=b.dataset.fab===on[cur];b.setAttribute('aria-pressed',y);if(y)UF.text(s,'[data-fabric-name]',b.getAttribute('aria-label'));});}
r.addEventListener('input',pull);UF.group(s,'[data-piece-set]',function(b){cur=b.dataset.pieceSet;mark();});
s.querySelectorAll('[data-fab]').forEach(function(b){b.addEventListener('click',function(){on[cur]=b.dataset.fab;if(cur==='shade')pull();else UF.cover(s.querySelector('[data-part='+cur+']'),b.dataset.fab);mark();UF.say('Fabric idea',s.querySelector('[data-piece-set][aria-pressed=true]').textContent+' in '+b.getAttribute('aria-label').toLowerCase());});});})();
var PIL=(function PIL_CODE() { // v: 0 flat and tired, 100 full
  return function (v, seam) {
    var t = v / 100, c = 34 + 72 * (1 - t), f = function (n) { return Math.round(n * 10) / 10; }, y = 250 - 150 * t - 34, y2 = 356, k = 26 + 22 * t, sag = 26 * (1 - t), d = 'M70 ' + f(y + c) + 'Q300 ' + f(y + sag * 1.6 - 26 * t) + ' 530 ' + f(y + c) + 'Q' + f(530 - k * 0.6) + ' ' + f((y + c + y2) / 2) + ' 530 ' + y2 + 'Q300 ' + f(y2 + 14 + 16 * t) + ' 70 ' + y2 + 'Q' + f(70 + k * 0.6) + ' ' + f((y + c + y2) / 2) + ' 70 ' + f(y + c) + 'Z', w = '', i;
    for (i = 0; i < 5; i++) w += 'M' + (130 + i * 78) + ' ' + f(y + 60 + 26 * (1 - t) + (i % 2) * 12) + 'q' + (28 + i * 4) + ' ' + f(26 * (1 - t) + 6) + ' ' + (66 - i * 5) + ' ' + f((i % 2 ? -10 : 12) * (1 - t));
    return '<svg viewBox="40 60 520 350" aria-hidden="true"><defs><clipPath id="plc"><path d="' + d + '"/></clipPath><filter id="plb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="17"/></filter><filter id="pls" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs><ellipse cx="306" cy="376" rx="250" ry="17" fill="#1f3325" opacity=".3" filter="url(#pls)"/><g clip-path="url(#plc)"><path d="' + d + '" fill="url(#fab-rust-0)"/><path d="' + d + '" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="54" filter="url(#plb)" transform="translate(-14 -16)"/><path d="' + d + '" fill="none" stroke="#fff" stroke-opacity="' + f(0.3 + 0.4 * t) + '" stroke-width="46" filter="url(#plb)" transform="translate(16 26)" style="mix-blend-mode:soft-light"/><path d="' + w + '" fill="none" stroke="#000" stroke-opacity="' + f(0.6 * (1 - t)) + '" stroke-width="9" filter="url(#pls)"/></g><path d="' + d + '" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="13" transform="translate(0 3)"/><path d="' + d + '" fill="none" stroke="url(#fab-cream-0)" stroke-width="10"/></svg>';
  };
})();(function(){var s=document.querySelector('[data-pil]');if(!s)return;var r=s.querySelector('[data-fill]');r.addEventListener('input',function(){s.querySelector('[data-pw]').innerHTML=PIL(+r.value);});})();