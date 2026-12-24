window.HOURS = [[["07:00","16:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["07:00","19:00"]]];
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

(function(){var h=document.querySelector('[data-bar]');if(!h)return;function bar(load, th, top, low) {
  var S = { 45: [190, 37], 35: [154, 32], 25: [126, 27], 10: [98, 21], 5: [80, 17], 2.5: [62, 13] }, K = .36, x = 500, o = '', hx = 590, hy = 285, t = Math.tan(th * Math.PI / 180) * 175;
  var post = '<path d="M566 640V44q0-10 10-10h30q10 0 10 10v596z" fill="url(#pst)"/><path d="M570 42q2-5 8-5h26q6 0 8 5" stroke="#77787f" stroke-width="2.500" fill="none"/>'; for (var h = 78; h < 560; h += 62) post += '<ellipse cx="589" cy="' + h + '" rx="7" ry="8" fill="#0a0a0b"/><path d="M582 ' + (h + 2) + 'a7 8 0 0 0 14 0" fill="none" stroke="#6a6a70" stroke-width="1.500"/>';
  var shaft = 'M' + hx + ' ' + hy + 'Q' + (hx + 175) + ' ' + (hy - t) + ' ' + 960 + ' ' + (hy - t * 1.12);
  var sh = '<path d="' + shaft + '" stroke="#3a3c42" stroke-width="26" fill="none"/><path d="' + shaft + '" stroke="#8d929a" stroke-width="20" fill="none"/><path d="' + shaft + '" stroke="#f3f5f7" stroke-width="6" fill="none" transform="translate(0 -4)"/><path d="' + shaft + '" stroke="#24262b" stroke-width="19" stroke-dasharray="1.500 3.500" opacity=".34" fill="none"/>';
  o += '<rect x="506" y="-12" width="90" height="24" fill="url(#chr)"/><rect x="150" y="-21" width="360" height="42" fill="url(#chr)"/>';
  o += '<path d="M500-31h24a11 31 0 0 1 0 62h-24z" fill="url(#chr)"/><ellipse cx="500" cy="0" rx="11" ry="31" fill="#c9cdd3"/>';
  load.forEach(function (p, i) { var r = S[p][0], w = S[p][1], k = r * K, id = 'c' + i; x -= w;
    o += '<g class="pl' + (i === load.length - 1 ? ' pl--new' : '') + '"><path d="M' + x + ' ' + -r + 'h' + (w - 3) + 'a' + k + ' ' + r + ' 0 0 1 0 ' + 2 * r + 'h' + -(w - 3) + 'z" fill="url(#rim)"/><path d="M' + (x + w - 3) + ' ' + -r + 'a' + k + ' ' + r + ' 0 0 1 0 ' + 2 * r + '" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/>'
      + '<g transform="translate(' + x + ' 0) scale(' + K + ' 1)"><circle r="' + r + '" fill="url(#irn)"/><circle r="' + (r - 5) + '" fill="none" stroke="#77787f" stroke-width="3"/><circle r="' + r * .87 + '" fill="url(#dsh)"/><circle r="' + r * .87 + '" fill="none" stroke="#08080a" stroke-width="5"/><circle r="' + r * .34 + '" fill="url(#irn)" stroke="#0b0b0d" stroke-width="3"/><circle r="' + (r * .34 - 4) + '" fill="none" stroke="#66676e" stroke-width="2"/>'
      + (p === 45 ? '<path id="' + id + 'a" d="M' + -r * .62 + ' 0a' + r * .62 + ' ' + r * .62 + ' 0 0 1 ' + r * 1.24 + ' 0" fill="none"/><path id="' + id + 'b" d="M' + -r * .76 + ' 0a' + r * .76 + ' ' + r * .76 + ' 0 0 0 ' + r * 1.52 + ' 0" fill="none"/><g font-family="Big Shoulders Display,Impact,sans-serif" font-weight="700" fill="#f6f1ea" text-anchor="middle"><text font-size="33" letter-spacing="3"><textPath href="#' + id + 'a" startOffset="50%">' + top + '</textPath></text><text font-size="31" letter-spacing="5"><textPath href="#' + id + 'b" startOffset="50%">' + low + '</textPath></text></g>' : '')
      + '<g font-family="Big Shoulders Display,Impact,sans-serif" font-weight="700" fill="#f6f1ea" text-anchor="middle"><text x="' + -r * .6 + '" y="' + r * .11 + '" font-size="' + r * .33 + '">' + p + '</text><text x="' + r * .6 + '" y="' + r * .11 + '" font-size="' + r * .33 + '">' + p + '</text>' + (p !== 45 ? '<text y="' + -r * .5 + '" font-size="' + r * .25 + '">LB</text><text y="' + r * .7 + '" font-size="' + r * .25 + '">LB</text>' : '') + '</g>'
      + '<path d="M' + -r * .93 + ' ' + -r * .2 + 'A' + r * .95 + ' ' + r * .95 + ' 0 0 1 ' + -r * .1 + ' ' + -r * .945 + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/></g></g>'; });
  var c = x; if (load.length) { o += '<path d="M' + (c - 26) + ' -33h22a12 33 0 0 1 0 66h-22z" fill="#141416"/><ellipse cx="' + (c - 26) + '" cy="0" rx="12" ry="33" fill="#2c2d32" stroke="#5c5d64" stroke-width="2"/>'; c -= 26; }
  o += '<path d="M150-21H' + c + 'a7.500 21 0 0 1 0 42H150z" fill="url(#chr)"/><ellipse cx="150" cy="0" rx="7.500" ry="21" fill="#dfe2e6"/><ellipse cx="150" cy="0" rx="4" ry="11" fill="#8b9098"/>';
  return post + sh + '<g transform="translate(0 ' + hy + ') rotate(' + -th + ' ' + hx + ' 0)">' + o + '</g><path d="M560 322v-20h58v-42h18v62z" fill="#1d1e22"/><path d="M560 302h58v-42" fill="none" stroke="#6d6f77" stroke-width="3"/><rect x="560" y="322" width="76" height="16" fill="#101013"/><rect x="550" y="450" width="90" height="200" fill="url(#fde)"/>';
}
var L=[45,45,45],g=h.querySelector('[data-g]'),n=h.querySelector('[data-n]'),m=h.querySelector('[data-m]'),W={45:37,35:32,25:27,10:21,5:17,2.5:13},T=["BARBELL FITNESS","SUNNYSIDE QUEENS"],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function sum(){return L.reduce(function(a,b){return a+b},0)}function bend(v){return Math.min(7.5,v/48)}var th=bend(sum()),raf=0;
function put(anim){var s=sum(),to=bend(s);n.textContent=45+2*s;m.textContent=s?'45 lb bar, plus '+s+' on each side':'Just the 45 lb bar';g.innerHTML=bar(L,th,T[0],T[1]);if(!anim)g.querySelectorAll('.pl--new').forEach(function(e){e.classList.remove('pl--new')});cancelAnimationFrame(raf);
if(still){th=to;g.innerHTML=bar(L,th,T[0],T[1]);return}var v=0,wait=anim?300:0,t0=0;(function f(t){if(!t0)t0=t||0;if(t&&t-t0>wait){v+=(to-th)*.09;v*=.8;th+=v;g.innerHTML=bar(L,th,T[0],T[1]);g.querySelectorAll('.pl--new').forEach(function(e){e.classList.remove('pl--new')});if(Math.abs(to-th)<.01&&Math.abs(v)<.01)return}raf=requestAnimationFrame(f)})()}
h.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){var p=+b.dataset.p,w=L.reduce(function(a,x){return a+W[x]},0);if(w+W[p]>300){m.textContent='No room left on the sleeve. Take one off first.';return}L.push(p);put(1)})});
h.querySelector('[data-off]').addEventListener('click',function(){L.pop();put()});h.querySelector('[data-strip]').addEventListener('click',function(){L=[];put()})})();
document.querySelectorAll('[data-week]').forEach(function(w){var l=w.querySelectorAll('.wk__l');w.querySelectorAll('input').forEach(function(x,i){x.addEventListener('change',function(){l.forEach(function(y,j){y.hidden=i!==j})})})});