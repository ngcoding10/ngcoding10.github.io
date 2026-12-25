window.HOURS = [[["11:00","14:00"]],null,[["13:00","16:00"]],[["13:00","16:00"]],[["13:00","16:00"]],[["11:00","20:00"]],[["11:00","20:00"]]];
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

document.querySelectorAll('.hours td').forEach(function(t){var p=t.textContent.split(', ');if(p.length>1)t.innerHTML='<span>'+p.join('</span><br><span>')+'</span>'});
(function(){
  var bars=[].slice.call(document.querySelectorAll('.mn__nav'));
  function centre(nav,el){nav.scrollLeft=el.offsetLeft-(nav.clientWidth-el.offsetWidth)/2}
  bars.forEach(function(nav){
    var tabs=[].slice.call(nav.querySelectorAll('[role=tab]'));
    if(tabs.length){
      var pick=function(t,user){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById('p-'+x.dataset.part).hidden=!on});centre(nav,t);
        if(user){var bar=nav.closest('.mn__bar'),y=bar.parentNode.querySelector('.mn__part:not([hidden])').getBoundingClientRect().top;if(y<100)window.scrollBy({top:y-bar.offsetHeight-66})}};
      tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t,1)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();pick(n,1)}})});
      var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=ny.getDay(),m=ny.getHours()*60+ny.getMinutes();
      var mins=function(s){s=s.split(':');return s[0]*60+ +s[1]};
      tabs.some(function(t){if(!t.dataset.when)return false;var w=JSON.parse(t.dataset.when);if(w.days.indexOf(d)>-1&&m>=mins(w.from)-60&&m<mins(w.to)){pick(t);return true}});
      return;
    }
    var links=[].slice.call(nav.querySelectorAll('a')),to=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}),now=-1,wait;
    function spy(){var best=0,top=-1e9;to.forEach(function(e,i){var q=e.getBoundingClientRect();if(q.top<190&&q.top>top+4){top=q.top;best=i}});if(best!==now){now=best;links.forEach(function(a,i){a.classList.toggle('on',i===best)});centre(nav,links[best])}}
    links.forEach(function(a,i){a.addEventListener('click',function(){clearTimeout(wait);wait=setTimeout(function(){now=i;links.forEach(function(x,j){x.classList.toggle('on',j===i)});centre(nav,a)},700)})});
    addEventListener('scroll',function(){requestAnimationFrame(spy)},{passive:true});spy();
  });
})();
(function(){document.querySelectorAll('.sec--menu').forEach(function(sec){var box=sec.querySelector('.mn__find input');if(!box)return;var parts=[].slice.call(sec.querySelectorAll('.mn__part')),none=sec.querySelector('.mn__none'),bar=sec.querySelector('.mn__bar'),was=null;
  var flat=function(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
  box.addEventListener('input',function(){var q=flat(box.value.trim()),any=0;sec.classList.toggle('finding',!!q);bar.hidden=!!q;
    if(q&&!was)was=parts.map(function(p){return p.hidden});
    parts.forEach(function(p,i){var n=0;p.querySelectorAll('.mn__g').forEach(function(g){var all=q&&flat(g.querySelector('h3').textContent).indexOf(q)>-1,k=0;g.querySelectorAll('li').forEach(function(l){var ok=!q||all||flat(l.textContent).indexOf(q)>-1;l.hidden=!ok;k+=ok});g.hidden=!k;n+=k});any+=n;if(q)p.hidden=!n});
    if(!q&&was){parts.forEach(function(p,i){p.hidden=was[i]});was=null}
    none.hidden=!q||!!any});
})})();
(function(){var h=document.querySelector('[data-frost]');if(!h)return;var O=JSON.parse(h.getAttribute('data-frost'));function cake(o) {
  var sd = 7; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } function f(n) { return Math.round(n * 10) / 10; }
  function hx(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); } function mx(a, b, t) { a = hx(a); b = hx(b); return '#' + a.map(function (v, i) { return ('0' + Math.round(v + (b[i] - v) * t).toString(16)).slice(-2); }).join(''); }
  var BASE = o.cream || '#fff4dc', TB = o.tint || mx0(BASE), F = o.finish === 'fade' ? BASE : o.tint || BASE, LT = mx(F, '#ffffff', 0.5), SH = mx(F, '#5a2a5a', 0.24), DK = mx(F, '#4a1c4a', 0.42);
  function mx0(c) { return c; }
  var CR = { chocolate: ['#5b2d1a', '#3c1a0d', '#7a4126'], vanilla: ['#f6d88f', '#e2b85f', '#fdebb8'], white: ['#fff3d8', '#ead7ae', '#fffbef'], funfetti: ['#fdeebf', '#ead08c', '#fff8dc'], redvelvet: ['#ab1f30', '#7f101f', '#c93a49'], banana: ['#e9bd6b', '#c48f3b', '#f5d592'] }[o.crumb] || ['#f6d88f', '#e2b85f', '#fdebb8'];
  var PC = ['#ff4f8b', '#ffc21c', '#28b8c9', '#7b5be0', '#ff7a2f', '#4fbf5a', '#ffffff'];
  var RX = { 6: 262, 8: 312, 10: 356 }[o.size] || 262, RY = RX * 0.34, H = o.tiers === 4 ? 392 : 312, CX = 450, CY = 780 - H - RY; if (o.size === 10) CY += 6;
  var A1 = 0.42, A2 = 1.5; // the wedge, in radians, from the right going clockwise toward the viewer
  function P(a, k, y) { return [CX + Math.cos(a) * RX * (k == null ? 1 : k), CY + Math.sin(a) * RY * (k == null ? 1 : k) + (y || 0)]; }
  function s(p) { return f(p[0]) + ' ' + f(p[1]); }
  function arc(a, b, k, y, move) { var d = '', n = Math.max(6, Math.round(Math.abs(b - a) * 14)); for (var i = 0; i <= n; i++) d += (i ? 'L' : move || 'M') + s(P(a + (b - a) * i / n, k, y)); return d; }
  function spr(x, y, L, w) { var a = r() * 3.14, dx = Math.cos(a) * L, dy = Math.sin(a) * L, c = PC[Math.floor(r() * PC.length)]; return '<path d="M' + f(x - dx) + ' ' + f(y - dy) + 'L' + f(x + dx) + ' ' + f(y + dy) + '" stroke="#3b1236" stroke-width="' + w + '" opacity=".2" transform="translate(1.5 3)"/><path d="M' + f(x - dx) + ' ' + f(y - dy) + 'L' + f(x + dx) + ' ' + f(y + dy) + '" stroke="' + c + '" stroke-width="' + w + '"/>'; }
  var top1 = A2, top2 = A1 + 6.2832; // the frosted part of the circle
  var side = arc(A2, Math.PI + 0.02, 1, 0) + arc(Math.PI + 0.02, A2, 1, H, 'L') + 'Z', side2 = arc(-0.02, A1, 1, 0) + arc(A1, -0.02, 1, H, 'L') + 'Z';
  var out = '<svg class="occake" viewBox="0 128 900 732" aria-hidden="true"><defs><linearGradient id="oqS" x1="0" x2="1"><stop offset="0" stop-color="' + SH + '"/><stop offset=".16" stop-color="' + F + '"/><stop offset=".34" stop-color="' + LT + '"/><stop offset=".62" stop-color="' + F + '"/><stop offset="1" stop-color="' + DK + '"/></linearGradient><linearGradient id="oqF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + BASE + '"/><stop offset=".45" stop-color="' + mx(BASE, TB, 0.45) + '"/><stop offset="1" stop-color="' + TB + '"/></linearGradient><linearGradient id="oqG" x1="0" x2="1"><stop offset="0" stop-color="#5a2a5a" stop-opacity=".26"/><stop offset=".18" stop-color="#5a2a5a" stop-opacity="0"/><stop offset=".34" stop-color="#fff" stop-opacity=".4"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a2a5a" stop-opacity=".34"/></linearGradient><radialGradient id="oqT" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="' + LT + '"/><stop offset=".7" stop-color="' + F + '"/><stop offset="1" stop-color="' + SH + '"/></radialGradient><linearGradient id="oqD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="oqP" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#eef4f6"/><stop offset="1" stop-color="#b9cdd4"/></linearGradient><clipPath id="oqC"><path d="' + side + side2 + '"/></clipPath><clipPath id="oqCT"><path d="' + arc(top1, top2, 1, 0) + 'L' + CX + ' ' + f(CY) + 'Z"/></clipPath><filter id="oqB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter><filter id="oqb" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="7"/></filter></defs>';
  // stand
  var by = CY + H; out += '<ellipse cx="450" cy="' + f(by + 40) + '" rx="' + (RX + 84) + '" ry="' + f(RY + 34) + '" fill="#8a4a10" opacity=".3" filter="url(#oqB)"/><ellipse cx="450" cy="' + f(by + 16) + '" rx="' + (RX + 62) + '" ry="' + f(RY + 24) + '" fill="#a9c1c9"/><ellipse cx="450" cy="' + f(by + 6) + '" rx="' + (RX + 62) + '" ry="' + f(RY + 24) + '" fill="url(#oqP)"/><ellipse cx="450" cy="' + f(by + 8) + '" rx="' + (RX + 40) + '" ry="' + f(RY + 13) + '" fill="#d6e4e8"/><ellipse cx="450" cy="' + f(by + 12) + '" rx="' + (RX + 14) + '" ry="' + f(RY + 8) + '" fill="#3b1236" opacity=".3" filter="url(#oqb)"/>';
  // the two cut faces: parallelograms from the middle out to the edge
  function band(e, t0, t1, wob, k1) { var n = 14, a = [], b = []; for (var i = 0; i <= n; i++) { var u = i / n * (k1 || 1), x = CX + (e[0] - CX) * u, y = CY + (e[1] - CY) * u; a.push([x, y + H * t0 + (r() - 0.5) * wob]); b.push([x, y + H * t1 + (r() - 0.5) * wob]); } return 'M' + a.map(s).join('L') + 'L' + b.reverse().map(s).join('L') + 'Z'; }
  var E1 = P(A1), E2 = P(A2), n = o.tiers, fr = 0.045, gap = 0.034, lay = (1 - fr - gap * (n - 1)) / n, fil = o.peek || F;
  [[E2, 0], [E1, 1]].forEach(function (q) { var e = q[0], dark = q[1]; out += '<path d="' + band(e, 0, 1, 0) + '" fill="' + CR[0] + '"/>';
    for (var i = 0; i < n; i++) { var t = fr + i * (lay + gap); for (var j = 0; j < 120 / n * 2; j++) { var u = 0.02 + r() * 0.94, v = t + 0.02 + r() * (lay - 0.03), x = CX + (e[0] - CX) * u, y = CY + (e[1] - CY) * u + H * v; out += o.crumb === 'funfetti' && r() < 0.42 ? '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(3 + r() * 3) + '" fill="' + PC[Math.floor(r() * 6)] + '"/>' : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(2 + r() * 5) + '" ry="' + f(1.5 + r() * 3) + '" fill="' + (r() < 0.55 ? CR[1] : CR[2]) + '" opacity=".7"/>'; }
      if (i < n - 1) out += '<path d="' + band(e, t + lay, t + lay + gap, 4) + '" fill="' + fil + '"/><path d="' + band(e, t + lay + gap * 0.72, t + lay + gap, 2) + '" fill="#4a1c4a" opacity=".16"/>'; }
    out += '<path d="' + band(e, 0, fr, 1) + '" fill="' + F + '"/>'; // frosting on the outside edge
    var w = dark ? 0.955 : 0.93, xe = CX + (e[0] - CX) * w, ye = CY + (e[1] - CY) * w; out += '<path d="M' + s([xe, ye]) + 'L' + s(e) + 'L' + s([e[0], e[1] + H]) + 'L' + s([xe, ye + H]) + 'Z" fill="' + F + '"/>'; if (dark) out += '<path d="' + band(e, 0, 1, 0) + '" fill="#2a0c1c" opacity=".05"/>'; });
  out += '<path d="M' + CX + ' ' + f(CY) + 'L' + s([CX - 44, CY + 40]) + 'V' + f(CY + H + 40) + 'L' + CX + ' ' + f(CY + H) + 'Z" fill="none"/><path d="M' + CX + ' ' + f(CY) + 'V' + f(CY + H) + '" stroke="#2a0c1c" stroke-width="5" opacity=".28"/>';
  if (o.pinata) { var q = '<path d="M' + (CX - 74) + ' ' + f(CY + 78) + 'C' + (CX - 40) + ' ' + f(CY + 34) + ' ' + (CX + 60) + ' ' + f(CY + 36) + ' ' + (CX + 82) + ' ' + f(CY + 84) + 'L' + (CX + 88) + ' ' + f(CY + H - 6) + 'L' + (CX - 34) + ' ' + f(CY + H + 34) + 'Z" fill="' + CR[1] + '"/>', cc = '', i, x, y;
    for (i = 0; i < 260; i++) { y = CY + 96 + r() * (H - 70); var k = (y - CY) / H; x = CX + 8 + (r() - 0.5) * (90 + k * 40); cc += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(5 + r() * 6) + '" fill="' + PC[Math.floor(r() * 7)] + '" stroke="#3b1236" stroke-opacity=".18" stroke-width="1.5"/>'; }
    for (i = 0; i < 150; i++) { var g = Math.pow(r(), 0.7); x = CX + 10 + (r() - 0.35) * 330 * g; y = by + 6 + g * (RY + 6) * (0.4 + r() * 0.7); cc += '<ellipse cx="' + f(x + 2) + '" cy="' + f(y + 6) + '" rx="9" ry="4" fill="#3b1236" opacity=".2"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6 + r() * 5) + '" fill="' + PC[Math.floor(r() * 7)] + '"/><circle cx="' + f(x - 2) + '" cy="' + f(y - 3) + '" r="2" fill="#fff" opacity=".8"/>'; } out += q + cc; }
  // the frosted side
  out += '<path d="' + side + side2 + '" fill="url(#oqS)"/><g clip-path="url(#oqC)">';
  var x0 = CX - RX, x1 = CX + RX, i, x, y, d; function sag(x) { var u = (x - CX) / RX; return RY * Math.sqrt(Math.max(0, 1 - u * u)); }
  function row(yy, amp, ph) { var p = ''; for (var xx = x0 - 4; xx <= x1 + 4; xx += 16) p += (p ? 'L' : 'M') + f(xx) + ' ' + f(CY + yy + sag(xx) + Math.sin(xx * 0.045 + ph) * amp); return p; }
  if (o.finish === 'naked') { for (i = 0; i < n; i++) { y = H * (fr + i * (lay + gap)); out += '<path d="' + row(y + H * lay / 2, 3, i) + '" stroke="' + CR[0] + '" stroke-width="' + f(H * lay * 0.82) + '" fill="none" opacity=".8"/>'; } for (i = 0; i < 46; i++) { x = x0 + r() * RX * 2; y = r() * H; out += '<path d="M' + f(x) + ' ' + f(CY + y + sag(x)) + 'q' + f(30 + r() * 50) + ' ' + f((r() - 0.5) * 16) + ' ' + f(70 + r() * 90) + ' ' + f((r() - 0.5) * 20) + '" stroke="' + (r() < 0.7 ? LT : F) + '" stroke-width="' + f(4 + r() * 16) + '" stroke-linecap="round" fill="none" opacity="' + f(0.25 + r() * 0.4) + '"/>'; } }
  if (o.finish === 'stripe') { var nn = n === 4 ? 12 : 10; for (i = 0; i < nn; i++) { y = H * (i + 0.5) / nn; out += '<path d="' + row(y + 9, 2.4, i * 2) + '" stroke="' + DK + '" stroke-width="9" fill="none" opacity=".42"/><path d="' + row(y - 6, 2.4, i * 2) + '" stroke="' + LT + '" stroke-width="10" fill="none" opacity=".95"/>'; } }
  if (o.finish === 'swoop') { var m = 0; for (var yy = H + 34; yy > -30; yy -= 58) { m++; for (x = x0 - 60 + (m % 2) * 46; x < x1 + 40; x += 92) { y = CY + yy + sag(Math.min(x1, Math.max(x0, x + 40))) - 26; d = 'M' + f(x) + ' ' + f(y) + 'C' + f(x + 10) + ' ' + f(y - 58) + ' ' + f(x + 78) + ' ' + f(y - 70) + ' ' + f(x + 104) + ' ' + f(y - 22) + 'C' + f(x + 78) + ' ' + f(y - 34) + ' ' + f(x + 40) + ' ' + f(y - 26) + ' ' + f(x) + ' ' + f(y) + 'Z'; out += '<path d="' + d + '" fill="' + DK + '" opacity=".34" transform="translate(3 11)"/><path d="' + d + '" fill="' + F + '"/><path d="M' + f(x + 8) + ' ' + f(y - 12) + 'C' + f(x + 26) + ' ' + f(y - 52) + ' ' + f(x + 74) + ' ' + f(y - 58) + ' ' + f(x + 96) + ' ' + f(y - 28) + '" stroke="' + LT + '" stroke-width="11" stroke-linecap="round" fill="none"/>'; } } }
  if (o.finish === 'fade') out += '<path d="' + side + side2 + '" fill="url(#oqF)"/><path d="' + side + side2 + '" fill="url(#oqG)"/>';
  if (o.finish === 'sprinkles') { var ss = ''; for (i = 0; i < 900; i++) { x = x0 + 6 + r() * (RX * 2 - 12); y = CY + sag(x) + 6 + Math.pow(r(), 0.62) * (H - 10); ss += spr(x, y, 7, 6.4); } out += '<g stroke-linecap="round">' + ss + '</g>'; }
  out += '<path d="' + side + '" fill="none"/></g>';
  // top
  out += '<path d="' + arc(top1, top2, 1, 0) + 'L' + CX + ' ' + f(CY) + 'Z" fill="url(#oqT)"/><path d="' + arc(top1 + 0.05, Math.PI + 0.5, 0.985, 2) + '" stroke="' + LT + '" stroke-width="7" stroke-linecap="round" fill="none" opacity=".9"/><g clip-path="url(#oqCT)">';
  if (/swoop|stripe|smooth|fade|sprinkles|naked/.test(o.finish)) for (i = 0; i < 3; i++) { var k = 0.76 - i * 0.24; out += '<ellipse cx="' + CX + '" cy="' + f(CY + 4) + '" rx="' + f(RX * k) + '" ry="' + f(RY * k) + '" fill="none" stroke="' + SH + '" stroke-width="9" opacity=".5"/><ellipse cx="' + CX + '" cy="' + f(CY - 3) + '" rx="' + f(RX * k) + '" ry="' + f(RY * k) + '" fill="none" stroke="' + LT + '" stroke-width="7" opacity=".85"/>'; }
  if (o.finish === 'sprinkles') { ss = ''; for (i = 0; i < 260; i++) { var a = top1 + r() * (top2 - top1), kk = 0.72 + r() * 0.26; var p = P(a, kk); ss += spr(p[0], p[1], 6, 5.6); } out += '<g stroke-linecap="round">' + ss + '</g>'; }
  if (o.finish === 'drip') { out += '<path d="' + arc(top1, top2, 0.99, 0) + 'L' + CX + ' ' + f(CY) + 'Z" fill="#4a2010"/><path d="' + arc(Math.PI - 0.3, Math.PI + 1.7, 0.84, 0) + '" stroke="#9a5a38" stroke-width="13" stroke-linecap="round" fill="none" opacity=".75"/>'; }
  out += '</g>';
  if (o.finish === 'drip') { var dr = ''; function drip(a, b) { for (var t = a; t < b - 0.05;) { var w = Math.min(0.13 + r() * 0.05, b - t), L = 40 + r() * H * 0.42, p1 = P(t, 1.004), p2 = P(t + w, 1.004), g = (p2[0] - p1[0]) * 0.17; dr += '<path d="M' + s([p1[0], p1[1] - 9]) + 'L' + s([p1[0], p1[1] + 14]) + 'C' + s([p1[0] + g, p1[1] + 20]) + ' ' + s([p1[0] + g, p1[1] + 24]) + ' ' + s([p1[0] + g, p1[1] + L - 16]) + 'C' + s([p1[0] + g, p1[1] + L + 8]) + ' ' + s([p2[0] - g, p2[1] + L + 8]) + ' ' + s([p2[0] - g, p2[1] + L - 16]) + 'C' + s([p2[0] - g, p2[1] + 24]) + ' ' + s([p2[0] - g, p2[1] + 20]) + ' ' + s([p2[0], p2[1] + 14]) + 'L' + s([p2[0], p2[1] - 9]) + 'Z" fill="#4a2010"/><path d="M' + s([p1[0] + g * 2.1, p1[1] + 26]) + 'V' + f(p1[1] + L - 18) + '" stroke="#a5653f" stroke-width="5" stroke-linecap="round" opacity=".85"/>'; t += w; } } drip(A2 + 0.02, Math.PI - 0.12); drip(0.02, A1 - 0.01); out += dr; }
  function shell(a, b, y, z, c) { var L = '', st = z / RX * 0.72; for (var t = b; t > a; t -= st * (0.45 + 0.75 * Math.abs(Math.sin(t)) + 0.2)) { var p = P(t, 1.01, y); L += '<g transform="translate(' + s(p) + ')"><ellipse cx="3" cy="' + f(z * 0.34) + '" rx="' + f(z * 0.62) + '" ry="' + f(z * 0.36) + '" fill="#3b1236" opacity=".2"/><path d="M' + f(-z * 0.6) + ' ' + f(z * 0.24) + 'C' + f(-z * 0.72) + ' ' + f(-z * 0.5) + ' ' + f(z * 0.1) + ' ' + f(-z * 0.86) + ' ' + f(z * 0.5) + ' ' + f(-z * 0.3) + 'C' + f(z * 0.76) + ' ' + f(z * 0.1) + ' ' + f(z * 0.5) + ' ' + f(z * 0.42) + ' ' + f(z * 0.1) + ' ' + f(z * 0.42) + 'C' + f(-z * 0.2) + ' ' + f(z * 0.46) + ' ' + f(-z * 0.5) + ' ' + f(z * 0.42) + ' ' + f(-z * 0.6) + ' ' + f(z * 0.24) + 'Z" fill="' + c[0] + '"/><g fill="none" stroke-linecap="round"><path d="M' + f(-z * 0.42) + ' ' + f(z * 0.2) + 'C' + f(-z * 0.46) + ' ' + f(-z * 0.28) + ' ' + f(-z * 0.04) + ' ' + f(-z * 0.56) + ' ' + f(z * 0.26) + ' ' + f(-z * 0.34) + '" stroke="' + c[1] + '" stroke-width="' + f(z * 0.15) + '"/><path d="M' + f(-z * 0.12) + ' ' + f(z * 0.3) + 'C' + f(-z * 0.18) + ' ' + f(-z * 0.1) + ' ' + f(z * 0.14) + ' ' + f(-z * 0.28) + ' ' + f(z * 0.38) + ' ' + f(-z * 0.12) + '" stroke="' + c[1] + '" stroke-width="' + f(z * 0.11) + '"/><path d="M' + f(-z * 0.28) + ' ' + f(z * 0.28) + 'C' + f(-z * 0.32) + ' ' + f(-z * 0.18) + ' ' + f(z * 0.02) + ' ' + f(-z * 0.42) + ' ' + f(z * 0.32) + ' ' + f(-z * 0.24) + '" stroke="' + c[2] + '" stroke-width="' + f(z * 0.05) + '" opacity=".7"/></g></g>'; } return L; }
  if (o.finish === 'fancy') { var W = mx(F, '#ffffff', 0.35), C2 = [W, mx(F, '#ffffff', 0.8), DK]; out += shell(Math.PI, 6.2832 + A1, 0, 44, C2) + shell(A2 + 0.05, Math.PI, 46, 22, C2) + shell(A2 + 0.03, Math.PI, H - 2, 48, C2) + shell(0, A1 - 0.03, H - 2, 48, C2) + shell(A2 + 0.03, Math.PI, 0, 50, C2) + shell(0, A1 - 0.02, 0, 50, C2); }
  return out + '</svg>';
}
  var q=function(s){return h.querySelector(s)},v=function(n){return q('[name='+n+']:checked')};
  function go(){var fi=O.finishes.filter(function(x){return x.v===v('finish').value})[0],no=fi.no||[];
    h.querySelectorAll('[name=crumb],[name=extra]').forEach(function(i){var bad=no.indexOf(i.value)>-1;i.parentNode.classList.toggle('off',bad);if(bad&&i.checked){i.checked=false;if(i.name==='crumb')q('[name=crumb]:not([value='+i.value+'])').checked=true}});
    h.classList.toggle('notint',no.indexOf('tint')>-1);
    var t=no.indexOf('tint')>-1?'':v('tint').value,tn=v('tint').dataset.n,s=O.sizes.filter(function(x){return x.v===v('size').value})[0],z=s.v.split('-'),c=v('crumb'),pi=q('[value=pinata]'),pe=q('[value=peek]');pi=pi&&pi.checked;pe=pe&&pe.checked;
    q('.art .pic').innerHTML=cake({finish:fi.v,tint:t,crumb:c.value,tiers:+z[1],size:+z[0],pinata:pi,peek:pe?O.peek.hex:'',cream:O.cream});
    var sum=fi.p+s.c+(t?O.tintCost:0)+(pi?O.pinata.c:0)+(pe?O.peek.c:0);
    h.querySelectorAll('.bill').forEach(function(b){b.querySelector('b').textContent='$'+sum;b.querySelector('[data-n]').textContent=fi.n+(t?', '+tn.toLowerCase():'');b.querySelector('[data-w]').textContent=c.dataset.n+' cake, '+s.n+', feeds up to '+s.serves+(pe?', color between the layers':'')+(pi?', candy inside':'');b.querySelector('a').href=fi.url})}
  h.addEventListener('change',go);go()})();
(function(){var d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay();document.querySelectorAll('.lane li[data-d="'+d+'"]').forEach(function(l){l.classList.add('now')})})();
(function(){if(!matchMedia('(max-width:759px)').matches)return;var N=1,P={},G=[].slice.call(document.querySelectorAll('.mn__g')),I=document.querySelector('.mn__find input');G.forEach(function(g){var h=g.querySelector('h3');if(!h)return;var pt=g.closest('.mn__part'),k=pt?pt.id:'a';P[k]=(P[k]||0)+1;var first=P[k]<=N,b=document.createElement('button');b.type='button';b.className='q2f';b.textContent=h.textContent;h.textContent='';h.appendChild(b);function set(o){b.setAttribute('aria-expanded',o);g.classList.toggle('q2-shut',!o)}set(first);b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});g.q2=set;g.q1=first});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(t&&t.q2)t.q2(true)},true);if(I)I.addEventListener('input',function(){var q=I.value.trim();G.forEach(function(g){if(g.q2)g.q2(q?true:g.q1)})})})();