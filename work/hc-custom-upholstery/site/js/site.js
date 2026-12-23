window.HOURS = [null,[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["09:00","16:30"]]];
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
var SPEC=(function SPEC_CODE() {
  var f1 = function (n) { return Math.round(n * 10) / 10; }, S = 11;
  /** o: {len, arm, n, back, fab, cut (0..100: how much is still a drawing)} */
  function draw(o) {
    var W = 1320, L = o.len * S, x0 = (W - L) / 2, x1 = x0 + L, FL = 560, yy = function (h) { return FL - h * S; }, id = 0, defs = '', F = '', D = '', aw = { track: 6, rolled: 9, slope: 7 }[o.arm] * S, ah = { track: 25, rolled: 25, slope: 22 }[o.arm];
    var ix0 = x0 + aw, ix1 = x1 - aw, iw = ix1 - ix0;
    function P(d, r, a) { var i = 'sp' + (id++); a = a || {}; defs += '<clipPath id="' + i + '"><path d="' + d + '"/></clipPath>';
      F += '<g clip-path="url(#' + i + ')"><path d="' + d + '" fill="url(#fab-' + o.fab + '-' + (a.o || 0) + ')" data-o="' + (a.o || 0) + '"/>' + (a.under || '') + '<path d="' + d + '" fill="none" stroke="#000" stroke-opacity="' + (a.sh || 0.5) + '" stroke-width="' + r * 1.7 + '" filter="url(#spb)" transform="translate(' + -r * 0.4 + ' ' + -r * 0.55 + ')"/><path d="' + d + '" fill="none" stroke="#fff" stroke-opacity="' + (a.hi || 0.5) + '" stroke-width="' + r * 1.3 + '" filter="url(#spb)" transform="translate(' + r * 0.6 + ' ' + r * 0.9 + ')" style="mix-blend-mode:soft-light"/></g>' + (a.over || '') + '<path d="' + d + '" fill="none" stroke="#000" stroke-opacity=".42" stroke-width="2.4"/>';
      D += '<path d="' + d + '"/>'; }
    function box(x, y, w, h, r, crown) { crown = crown || 0; return 'M' + f1(x + r) + ' ' + f1(y) + 'Q' + f1(x + w / 2) + ' ' + f1(y - crown) + ' ' + f1(x + w - r) + ' ' + f1(y) + 'Q' + f1(x + w) + ' ' + f1(y) + ' ' + f1(x + w) + ' ' + f1(y + r) + 'V' + f1(y + h - r) + 'Q' + f1(x + w) + ' ' + f1(y + h) + ' ' + f1(x + w - r) + ' ' + f1(y + h) + 'H' + f1(x + r) + 'Q' + f1(x) + ' ' + f1(y + h) + ' ' + f1(x) + ' ' + f1(y + h - r) + 'V' + f1(y + r) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x + r) + ' ' + f1(y) + 'Z'; }
    // timber you only see in the drawing
    var T = '', post = function (x, y, w, h) { T += '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '"/>' + (Math.min(w, h) > 12 ? '<path d="M' + f1(x) + ' ' + f1(y) + 'l' + f1(Math.min(w, h)) + ' ' + f1(Math.min(w, h)) + 'm0 ' + f1(-Math.min(w, h)) + 'l' + f1(-Math.min(w, h)) + ' ' + f1(Math.min(w, h)) + '"/>' : ''); };
    var i, c, g, leg = function (x) { var d = 'M' + f1(x) + ' ' + yy(5) + 'h' + 3 * S + 'l-8 ' + 5 * S + 'h-16z'; F += '<path d="' + d + '" fill="#4b2b18"/><path d="' + d + '" fill="url(#spw)"/>'; D += '<path d="' + d + '"/>'; };
    leg(x0 + 14); leg(x1 - 14 - 3 * S); if (o.len > 84) leg(W / 2 - 1.5 * S);
    // back
    P(box(ix0 - 24, yy(33), iw + 48, 24 * S, 26, 4), 26, { sh: 0.55 });
    if (o.back === 'loose') { c = iw / o.n; for (i = 0; i < o.n; i++) P(box(ix0 + i * c + 2, yy(35.5), c - 4, 20 * S, 34, 14), 32); }
    else { var bt = '', un = '', m = Math.max(3, Math.round(iw / 96)), st = iw / m, r, j; for (r = 0; r < 2; r++) for (j = 0; j < m - (r ? 1 : 0); j++) { var bx = ix0 + st * (j + 0.5 + (r ? 0.5 : 0)), by = yy(29 - r * 6.5); [-1, 1].forEach(function (q) { var e = r === 0 ? 'l' + f1(q * st / 2) + ' ' + f1(6.5 * S) : 'l0 0'; un += '<path d="M' + f1(bx) + ' ' + f1(by) + e + '"/>'; }); un += '<path d="M' + f1(bx) + ' ' + f1(by) + (r ? 'v90' : 'v-70') + '"/>'; bt += '<circle cx="' + f1(bx) + '" cy="' + f1(by) + '" r="15" fill="#000" opacity=".34"/><circle cx="' + f1(bx) + '" cy="' + f1(by) + '" r="8" fill="url(#fab-' + o.fab + '-4)" data-o="4"/><circle cx="' + f1(bx) + '" cy="' + f1(by) + '" r="8" fill="url(#spr)"/>'; D += '<circle cx="' + f1(bx) + '" cy="' + f1(by) + '" r="6"/>'; }
      P(box(ix0 - 6, yy(34), iw + 12, 19 * S, 24, 6), 30, { under: '<g fill="none" stroke="#000" stroke-opacity=".5" stroke-width="13" filter="url(#spb)">' + un + '</g>', over: bt }); }
    // seat
    P(box(ix0 - 4, yy(13), iw + 8, 8 * S, 6), 16, { sh: 0.6, hi: 0.2 });
    c = iw / o.n; for (i = 0; i < o.n; i++) P(box(ix0 + i * c + 1, yy(19), c - 2, 6.4 * S, 20, 9), 22, { hi: 0.7 });
    // arms
    [0, 1].forEach(function (r) { var m = function (d) { return d; }, X = function (v) { return f1(r ? x1 - v : x0 + v); }, d, A = aw, t = yy(ah), b = yy(5), s = '';
      if (o.arm === 'track') d = 'M' + X(8) + ' ' + t + 'L' + X(A - 6) + ' ' + t + 'Q' + X(A) + ' ' + t + ' ' + X(A) + ' ' + (t + 8) + 'L' + X(A) + ' ' + b + 'L' + X(0) + ' ' + b + 'L' + X(0) + ' ' + (t + 8) + 'Q' + X(0) + ' ' + t + ' ' + X(8) + ' ' + t + 'Z';
      if (o.arm === 'rolled') { d = 'M' + X(14) + ' ' + b + 'L' + X(14) + ' ' + (t + 92) + 'C' + X(-14) + ' ' + (t + 74) + ' ' + X(-16) + ' ' + (t + 10) + ' ' + X(28) + ' ' + (t - 2) + 'C' + X(78) + ' ' + (t - 14) + ' ' + X(A + 8) + ' ' + (t + 20) + ' ' + X(A) + ' ' + (t + 64) + 'C' + X(A - 6) + ' ' + (t + 90) + ' ' + X(A - 6) + ' ' + (t + 110) + ' ' + X(A - 4) + ' ' + b + 'Z'; s = 'M' + X(46) + ' ' + (t + 46) + 'C' + X(34) + ' ' + (t + 28) + ' ' + X(66) + ' ' + (t + 22) + ' ' + X(70) + ' ' + (t + 46) + 'C' + X(74) + ' ' + (t + 74) + ' ' + X(28) + ' ' + (t + 78) + ' ' + X(22) + ' ' + (t + 44); }
      if (o.arm === 'slope') { d = 'M' + X(16) + ' ' + b + 'C' + X(10) + ' ' + (t + 110) + ' ' + X(-14) + ' ' + (t + 60) + ' ' + X(-10) + ' ' + (t + 26) + 'C' + X(-6) + ' ' + (t - 6) + ' ' + X(46) + ' ' + (t - 10) + ' ' + X(58) + ' ' + (t + 22) + 'C' + X(66) + ' ' + (t + 50) + ' ' + X(A) + ' ' + (t + 90) + ' ' + X(A) + ' ' + b + 'Z'; }
      P(d, 20, { over: s ? '<path d="' + s + '" fill="none" stroke="#000" stroke-opacity=".34" stroke-width="6" stroke-linecap="round" filter="url(#spc)"/>' : '' }); if (s) D += '<path d="' + s + '"/>'; });
    // frame of the piece, drawing side only
    post(x0 + 18, yy(11), L - 36, 4.4 * S); post(x0 + aw / 2 - 14, yy(ah - 2.4), 28, (ah - 13.4) * S); post(x1 - aw / 2 - 14, yy(ah - 2.4), 28, (ah - 13.4) * S); post(ix0 + 4, yy(31.5), iw - 8, 26);
    var ns = Math.round(iw / 44), sp = ''; for (i = 0; i < ns; i++) { var sx = ix0 + iw * (i + 0.5) / ns; sp += '<path d="M' + f1(sx - 15) + ' ' + yy(17.4) + 'l30 9l-26 9l22 9l-26 9l30 9"/>'; }
    var cut = o.cut * W / 100, dim = function (x, y, w, t) { return '<path d="M' + f1(x) + ' ' + y + 'h' + f1(w) + 'M' + f1(x) + ' ' + (y - 13) + 'v26M' + f1(x + w) + ' ' + (y - 13) + 'v26M' + f1(x - 7) + ' ' + (y + 7) + 'l14 -14M' + f1(x + w - 7) + ' ' + (y + 7) + 'l14 -14"/>' + '<text x="' + f1(x + w / 2) + '" y="' + (y - 12) + '" text-anchor="middle">' + t + '</text>'; };
    var hd = function (x, a, b, t) { return '<path d="M' + x + ' ' + a + 'V' + b + 'M' + (x - 13) + ' ' + a + 'h26M' + (x - 13) + ' ' + b + 'h26M' + (x - 7) + ' ' + (a + 7) + 'l14 -14M' + (x - 7) + ' ' + (b + 7) + 'l14 -14"/><text transform="translate(' + (x - 12) + ' ' + (a + b) / 2 + ') rotate(-90)" text-anchor="middle">' + t + '</text>'; };
    var Hh = o.back === 'loose' ? 36 : 34, sw = Math.round((iw / S) / o.n);
    return '<svg class="piece piece--spec" viewBox="0 34 1320 640" aria-hidden="true"><defs><filter id="spb" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="11"/></filter><filter id="spc" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4"/></filter><linearGradient id="spw"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient><radialGradient id="spr" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient><radialGradient id="spf"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><clipPath id="spl"><rect x="-60" y="0" width="' + f1(cut + 60) + '" height="800" data-l/></clipPath><clipPath id="spx"><rect x="' + f1(cut) + '" y="0" width="1500" height="800" data-x/></clipPath>' + defs + '</defs>' +
      '<g clip-path="url(#spx)"><ellipse cx="660" cy="566" rx="' + f1(L / 2 + 40) + '" ry="22" fill="url(#spf)"/>' + F + '</g>' +
      '<g clip-path="url(#spl)" class="dr"><g class="dr__w">' + T + '</g><g class="dr__s">' + sp + '</g><g class="dr__l">' + D + '</g></g>' +
      '<g class="dr__d"><path d="M40 562H1280"/>' + dim(x0, 628, L, o.len + '&quot; overall') + dim(ix1 - c, 92, c, sw + '&quot; cushion') + hd(Math.max(46, f1(x0 - 34)), yy(Hh), FL, Hh + '&quot;') + '</g>' +
      '<g data-cutline transform="translate(' + f1(cut) + ' 0)"><path d="M0 60V578" class="dr__c"/></g></svg>';
  }
  return { draw: draw };
})();
(function(){var s=document.querySelector('[data-uf=spec]');if(!s)return;var o={len:88,arm:s.querySelector('[data-arm]').dataset.arm,n:2,back:'loose',fab:s.querySelector('[data-fab]').dataset.fab,cut:46};
function lab(q){var b=s.querySelector(q+'[aria-pressed=true]');return b?(b.getAttribute('aria-label')||b.textContent):'';}
function draw(){s.querySelector('[data-draw]').innerHTML=SPEC.draw(o);s.querySelector('.sp__knob').style.left=o.cut+'%';UF.text(s,'[data-len]',o.len+' inches');var p=o.len+' inch sofa, '+lab('[data-arm]').toLowerCase();UF.text(s,'[data-t=piece]',p);UF.say('The piece',p+' arms, '+o.n+(o.n>1?' cushions':' cushion')+', '+lab('[data-back]').toLowerCase()+' back, '+lab('[data-fab]').toLowerCase());}
s.querySelector('[data-cut]').addEventListener('input',function(){o.cut=+this.value;draw();});s.querySelector('[data-length]').addEventListener('input',function(){o.len=+this.value;draw();});
UF.group(s,'[data-arm]',function(b){o.arm=b.dataset.arm;draw();});UF.group(s,'[data-n]',function(b){o.n=+b.dataset.n;draw();});UF.group(s,'[data-back]',function(b){o.back=b.dataset.back;draw();});UF.group(s,'[data-fab]',function(b){o.fab=b.dataset.fab;UF.text(s,'[data-fabric-name]',b.getAttribute('aria-label'));draw();});draw();})();