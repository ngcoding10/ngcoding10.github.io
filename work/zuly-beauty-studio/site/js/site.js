window.HOURS = [[["10:00","18:00"]],[["10:00","21:00"]],[["10:00","21:00"]],[["10:00","21:00"]],[["10:00","21:00"]],[["10:00","21:00"]],[["10:00","21:00"]]];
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
function Q1MESH(W, H) {
  W |= 0; H |= 0; var im = new ImageData(W, H), D = im.data, Z = new Float32Array(W * H).fill(-1e9), M = {};
  M.sheet = function (nu, nv, at, paint) {
    var P = [], N = [], i, j, k, w = nv + 1;
    for (i = 0; i <= nu; i++) for (j = 0; j <= nv; j++) P.push(at(i / nu, j / nv));
    for (i = 0; i <= nu; i++) for (j = 0; j <= nv; j++) {
      var a = P[Math.min(i + 1, nu) * w + j], b = P[Math.max(i - 1, 0) * w + j], c = P[i * w + Math.min(j + 1, nv)], d = P[i * w + Math.max(j - 1, 0)];
      var ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
      var x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; N.push([x / l, y / l, z / l]);
    }
    function tri(p, q, r, a, b, c) { // a b c: [u, v, n]
      var x0 = Math.max(0, Math.floor(Math.min(p[0], q[0], r[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(p[0], q[0], r[0]))), y0 = Math.max(0, Math.floor(Math.min(p[1], q[1], r[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(p[1], q[1], r[1])));
      var den = (q[1] - r[1]) * (p[0] - r[0]) + (r[0] - q[0]) * (p[1] - r[1]); if (Math.abs(den) < 1e-6) return; den = 1 / den;
      var A = (q[1] - r[1]) * den, B = (r[0] - q[0]) * den, C = (r[1] - p[1]) * den, E = (p[0] - r[0]) * den, e = -1e-4;
      for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
        var l0 = A * (x - r[0]) + B * (y - r[1]), l1 = C * (x - r[0]) + E * (y - r[1]), l2 = 1 - l0 - l1; if (l0 < e || l1 < e || l2 < e) continue;
        var z = l0 * p[2] + l1 * q[2] + l2 * r[2], o = y * W + x; if (z <= Z[o]) continue;
        var n = a[2], m = b[2], t = c[2], nx = l0 * n[0] + l1 * m[0] + l2 * t[0], ny = l0 * n[1] + l1 * m[1] + l2 * t[1], nz = l0 * n[2] + l1 * m[2] + l2 * t[2], f = nz < 0 ? -1 : 1, g = 1 / (Math.hypot(nx, ny, nz) || 1) * f;
        var s = paint(l0 * a[0] + l1 * b[0] + l2 * c[0], l0 * a[1] + l1 * b[1] + l2 * c[1], [nx * g, ny * g, nz * g, f], [x, y, z]); if (!s) continue;
        Z[o] = z; o *= 4; D[o] = s[0]; D[o + 1] = s[1]; D[o + 2] = s[2]; D[o + 3] = s[3] == null ? 255 : s[3];
      }
    }
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) {
      k = i * w + j; var a = [i / nu, j / nv, N[k]], b = [(i + 1) / nu, j / nv, N[k + w]], c = [(i + 1) / nu, (j + 1) / nv, N[k + w + 1]], d = [i / nu, (j + 1) / nv, N[k + 1]];
      tri(P[k], P[k + w], P[k + w + 1], a, b, c); tri(P[k], P[k + w + 1], P[k + 1], a, c, d);
    }
  };
  M.shade = function (r, s, tint) { // darker where the surface sits behind its surroundings
    var B = new Float32Array(W * H), T = new Float32Array(W * H), C = new Float32Array(W * H), S = new Float32Array(W * H), x, y, o, t = tint || [0, 0, 0];
    for (y = 0; y < H; y++) { var q = 0, n = 0; for (x = -r; x < W; x++) { var a = x + r, b = x - r - 1; if (a < W && Z[y * W + a] > -1e8) { q += Z[y * W + a]; n++; } if (b >= 0 && Z[y * W + b] > -1e8) { q -= Z[y * W + b]; n--; } if (x >= 0) { T[y * W + x] = q; C[y * W + x] = n; } } }
    for (x = 0; x < W; x++) { var q2 = 0, n2 = 0; for (y = -r; y < H; y++) { var a2 = y + r, b2 = y - r - 1; if (a2 < H) { q2 += T[a2 * W + x]; n2 += C[a2 * W + x]; } if (b2 >= 0) { q2 -= T[b2 * W + x]; n2 -= C[b2 * W + x]; } if (y >= 0) { B[y * W + x] = n2 ? q2 / n2 : 0; } } }
    for (o = 0; o < W * H; o++) if (Z[o] > -1e8) { var k = Math.min(.72, Math.max(0, (B[o] - Z[o]) * s)); if (k > 0) { D[o * 4] = D[o * 4] * (1 - k) + t[0] * k; D[o * 4 + 1] = D[o * 4 + 1] * (1 - k) + t[1] * k; D[o * 4 + 2] = D[o * 4 + 2] * (1 - k) + t[2] * k; } }
  };
  M.z = Z; M.canvas = function () { var c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(im, 0, 0); return c; };
  return M;
}
function Q1NAIL(w, h, o) {
  var k = 1.6, W = Math.round(w * k), H = Math.round(h * k), M = Q1MESH(W, H), cx = W / 2, hw = W * .44, top = H * .02, bot = H * .985, L = bot - top, sd = o.seed || 0, C = o.c, nude = [244, 190, 176], wht = [255, 253, 250];
  function R(n) { n = Math.sin(n * 91.7 + sd * 17.3) * 43758.5453; return n - Math.floor(n); }
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  var asp = L / (hw * 2), end = { coffin: .50, almond: 0, stiletto: 0, square: .92 }[o.shape];
  function wide(u) { var bed = Math.min(1, .92 + .08 * ss(0, .16, u)), a = Math.max(0, (u - .16) / .84);
    if (o.shape === 'square') return bed * (1 - .05 * a);
    if (o.shape === 'coffin') return bed * (1 - (1 - end) * Math.pow(a, 1.25));
    var y = (1 - u) * asp * 2; // distance from the tip in half widths
    if (o.shape === 'stiletto') return bed * Math.min(1 - .1 * a, Math.pow(1 - Math.pow(a, 1.35), .92) * .98 + .02);
    return bed * (1 - .16 * a) * Math.min(1, Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, 1 - y / 2.6), 2))) * .985 + .015); }
  var spots = []; if (o.look === 'leopard') for (var i = 0; i < 46; i++) spots.push([R(i) * 2.2 - 1.1, (i + R(i + 90)) / 46 * asp * 2, .15 + R(i + 40) * .11, R(i + 7) * 6.28]);
  function look(u, t, n) { var y = u * asp * 2, g = 1, c = C, m = 0;
    if (o.look === 'french') { var smile = .56 + .13 * t * t * 1.2; c = mix(nude, C, ss(smile - .006, smile + .006, u)); }
    if (o.look === 'ombre') c = mix(nude, C, ss(.22, .86, u));
    if (o.look === 'chrome') m = 1;
    if (o.look === 'glitter') { var a = Math.floor(t * hw / 2.6), b = Math.floor(y * hw / 2.6), q = R(a * 7.1 + b * 13.7), f = R(a * 3.3 + b * 5.9); c = q > .985 ? [255, 255, 255] : mix(mix(C, [0, 0, 0], .25), mix(C, [255, 255, 255], .75), f * f); }
    if (o.look === 'swirl') { var s = Math.sin(y * 1.5 + Math.sin(t * 2.2 + y * .7) * 2.1), e = ss(.30, .36, Math.abs(s)); c = mix(C, nude, e); var s2 = Math.abs(Math.abs(s) - .33); if (s2 < .035) c = [214, 160, 62]; }
    if (o.look === 'leopard') { c = [232, 176, 120]; for (var i = 0; i < spots.length; i++) { var p = spots[i], dx = t - p[0], dy = (y - p[1]), d = Math.hypot(dx, dy * .86), an = Math.atan2(dy, dx) + p[3], r = p[2] * (1 + .16 * Math.sin(an * 3)); if (d < r) { c = d > r * .56 && Math.sin(an * 1.5 + p[3]) > -.62 ? [38, 20, 16] : [186, 112, 62]; break; } } }
    if (o.look === 'gems') c = C;
    return [c, m]; }
  M.sheet(90, 30, function (u, v) {
    var t = v * 2 - 1, q = wide(u), cuti = (1 - Math.sqrt(Math.max(0, 1 - t * t * .96))) * hw * .74 * (1 - u) * (1 - u), arch = Math.sin(Math.PI * Math.min(1, u * 1.25)) * .10;
    return [cx + t * q * hw, bot - u * L - cuti, (Math.sqrt(Math.max(0, 1 - t * t * .90)) * .74 * (.45 + .55 * q) + arch) * hw];
  }, function (u, v, n) {
    var t = v * 2 - 1, l = look(u, t, n), c = l[0], nx = n[0], ny = n[1];
    if (l[1]) { var e = nx * 1.15 + ny * .5 + Math.sin(u * 7 + nx * 2) * .07, b = .5 + .5 * Math.sin(e * 7.5 + .6), z = ss(.12, .95, b), hz = Math.exp(-Math.pow((nx + .44) / .1, 2)); c = mix(mix(C, [18, 12, 26], .78), mix(C, [255, 255, 255], .82), z); c = mix(c, [255, 255, 255], hz * .9); return [c[0], c[1], c[2]]; }
    var d = .60 + .36 * n[2] - .20 * nx - .06 * ny, soft = ss(.03, .12, u) * (1 - ss(.86, .95, u)), a = Math.max(ss(-.66, -.60, nx) * (1 - ss(-.44, -.37, nx)) * soft * .82, ss(.60, .68, nx) * (1 - ss(.74, .82, nx)) * soft * .30), edge = ss(.982, .992, u) * (o.shape === 'coffin' || o.shape === 'square' ? .5 : 0), rim = ss(.72, 1, Math.abs(nx)) * .18;
    a = Math.min(.95, a + edge); c = [c[0] * d, c[1] * d, c[2] * d]; c = mix(c, [255, 120, 180], rim); c = [c[0] + (255 - c[0]) * a, c[1] + (255 - c[1]) * a, c[2] + (255 - c[2]) * a]; return c;
  });
  var out = document.createElement('canvas'); out.width = Math.round(w); out.height = Math.round(h); var x = out.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(M.canvas(), 0, 0, out.width, out.height);
  if (o.look === 'gems') { var s = w / 100, G = [[0, -.0, 13], [-20, 6, 8], [20, 6, 8], [-11, -20, 8], [12, -20, 8], [0, -36, 7], [-30, 20, 5], [30, 20, 5], [-19, -36, 4.500], [20, -37, 4.500], [0, -53, 5], [0, -67, 3.500], [0, -78, 2.500], [-10, 21, 5], [11, 21, 5]]; G.forEach(function (g) { var X = w / 2 + g[0] * s, Y = h - h * .015 - 62 * s + g[1] * s, r = g[2] * s; x.save(); x.translate(X, Y); x.fillStyle = 'rgba(20,0,20,.4)'; x.beginPath(); x.arc(r * .12, r * .22, r * 1.1, 0, 7); x.fill();
    for (var i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r, i * .785, i * .785 + .8); x.closePath(); x.fillStyle = ['#ffffff', '#cfe4ff', '#8fa9d9', '#f3d9ff', '#ffffff', '#a9b8dd', '#e6f2ff', '#7d8cc4'][(i + (g[0] & 3)) % 8]; x.fill(); } x.beginPath(); for (i = 0; i < 8; i++) x.lineTo(Math.cos(i * .785 + .39) * r * .55, Math.sin(i * .785 + .39) * r * .55); x.closePath(); x.fillStyle = 'rgba(255,255,255,.86)'; x.fill(); x.restore(); }); }
  return out;
}

(function(){var h=document.querySelector('[data-q1zu]');if(!h)return;var Z=JSON.parse(h.dataset.q1zu),B=[].slice.call(h.querySelectorAll('[data-n]')),K=Z.looks.map(function(l){return l[0]}),HX=Z.colors.map(function(c){return[1,3,5].map(function(i){return parseInt(c[1].slice(i,i+2),16)})}),st={s:Z.shapes[0][0],l:3,k:'mix',c:null},each=Z.mix.map(function(m){return m.slice()}),F=[.70,.90,1,.93,.74,.74,.93,1,.90,.70],WD=[.80,.93,1,.95,1,1,.95,1,.93,.80],Q=[.50,.66,.82,1];
function draw(i,q){var b=B[i],r=b.getBoundingClientRect();if(!r.width)return;var c=b.firstElementChild,w=Math.min(r.width,r.height*.30)*WD[i],ht=r.height*.96*F[i]*Q[st.l],k=Math.min(devicePixelRatio||1,2),m=each[i],n=Q1NAIL(w*k,ht*k,{shape:st.s,look:m[0],c:HX[m[1]],seed:i+1});c.width=n.width;c.height=n.height;c.style.width=w+'px';c.style.left=(r.width-w)/2+'px';c.getContext('2d').drawImage(n,0,0)}
var tk=0;function all(){var me=++tk,i=0;(function step(){if(me!==tk||i>=B.length)return;draw(i++);draw2();function draw2(){if(i%3)step();else requestAnimationFrame(step)}})();say()}
function name(L,k){for(var i=0;i<L.length;i++)if(L[i][0]===k)return L[i][1]}
function say(){var one=each.every(function(m){return m[0]===each[0][0]&&m[1]===each[0][1]}),t='Shape: '+name(Z.shapes,st.s)+'\nLength: '+Z.lens[st.l]+'\n'+(one?'Design: '+name(Z.looks,each[0][0])+', '+Z.colors[each[0][1]][0]:'Design, nail by nail:\n'+each.slice(0,B[5].offsetWidth?10:5).map(function(m,i){return(i+1)+'. '+name(Z.looks,m[0])+', '+Z.colors[m[1]][0]}).join('\n'))+'\nDay I want to come: \nMy name and phone: ';h.querySelector('[data-m]').href='mailto:zulybeautystudio@aol.com?subject='+encodeURIComponent('A full acrylic set')+'&body='+encodeURIComponent(t)}
function on(a,v){h.querySelectorAll('['+a+']').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute(a)===String(v))})}
h.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!h.contains(b))return;var D=b.dataset;if(D.s){st.s=D.s;on('data-s',D.s)}else if(D.l){st.l=+D.l;on('data-l',D.l)}
else if(D.k){st.k=D.k;on('data-k',D.k);each=Z.mix.map(function(m){return D.k==='mix'?m.slice():[D.k,st.c==null?Z.start[D.k]:st.c]});if(D.k==='mix'){st.c=null;on('data-c','x')}else on('data-c',each[0][1])}
else if(D.c){st.c=+D.c;on('data-c',D.c);if(st.k==='mix'){st.k='plain';on('data-k','plain')}each=each.map(function(m){return[st.k==='mix'?m[0]:st.k,st.c]})}
else if(D.n){var i=+D.n;each[i][0]=K[(K.indexOf(each[i][0])+1)%K.length];if(st.k==='mix')each[i][1]=Z.start[each[i][0]];st.k='mix';on('data-k','mix');draw(i);say();return}all()});
all();var w=innerWidth,t;addEventListener('resize',function(){if(innerWidth===w)return;w=innerWidth;clearTimeout(t);t=setTimeout(all,200)})})();
(function(){var h=document.querySelector('[data-tk]');if(!h)return;var I=[].slice.call(h.querySelectorAll('input')),o=h.querySelector('output');function go(){var s=0,p=0;I.forEach(function(i){if(i.checked){s+=+i.value;if(i.hasAttribute('data-plus'))p=1}});o.textContent='$'+s+(p?'+':'')}I.forEach(function(i){i.addEventListener('change',function(){if(i.checked&&i.dataset.g)I.forEach(function(j){if(j!==i&&j.dataset.g===i.dataset.g)j.checked=false});go()})});go()})();
// hair, strand by strand
(function(){function draw(c){var x=c.getContext('2d'),W=c.width,H=c.height,k=c.dataset.hair,C=c.dataset.c.split(',').map(function(h){return[1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})}),s=+c.dataset.n*99+7;function R(){s=(s*16807)%2147483647;return s/2147483647}
var lace=k==='lace'||k==='front',clip=k==='clips',top=lace?64:46,pat=k==='curly'?'curly':(k==='straight'||clip)?'straight':'wavy',g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff3f8');x.fillStyle=g;x.fillRect(0,0,W,H);
var wide=k==='front'?118:lace?66:clip?0:84,cx=W/2;
function lock(cx,hw,y0,len,n){var am=pat==='wavy'?10:pat==='curly'?9:1.6,fr=pat==='wavy'?2.3:pat==='curly'?6.2:.6,LK=pat==='curly'?9:pat==='wavy'?6:1;for(var i=0;i<n;i++){var z=i/n,t=R()*2-1,u=t*Math.pow(Math.abs(t),.12),base=z<.34,q0=(u+1)/2*LK,li=Math.floor(q0),lf=q0-li-.5,ph=base?u*1.5:li*(pat==='curly'?2.4:.75)+R()*.3,l=len*(1-Math.pow(Math.abs(u),2.4)*.16-R()*.07-(pat==='straight'?0:Math.abs(lf)*.1)),lift=Math.pow(R(),2.2);x.beginPath();for(var j=0;j<=34;j++){var v=j/34,sp=1+v*(pat==='curly'?.24:.10)-(v>.8?(v-.8)*(pat==='straight'?.55:.35):0),A=am*Math.min(1,v*4)*(base?.8:1),px=cx+u*hw*sp+Math.sin(v*fr*6.283+ph)*A+(R()-.5)*.5-(base||pat==='straight'?0:lf*v*hw/LK*.5),py=y0+v*l+(pat==='curly'?Math.cos(v*fr*6.283+ph)*A*.35:0);x[j?'lineTo':'moveTo'](px,py)}
var a=C[0],b=C[1],roll=pat==='straight'?0:.5-Math.abs(lf),m=base?.10:Math.min(1,z*.42+lift*.55+roll*.35),q=[a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m,a[2]+(b[2]-a[2])*m],sh=(1-Math.pow(Math.abs(u),3)*.34)*(base?.82:1);x.strokeStyle='rgba('+q.map(function(v){return Math.min(255,v*sh)|0})+','+(base?1:.62)+')';x.lineWidth=base?3.2:1.15;x.stroke()}
if(pat==='straight'){[.30,.62].forEach(function(p,i){var g=x.createLinearGradient(0,y0+len*(p-.09),0,y0+len*(p+.09));g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+(i?.12:.24)+')');g.addColorStop(1,'rgba(255,255,255,0)');x.save();x.globalCompositeOperation='source-atop';x.restore();x.fillStyle=g;x.beginPath();x.rect(cx-hw*.96,y0+len*(p-.09),hw*1.92,len*.18);x.fill()})}}
function mesh(x0,y0,w,h){x.save();x.beginPath();x.moveTo(x0,y0+h);x.quadraticCurveTo(x0+4,y0,x0+w*.2,y0);x.lineTo(x0+w*.8,y0);x.quadraticCurveTo(x0+w-4,y0,x0+w,y0+h);x.closePath();x.fillStyle='rgba(208,160,126,.42)';x.fill();x.clip();x.strokeStyle='rgba(120,78,52,.5)';x.lineWidth=.9;for(var i=-h;i<w;i+=7){x.beginPath();x.moveTo(x0+i,y0);x.lineTo(x0+i+h,y0+h);x.moveTo(x0+i+h,y0);x.lineTo(x0+i,y0+h);x.stroke()}x.restore()}
function weft(cx,hw,y){x.fillStyle='#1b0815';x.beginPath();x.roundRect(cx-hw-3,y-9,hw*2+6,15,4);x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.6;x.setLineDash([5,4]);x.beginPath();x.moveTo(cx-hw,y-2);x.lineTo(cx+hw,y-2);x.stroke();x.setLineDash([])}
if(clip){[[74,34],[150,38],[226,34]].forEach(function(p){lock(p[0],p[1]*.82,top,H-top-34,520);x.fillStyle='#3a3138';x.beginPath();x.roundRect(p[0]-p[1]*.86,top-14,p[1]*1.72,19,6);x.fill();x.strokeStyle='#b7a9b3';x.lineWidth=2;x.beginPath();for(var i=-4;i<5;i++){x.moveTo(p[0]+i*6,top-9);x.lineTo(p[0]+i*6,top+1)}x.stroke()})}
else{if(lace)mesh(cx-wide-6,18,wide*2+12,54);lock(cx,wide*(lace?.96:1),top,H-top-(k==='curly'?46:30),lace&&k==='front'?1900:1400);if(!lace)weft(cx,wide,top)}}
var L=document.querySelectorAll('canvas[data-hair]');if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var io=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);draw(e.target)}})},{rootMargin:'500px'});L.forEach(function(c){io.observe(c)})}else L.forEach(draw)})();