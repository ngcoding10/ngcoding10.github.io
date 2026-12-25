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
(function(){var s=document.querySelector('[data-uf=dinette]');if(!s)return;
function lab(q){var b=s.querySelector(q+'[aria-pressed=true]');return b?(b.getAttribute('aria-label')||b.textContent):'';}
function say(){UF.say('Fabric idea',lab('[data-fab]')+' with '+lab('[data-welt]').toLowerCase()+' piping');}
UF.group(s,'[data-fab]',function(b){UF.cover(s.querySelector('.piece'),b.dataset.fab);UF.text(s,'[data-fabric-name]',b.getAttribute('aria-label'));say();});
UF.group(s,'[data-welt]',function(b){s.style.setProperty('--welt',b.dataset.welt);say();});})();
var PAD=(function PAD_CODE() {
  return function (o) { // o: {s: shape, l, w: inches, c}
    var f = function (n) { return Math.round(n * 10) / 10; }, k = 7.6, L = (o.s === 'round' || o.s === 'square' ? o.w : o.l) * k, W = o.w * k, cx = 420, cy = 230, x = cx - L / 2, y = cy - W / 2, d, i, s = '';
    if (o.s === 'round' || o.s === 'oval') d = 'M' + f(x) + ' ' + cy + 'A' + f(L / 2) + ' ' + f(W / 2) + ' 0 0 1 ' + f(x + L) + ' ' + cy + 'A' + f(L / 2) + ' ' + f(W / 2) + ' 0 0 1 ' + f(x) + ' ' + cy + 'Z';
    else d = 'M' + f(x + 14) + ' ' + f(y) + 'H' + f(x + L - 14) + 'Q' + f(x + L) + ' ' + f(y) + ' ' + f(x + L) + ' ' + f(y + 14) + 'V' + f(y + W - 14) + 'Q' + f(x + L) + ' ' + f(y + W) + ' ' + f(x + L - 14) + ' ' + f(y + W) + 'H' + f(x + 14) + 'Q' + f(x) + ' ' + f(y + W) + ' ' + f(x) + ' ' + f(y + W - 14) + 'V' + f(y + 14) + 'Q' + f(x) + ' ' + f(y) + ' ' + f(x + 14) + ' ' + f(y) + 'Z';
    var n = Math.max(2, Math.round(L / k / 18)), g = L / n, grain = '';
    for (i = 0; i < 15; i++) grain += '<path d="M' + f(x) + ' ' + f(y + W * (i + 0.5) / 15) + 'q' + f(L / 4) + ' ' + (i % 3 * 5 - 5) + ' ' + f(L / 2) + ' 0t' + f(L / 2) + ' ' + (i % 2 * 3) + '"/>';
    for (i = 0; i < n; i++) { var last = i === n - 1, a = x + i * g; s += '<g' + (last ? ' transform="translate(' + f(Math.min(78, 800 - x - L)) + ' -14) rotate(3 ' + f(a) + ' ' + cy + ')"' : '') + '><clipPath id="pd' + i + '"><rect x="' + f(a) + '" y="0" width="' + f(g - 1.5) + '" height="470"/></clipPath>' + (last ? '<path d="' + d + '" clip-path="url(#pd' + i + ')" fill="#000" opacity=".34" transform="translate(10 16)"/>' : '') + '<g clip-path="url(#pd' + i + ')"><path d="' + d + '" fill="' + o.c + '"/><path d="' + d + '" fill="url(#pdl)"/><path d="' + d + '" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="9"/><path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-dasharray="7 6"/></g>' + (i ? '<path d="M' + f(a) + ' ' + f(o.s === 'round' || o.s === 'oval' ? cy - W / 2 * Math.sqrt(Math.max(0, 1 - Math.pow((a - cx) / (L / 2), 2))) : y) + 'V' + f(o.s === 'round' || o.s === 'oval' ? cy + W / 2 * Math.sqrt(Math.max(0, 1 - Math.pow((a - cx) / (L / 2), 2))) : y + W) + '" stroke="#000" stroke-opacity=".55" stroke-width="3"/>' : '') + '</g>'; }
    return '<svg viewBox="0 0 840 460" aria-hidden="true"><defs><clipPath id="pdw"><path d="' + d + '"/></clipPath><linearGradient id="pdl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs><path d="' + d + '" fill="#14302f" opacity=".28" transform="translate(12 18)"/><path d="' + d + '" fill="#a9642f"/><g clip-path="url(#pdw)" fill="none" stroke="#6b3712" stroke-opacity=".45" stroke-width="2.4">' + grain + '</g><path d="' + d + '" fill="none" stroke="#5e2f0e" stroke-width="4"/>' + s + '</svg>';
  };
})();(function(){var s=document.querySelector('[data-pads]');if(!s)return;var o={s:'rect',l:78,w:42,c:'#6b4a33'},cn='brown';
function draw(){s.querySelector('[data-pad]').innerHTML=PAD(o);var sq=o.s==='round'||o.s==='square',z=sq?(o.s==='round'?o.w+' inches across':o.w+' x '+o.w+' inches'):o.l+' x '+o.w+' inches';UF.text(s,'[data-pz]',z);}
s.querySelector('[data-pl]').addEventListener('input',function(){var v=+this.value;if(o.s==='round'||o.s==='square')o.w=Math.round(36+(v-48)/2);else{o.l=v;o.w=42;}draw();});
UF.group(s,'[data-ps]',function(b){o.s=b.dataset.ps;var v=+s.querySelector('[data-pl]').value;if(o.s==='round'||o.s==='square')o.w=Math.round(36+(v-48)/2);else{o.l=v;o.w=42;}draw();});UF.group(s,'[data-pc]',function(b){o.c=b.dataset.pc;draw();});})();