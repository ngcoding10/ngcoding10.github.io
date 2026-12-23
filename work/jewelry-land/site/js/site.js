window.HOURS = [null,[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]]];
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

;(function () {
  var TAU = Math.PI * 2, RAD = Math.PI / 180, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // ---- facet planes: [nx, ny, nz, d], y is up through the table ----
  function cut(name) {
    var P = [], y0 = 0.022, fold = 0;
    function up(az, t, r, y) { var s = Math.sin(t * RAD), c = Math.cos(t * RAD); P.push([Math.cos(az * RAD) * s, c, Math.sin(az * RAD) * s, s * r + c * y]); }
    function dn(az, t, r, y) { var s = Math.sin(t * RAD), c = Math.cos(t * RAD); P.push([Math.cos(az * RAD) * s, -c, Math.sin(az * RAD) * s, s * r + c * y]); }
    function wall(az, r) { P.push([Math.cos(az * RAD), 0, Math.sin(az * RAD), r]); }
    function brilliant(M, sup, o) { // main facets at M, stars between them, halves either side
      o = o || {}; var hc = o.hc || 0.31, tc = o.tc || 34.5, tp = o.tp || 40.8, i, n = M.length;
      P.push([0, 1, 0, y0 + hc]);
      for (i = 0; i < n; i++) {
        var a = M[i], b = i + 1 < n ? M[i + 1] : (o.open ? null : M[0] + 360), g = b == null ? 0 : b - a;
        up(a, tc, sup(a), y0); dn(a, tp, sup(a), y0);
        if (b == null) continue;
        if (g < 62) { var m = a + g / 2, s = sup(m), rt = (s - hc / Math.tan(tc * RAD)) * 0.985 * Math.cos(g / 2 * RAD * 0.5); up(m, 21, rt, y0 + hc); }
        [a + g / 4, b - g / 4].forEach(function (z) { if (g > 62) return; up(z, tc + 6.5, sup(z), y0); dn(z, tp + 1.25, sup(z), y0); [-g / 8, 0, g / 8].forEach(function (e) { wall(z + e, sup(z + e)); }); });
        if (g > 62) { wall(a, sup(a)); wall(b, sup(b)); }
      }
    }
    function steps(list, crown, pav) { // [az, r] sides, tiers of [tilt, height]
      list.forEach(function (q) { var r = q[1], y = y0; crown.forEach(function (c) { up(q[0], c[0], r, y); r -= c[1] / Math.tan(c[0] * RAD); y += c[1]; }); r = q[1]; y = y0; pav.forEach(function (c) { dn(q[0], c[0], r, y); r -= c[1] / Math.tan(c[0] * RAD); y += c[1]; }); wall(q[0], q[1]); });
      var top = y0; crown.forEach(function (c) { top += c[1]; }); P.push([0, 1, 0, top]);
    }
    function rect(hx, hz, c) { var k = (hx + hz - c) / Math.SQRT2; return [[0, hx], [45, k], [90, hz], [135, k], [180, hx], [225, k], [270, hz], [315, k]]; }
    function stretch(sx, sz) { P = P.map(function (p) { var x = p[0] / sx, z = p[2] / sz, l = Math.hypot(x, p[1], z); return [x / l, p[1] / l, z / l, p[3] / l]; }); }
    function shift(dz) { P.forEach(function (p) { p[3] += p[2] * dz; }); }
    var eight = [0, 45, 90, 135, 180, 225, 270, 315];
    if (name === 'oval') { brilliant(eight.map(function (a) { return a + 0; }), function () { return 1; }); stretch(1.3, 0.92); }
    else if (name === 'marquise') { var R = 2.02, c = 1.26; brilliant([45, 63, 81, 99, 117, 135, 225, 243, 261, 279, 297, 315], function (a) { return R - c * Math.abs(Math.sin(a * RAD)); }, { tc: 36, tp: 41.5, hc: 0.27 }); }
    else if (name === 'pear') { var Rp = 1.95, w = 0.92; brilliant([-170, -130, -90, -50, -10, 16, 34, 52, 128, 146, 164].sort(function (a, b) { return a - b; }), function (a) { var z = ((a % 360) + 540) % 360 - 180; return z > 0 && z < 180 ? Rp - (Rp - w) * Math.abs(Math.cos(z * RAD)) : w; }, { hc: 0.29 }); shift(-0.28); }
    else if (name === 'heart') { var cx = 0.5, r = 0.57; brilliant([-42, -6, 28, 62, 96, 130], function (a) { return cx * Math.cos(a * RAD) + r; }, { open: 1, hc: 0.24, tc: 35, tp: 40 }); fold = 1; P.unshift([-1, 0, 0, 0]); shift(0.36); P.forEach(function (p) { p[2] = -p[2]; }); }
    else if (name === 'emerald') steps(rect(1.18, 0.84, 0.3), [[44, 0.1], [34, 0.09], [25, 0.07]], [[54, 0.24], [44, 0.24], [35, 0.6]]);
    else if (name === 'asscher') steps(rect(0.98, 0.98, 0.5), [[46, 0.12], [36, 0.1], [26, 0.08]], [[54, 0.26], [44, 0.26], [36, 0.6]]);
    else if (name === 'radiant') {
      steps(rect(1.1, 0.84, 0.28), [[42, 0.13], [31, 0.13]], [[52, 0.1]]);
      rect(1.1, 0.84, 0.28).forEach(function (q) { var corner = q[0] % 90; dn(q[0], corner ? 41 : 43.5, q[1] - 0.05, y0 + 0.1); });
      [[1.1, 0], [0.84, 90], [1.1, 180], [0.84, 270]].forEach(function (q) { [-24, 24].forEach(function (e) { dn(q[1] + e, 42.4, q[0] * Math.cos(e * RAD) + 0.17, y0 + 0.05); up(q[1] + e, 34, q[0] * Math.cos(e * RAD) + 0.2, y0); }); });
    } else if (name === 'princess') {
      var h = 0.93; P.push([0, 1, 0, y0 + 0.25]);
      [0, 90, 180, 270].forEach(function (a) {
        wall(a, h); up(a, 38, h, y0); up(a, 24, h - 0.13, y0 + 0.1); up(a + 45, 27, h * Math.SQRT2 * 0.985, y0);
        [[7, 49], [15, 45], [25, 42.5], [38, 41]].forEach(function (k) { [-1, 1].forEach(function (s) { var z = k[0] * s; dn(a + z, k[1], h * (Math.cos(z * RAD) + Math.abs(Math.sin(z * RAD))), y0); }); });
      });
    } else brilliant(eight, function () { return 1; });
    return { P: P, fold: fold };
  }
  function clip(poly, p) { var o = [], i, a, b, da, db, t; for (i = 0; i < poly.length; i++) { a = poly[i]; b = poly[(i + 1) % poly.length]; da = a[0] * p[0] + a[1] * p[1] + a[2] * p[2] - p[3]; db = b[0] * p[0] + b[1] * p[1] + b[2] * p[2] - p[3]; if (da <= 0) o.push(a); if ((da < 0 && db > 0) || (da > 0 && db < 0)) { t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } } return o; }
  function solid(c) { // planes -> triangles
    var V = [];
    c.P.forEach(function (p, i) {
      if (c.fold && !i) return; var n = p, u = Math.abs(n[1]) < 0.9 ? [n[2], 0, -n[0]] : [1, 0, 0], l = Math.hypot(u[0], u[1], u[2]); u = u.map(function (x) { return x / l; });
      var d = u[0] * n[0] + u[1] * n[1] + u[2] * n[2]; u = u.map(function (x, k) { return x - n[k] * d; });
      var v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], q = [[-9, -9], [9, -9], [9, 9], [-9, 9]].map(function (k) { return [0, 1, 2].map(function (j) { return n[j] * p[3] + u[j] * k[0] + v[j] * k[1]; }); });
      c.P.forEach(function (o, j) { if (j !== i && q.length) q = clip(q, o); });
      for (var k = 1; k + 1 < q.length; k++) [q[0], q[k], q[k + 1]].forEach(function (w) { V.push(w[0], w[1], w[2], n[0], n[1], n[2], 0, 0); });
      if (c.fold) for (k = 1; k + 1 < q.length; k++) [q[0], q[k + 1], q[k]].forEach(function (w) { V.push(-w[0], w[1], w[2], -n[0], n[1], n[2], 0, 0); });
    });
    return new Float32Array(V);
  }
  // ---- metal: a closed profile swept round the finger, and tubes for claws ----
  function grid(nu, nv, f, V, flip) { for (var i = 0; i < nu; i++) for (var j = 0; j < nv; j++) { var a = f(i / nu, j / nv), b = f((i + 1) / nu, j / nv), c = f((i + 1) / nu, (j + 1) / nv), d = f(i / nu, (j + 1) / nv); (flip ? [a, c, b, a, d, c] : [a, b, c, a, c, d]).forEach(function (q) { V.push.apply(V, q); }); } }
  function sweep(prof, V, taper, nu) { // prof(v) -> [radial, axial, nr, na]
    grid(nu || 220, prof.n, function (u, v) { var a = u * TAU - Math.PI / 2, p = prof(v), k = taper ? taper(a) : [1, 1], c = Math.cos(a), s = Math.sin(a), r = prof.r + p[0] * k[1]; return [c * r, s * r, p[1] * k[0], c * p[2], s * p[2], p[3], v < prof.inner ? u : -1, p[1] / prof.w * 0.5 + 0.5]; }, V);
  }
  function tube(pts, rad, V) { // smooth path with a round end
    var n = pts.length - 1, sides = 14;
    function at(t) { var x = t * n, i = Math.min(n - 1, x | 0), f = x - i, p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)]; return [0, 1, 2].map(function (k) { return 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * f + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f * f + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * f * f * f); }); }
    var nu = 34; grid(nu, sides, function (u, v) {
      var cap = 0.1, t = Math.min(1, u / (1 - cap)), e = u > 1 - cap ? (u - (1 - cap)) / cap : 0, p = at(Math.min(t, 1)), q = at(Math.max(0, t - 0.02)), o = at(Math.min(1, t + 0.02)), d = [o[0] - q[0], o[1] - q[1], o[2] - q[2]], l = Math.hypot(d[0], d[1], d[2]) || 1; d = d.map(function (x) { return x / l; });
      var s = Math.abs(d[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], x = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], m = Math.hypot(x[0], x[1], x[2]); x = x.map(function (z) { return z / m; }); var y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]];
      var a = v * TAU, ca = Math.cos(a), sa = Math.sin(a), rr = (typeof rad === 'function' ? rad(t) : rad), ce = Math.cos(e * Math.PI / 2), se = Math.sin(e * Math.PI / 2), N = [0, 1, 2].map(function (k) { return (x[k] * ca + y[k] * sa) * ce + d[k] * se; });
      return [p[0] + N[0] * rr, p[1] + N[1] * rr, p[2] + N[2] * rr, N[0], N[1], N[2], -1, 0];
    }, V);
  }
  function court(r, w, t, soft) { // comfort-fit band section: slightly bowed inside, domed outside
    var n = 44, f = function (v) { var a = v * TAU + Math.PI, x = Math.cos(a), y = Math.sin(a), e = 2 / (soft || 3.2), px = Math.sign(x) * Math.pow(Math.abs(x), e), py = Math.sign(y) * Math.pow(Math.abs(y), e), nx = Math.sign(x) * Math.pow(Math.abs(x), 2 - e) / t, ny = Math.sign(y) * Math.pow(Math.abs(y), 2 - e) / w, l = Math.hypot(nx, ny) || 1; return [px * t, py * w, nx / l, ny / l]; };
    f.n = n; f.r = r; f.w = w; f.inner = 2; return f;
  }
  var FLAT = {}; // cached meshes
  function ringMesh(stone) {
    var V = [], out = { round: [1, 1], oval: [1.3, 0.92], marquise: [0.98, 0.76], pear: [0.95, 0.95], heart: [1, 1], emerald: [1.18, 0.84], asscher: [0.98, 0.98], radiant: [1.1, 0.84], princess: [0.93, 0.93] }[stone] || [1, 1];
    var R = 1.32, sc = 0.8;
    sweep(court(R, 0.18, 0.115, 2.5), V, function (a) { var t = Math.max(0, Math.sin(a)); return [1 - 0.34 * Math.pow(t, 3), 1 + 0.1 * Math.pow(t, 6)]; });
    var top = R + 0.68, legs = stone === 'emerald' || stone === 'asscher' || stone === 'radiant' || stone === 'princess' ? 4 : stone === 'marquise' ? 4 : 6, i;
    var claw = [];
    if (stone === 'marquise') claw = [[1.3, 0.16], [-1.3, 0.16], [1.3, -0.16], [-1.3, -0.16]].map(function (q) { return [q[0], q[1] * 1.4]; });
    else if (stone === 'pear') claw = [[0, 1.3], [0.78, 0.35], [-0.78, 0.35], [0.7, -0.86], [-0.7, -0.86]];
    else if (stone === 'heart') claw = [[0, -1.02], [0.96, 0.02], [-0.96, 0.02], [0.72, 0.74], [-0.72, 0.74]];
    else if (stone === 'princess') claw = [[0.9, 0.9], [-0.9, 0.9], [0.9, -0.9], [-0.9, -0.9]];
    else if (stone === 'emerald' || stone === 'radiant') claw = [[1, 0.67], [-1, 0.67], [1, -0.67], [-1, -0.67]].map(function (q) { return [q[0] * out[0] / 1.14, q[1] * out[1] / 0.8]; });
    else if (stone === 'asscher') claw = [[0.73, 0.73], [-0.73, 0.73], [0.73, -0.73], [-0.73, -0.73]];
    else for (i = 0; i < legs; i++) { var a = (i + 0.5) / legs * TAU; claw.push([Math.cos(a) * out[0] * 0.99, Math.sin(a) * out[1] * 0.99]); }
    claw.forEach(function (q) { var x = q[0] * sc, z = q[1] * sc, l = Math.hypot(x, z), ux = x / l * 0.05, uz = z / l * 0.05; tube([[x * 0.1, R - 0.03, z * 0.1], [x * 0.42, R + 0.2, z * 0.42], [x * 0.84 + ux * 0.6, top - 0.2, z * 0.84 + uz * 0.6], [x + ux, top + 0.02, z + uz], [x * 0.93, top + 0.13, z * 0.93], [x * 0.84, top + 0.155, z * 0.84]], function (t) { return 0.052 - 0.006 * t; }, V); });
    var loop = [], N = 26; for (i = 0; i <= N; i++) { var b = i / N * TAU; loop.push([Math.cos(b) * out[0] * sc * 0.55, R + 0.26, Math.sin(b) * out[1] * sc * 0.55]); } tube(loop, 0.036, V);
    return { V: new Float32Array(V), top: top, sc: sc };
  }
  function bandMesh(w) { var V = [], p = court(1.6, w || 0.52, 0.1, 4.2); p.inner = 2; sweep(p, V, null, 300); return new Float32Array(V); }

  // ---- shaders ----
  var ENV = 'uniform vec2 uL;uniform float uB;\nfloat box(vec3 d,vec3 c,vec2 s,float f){vec3 z=normalize(c),x=normalize(cross(vec3(0.,1.,.01),z)),y=cross(z,x);float k=dot(d,z);if(k<=0.)return 0.;vec2 q=abs(vec2(dot(d,x),dot(d,y))/k)-s;return smoothstep(f,-f,max(q.x,q.y));}\nvec3 studio(vec3 d,float f){vec3 a=vec3(uL.x,uL.y,0.);float v=mix(uB*.45,uB,smoothstep(-.7,.9,d.y));v+=1.9*box(d,vec3(-.75,.72,.62)+a,vec2(.42,.5),f);v+=1.35*box(d,vec3(.95,.35,.5)+a,vec2(.16,.85),f);v+=1.1*box(d,vec3(.1,1.,-.35)+a*.6,vec2(.9,.22),f);v+=.7*box(d,vec3(-1.,-.25,.1)+a,vec2(.12,.8),f);v+=.55*box(d,vec3(.35,-.9,.6)-a*.5,vec2(.5,.16),f);return vec3(v);}\n';
  var VS = 'attribute vec3 p,n;attribute vec2 t;uniform mat4 uV;uniform mat3 uM;uniform vec3 uO;uniform float uS;varying vec3 vp,vn,vw;varying vec2 vt;void main(){vp=p;vn=n;vt=t;vec3 w=uM*(p*uS+uO);vw=w;gl_Position=uV*vec4(w,1.);}';
  var FM = 'precision highp float;varying vec3 vp,vn,vw;varying vec2 vt;uniform vec3 uC,uT,uE;uniform mat3 uM;uniform sampler2D uX;uniform float uK;' + ENV + 'void main(){vec3 n=normalize(uM*vn);vec3 v=normalize(vw-uE);float cut=0.;if(uK>.5&&vt.x>=0.){vec3 r=normalize(vec3(vp.xy,0.));float inn=step(.35,-dot(normalize(vn),r));vec2 q=vec2(fract(vt.x+.5),vt.y);float e=.00055;float c=texture2D(uX,q).a;float gx=texture2D(uX,q+vec2(e,0.)).a-texture2D(uX,q-vec2(e,0.)).a;float gy=texture2D(uX,q+vec2(0.,e*9.)).a-texture2D(uX,q-vec2(0.,e*9.)).a;vec3 tx=normalize(vec3(-vp.y,vp.x,0.));cut=c*inn;n=normalize(n+uM*(tx*gx*.8+vec3(0.,0.,1.)*gy*.8)*inn);}if(dot(n,v)>0.)n=n-v*dot(n,v)*1.02;vec3 r=reflect(v,n);float f=pow(1.-max(0.,-dot(n,v)),4.);vec3 e=studio(r,.16);float lum=e.x;vec3 tint=mix(uC*uC*vec3(.8,.62,.6),uC,smoothstep(.1,.8,lum));tint=mix(tint,vec3(1.,.98,.94),smoothstep(1.25,2.2,lum)*.75);vec3 c=tint*(.12+lum*.86);c=mix(c,vec3(lum),f*.5);c*=1.-cut*.62;c+=cut*uC*.05;gl_FragColor=vec4(pow(c/(1.+c*.32),vec3(.86)),1.);}';
  var FG = 'precision highp float;varying vec3 vp,vn,vw;uniform vec4 P[116];uniform int uN;uniform float uF,uS,uW;uniform vec3 uE,uA;uniform mat3 uM;uniform vec3 uO;' + ENV +
    'vec3 inv(vec3 d){return vec3(dot(uM[0],d),dot(uM[1],d),dot(uM[2],d));}\nvec3 sky(vec3 o){vec3 d=uM*o;float v=studio(d,.05).x*.95+uW*smoothstep(-.35,.25,sin(d.x*5.+uL.x*3.)*cos(d.y*4.-uL.y*3.)+.25);float g=smoothstep(.93,.985,d.z);v*=1.-.82*g;v+=2.4*pow(max(0.,sin(d.x*17.+uL.x*6.)*sin(d.y*15.-uL.y*6.)*sin(d.z*13.+1.)),7.);return vec3(v);}\nvoid main(){vec3 n=vn;vec3 eye=(inv(uE)-uO)/uS;vec3 d=normalize(vp-eye);vec3 o=vp;float sg=1.;if(uF>.5&&o.x<0.){o.x=-o.x;d.x=-d.x;n.x=-n.x;sg=-1.;}\nfloat ior=2.42;float c0=max(0.,-dot(n,d));float fr=.172+.828*pow(1.-c0,5.);vec3 r=reflect(d,n);vec3 col=fr*studio(uM*vec3(r.x*sg,r.y,r.z),.1)*.9;vec3 w=vec3(1.-fr);d=refract(d,n,1./ior);\nfor(int b=0;b<7;b++){float t=1e5;vec3 m=vec3(0.);float fo=0.;for(int i=0;i<116;i++){if(i>=uN)break;float k=dot(P[i].xyz,d);if(k>1e-4){float q=(P[i].w-dot(P[i].xyz,o))/k;if(q<t&&q>-1e-3){t=q;m=P[i].xyz;fo=(uF>.5&&i==0)?1.:0.;}}}o+=d*t;w*=exp(-uA*t);if(fo>.5){d=reflect(d,m);sg=-sg;continue;}vec3 g=refract(d,-m,ior);if(dot(g,g)<.5){d=reflect(d,m);w*=.985;continue;}float cc=dot(g,m);float f2=.172+.828*pow(1.-cc,5.);vec3 s1=refract(d,-m,ior-.035),s3=refract(d,-m,ior+.045);if(dot(s3,s3)<.5)s3=g;vec3 e=vec3(sky(vec3(s1.x*sg,s1.y,s1.z)).x,sky(vec3(g.x*sg,g.y,g.z)).x,sky(vec3(s3.x*sg,s3.y,s3.z)).x);col+=w*(1.-f2)*e;w*=f2;d=reflect(d,m);if(max(w.x,max(w.y,w.z))<.02)break;}\ncol+=w*.32;gl_FragColor=vec4(pow(col/(1.+col*.30),vec3(.9)),1.);}';
  var METAL = { yellow: [1.04, 0.75, 0.34], rose: [1.03, 0.68, 0.5], white: [0.9, 0.88, 0.83], platinum: [0.83, 0.85, 0.88], silver: [0.97, 0.97, 0.97] };
  var TINT = { diamond: [0.02, 0.012, 0], sapphire: [2.6, 1.5, 0.12], ruby: [0.1, 2.9, 1.9], emerald: [2.3, 0.18, 1.35], amethyst: [0.75, 1.9, 0.2], citrine: [0.06, 0.5, 2.3], aquamarine: [0.9, 0.12, 0.06], pink: [0.05, 0.75, 0.4] };

  window.GEM = function (cv, o) {
    var gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl) return null;
    function prog(v, f) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (s) { var h = gl.createShader(s[0]); gl.shaderSource(h, s[1]); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) window.GEMERR = gl.getShaderInfoLog(h); gl.attachShader(p, h); }); ['p', 'n', 't'].forEach(function (a, i) { gl.bindAttribLocation(p, i, a); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; var u = {}; return { p: p, u: function (k) { return k in u ? u[k] : (u[k] = gl.getUniformLocation(p, k)); } }; }
    var info = gl.getExtension('WEBGL_debug_renderer_info'), soft = info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || ''), last = ''; // no graphics chip: draw less, and only once
    var pm = prog(VS, FM), pg = o.scene === 'band' ? 1 : prog(VS, FG); if (!pm || !pg) return null;
    var S = { stone: 'round', tint: 'diamond', metal: 'yellow', yaw: 0.5, pitch: 0.5, roll: 0, zoom: 1, ox: 0, oy: 0, lx: 0, ly: 0, text: '', font: '600 120px Georgia', band: 0.52 }, cur = {}, G = {}, busy = 0, seen = false, k;
    for (k in o) S[k] = o[k]; ['yaw', 'pitch', 'lx', 'ly', 'roll'].forEach(function (q) { cur[q] = S[q]; });
    var met = METAL[S.metal].slice(), tin = TINT[S.tint].slice();
    function buf(V) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW); return { b: b, n: V.length / 8 }; }
    function use(m) { gl.bindBuffer(gl.ARRAY_BUFFER, m.b); [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], gl.FLOAT, false, 32, a[2]); }); gl.drawArrays(gl.TRIANGLES, 0, m.n); }
    function load() {
      if (S.scene === 'band') { if (!G.metal) G.metal = buf(bandMesh(S.band)); return; }
      var key = S.stone; if (!FLAT[key]) { var c = cut(key); FLAT[key] = { c: c, V: solid(c), pl: new Float32Array([].concat.apply([], c.P)) }; }
      if (S.scene === 'ring' && !FLAT[key].r) FLAT[key].r = ringMesh(key);
      if (G.key !== key) { if (G.stone) gl.deleteBuffer(G.stone.b); G.stone = buf(FLAT[key].V); if (S.scene === 'ring') { if (G.metal) gl.deleteBuffer(G.metal.b); G.metal = buf(FLAT[key].r.V); } G.key = key; }
    }
    var tex = null, rev = 0;
    function engrave() { rev++; // the words, wrapped round the inside of the band
      var c = document.createElement('canvas'); c.width = 4096; c.height = 420; var x = c.getContext('2d'); x.font = S.font; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = '#fff';
      var w = x.measureText(S.text).width, max = 1560, f = Math.min(1, max / w); x.translate(c.width * 0.5, 214); x.scale(f, f); x.fillText(S.text, 0, 0);
      if (!tex) tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    function draw() {
      var r = cv.getBoundingClientRect(), dpr = soft ? 1 : Math.min(S.dpr || 2, Math.max(1.5, window.devicePixelRatio || 1)), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr); if (!W || !H) return; var now = [W, H, S.stone, S.text, S.font, S.zoom, S.ox, S.oy, rev].concat(met, tin, [cur.yaw, cur.pitch, cur.roll, cur.lx, cur.ly].map(function (v) { return v.toFixed(4); })).join(); if (now === last) return; last = now; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      load(); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
      var cy = Math.cos(cur.yaw), sy = Math.sin(cur.yaw), cp = Math.cos(cur.pitch), sp = Math.sin(cur.pitch), cr = Math.cos(cur.roll), sr = Math.sin(cur.roll);
      var a = [cy, 0, -sy, 0, 1, 0, sy, 0, cy], b = [1, 0, 0, 0, cp, sp, 0, -sp, cp], z = [cr, sr, 0, -sr, cr, 0, 0, 0, 1];
      function mul(A, B) { var R = []; for (var c = 0; c < 3; c++) for (var q = 0; q < 3; q++) R.push(A[q] * B[c * 3] + A[3 + q] * B[c * 3 + 1] + A[6 + q] * B[c * 3 + 2]); return R; }
      var M = mul(z, mul(b, a)), D = S.dist || 9, F = 2.6 * S.zoom, asp = W / H, fit = Math.min(1, asp), n = 1, f = 40;
      var V = [F * fit / asp, 0, 0, 0, 0, F * fit, 0, 0, -S.ox, -S.oy, -(f + n) / (f - n), -1, S.ox * D, S.oy * D, 0, 0]; V[8] = -S.ox; V[9] = -S.oy; V[12] = 0; V[13] = 0; V[14] = -2 * f * n / (f - n) + D * (f + n) / (f - n); V[15] = D; V[12] = S.ox * D * 0 + 0; V[13] = 0; V[8] = -S.ox; V[12] = S.ox * D; V[13] = S.oy * D; V[9] = -S.oy;
      function common(p, off, sc) { gl.useProgram(p.p); gl.uniformMatrix4fv(p.u('uV'), false, V); gl.uniformMatrix3fv(p.u('uM'), false, M); gl.uniform3fv(p.u('uO'), off); gl.uniform1f(p.u('uS'), sc); gl.uniform3f(p.u('uE'), 0, 0, D); gl.uniform2f(p.u('uL'), cur.lx, cur.ly); gl.uniform1f(p.u('uB'), p === pm ? 0.8 : 0.5); }
      var lift = S.scene === 'ring' ? -(S.sink == null ? 0.42 : S.sink) : 0;
      if (G.metal) { common(pm, [0, lift, 0], 1); gl.uniform3fv(pm.u('uC'), met); gl.uniform1f(pm.u('uK'), S.scene === 'band' ? 1 : 0); if (S.scene === 'band') { if (!tex) engrave(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(pm.u('uX'), 0); } use(G.metal); }
      if (G.stone) { var L = FLAT[S.stone], sc = S.scene === 'ring' ? L.r.sc : ({ pear: 0.84, marquise: 0.8, oval: 0.9, heart: 0.9, emerald: 0.96 }[S.stone] || 1), y = S.scene === 'ring' ? L.r.top + lift : 0.1; common(pg, [0, y, 0], sc); gl.uniform4fv(pg.u('P'), L.pl); gl.uniform1i(pg.u('uN'), L.c.P.length); gl.uniform1f(pg.u('uF'), L.c.fold); gl.uniform1f(pg.u('uW'), S.white == null ? 0.7 : S.white); gl.uniform3fv(pg.u('uA'), tin.map(function (q) { return q * 0.5; })); use(G.stone); }
      cv.classList.add('is-on');
    }
    function tick() {
      busy = 0; var go = false, e = still ? 1 : 0.14; ['yaw', 'pitch', 'lx', 'ly', 'roll'].forEach(function (q) { var d = S[q] - cur[q]; if (Math.abs(d) > 0.0012) { cur[q] += d * e; if (e < 1) go = true; } else cur[q] = S[q]; });
      [[met, METAL[S.metal]], [tin, TINT[S.tint]]].forEach(function (z) { z[1].forEach(function (v, i) { var d = v - z[0][i]; if (Math.abs(d) > 0.004) { z[0][i] += d * e; if (e < 1) go = true; } else z[0][i] = v; }); });
      if (seen) draw(); if (go) kick();
    }
    function kick() { if (!busy) busy = requestAnimationFrame(tick); }
    var api = { S: S, draw: draw, kick: kick, set: function (n) { var turn = n.stone && n.stone !== S.stone; for (var q in n) S[q] = n[q]; if (turn && !still) cur.yaw = S.yaw - 0.7; if ('text' in n || 'font' in n) engrave(); kick(); } };
    // turn it with a finger or a mouse; the light follows the pointer
    var down = null; cv.addEventListener('pointerdown', function (e) { down = [e.clientX, e.clientY, S.yaw, S.pitch]; try { cv.setPointerCapture(e.pointerId); } catch (z) { } });
    cv.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); if (down) { S.yaw = down[2] + (e.clientX - down[0]) * 0.011; if (e.pointerType === 'mouse') S.pitch = Math.max(S.pmin == null ? -0.2 : S.pmin, Math.min(S.pmax == null ? 1.5 : S.pmax, down[3] + (e.clientY - down[1]) * 0.008)); if (S.ylim) S.yaw = Math.max(o.yaw - S.ylim, Math.min(o.yaw + S.ylim, S.yaw)); } S.lx = ((e.clientX - r.left) / r.width - 0.5) * 0.9; S.ly = -((e.clientY - r.top) / r.height - 0.5) * 0.7; kick(); });
    ['pointerup', 'pointercancel'].forEach(function (t) { cv.addEventListener(t, function () { down = null; }); });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); cv.classList.remove('is-on'); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { seen = l[0].isIntersecting; if (seen) kick(); }, { rootMargin: '80px' }).observe(cv); else seen = true;
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (seen) kick(); }).observe(cv);
    if (document.fonts && S.scene === 'band') document.fonts.load(S.font, S.text || 'A').then(function () { engrave(); kick(); });
    if (!still && o.sway !== 0) { cur.lx = -0.5; cur.yaw = S.yaw - 0.35; }
    seen = true; kick(); return api;
  };
})();

;(function(){var cv=document.querySelector('canvas.gem');if(!cv)return;var o=JSON.parse(cv.dataset.gem);if(innerWidth<900&&o.phone)for(var k in o.phone)o[k]=o.phone[k];var inp=document.getElementById('eng');if(inp){o.text=inp.value;o.font=document.querySelector('[data-set=font][aria-pressed=true]').dataset.v}
var g=window.GEM(cv,o);var said=document.querySelector('[data-said]'),ask=document.querySelector('[data-ask]'),notes=document.getElementById('cutnotes');notes=notes&&JSON.parse(notes.textContent);
function val(k){var b=document.querySelector('[data-set='+k+'][aria-pressed=true]');return b?b.dataset:null}
function say(){if(said){var cut={round:'Round',oval:'Oval',marquise:'Marquise',pear:'Pear-shaped',heart:'Heart-shaped',emerald:'Emerald-cut',radiant:'Radiant-cut',princess:'Princess-cut',asscher:'Asscher-cut'}[val('stone').v],t=cut+' '+val('tint').l.toLowerCase()+' in '+val('metal').l.toLowerCase();said.textContent=t+'.';ask.href=ask.href.split('?')[0]+'?subject='+encodeURIComponent('A ring: '+t.toLowerCase())+'&body='+encodeURIComponent('Hi, I am thinking about a ring like this: '+t.toLowerCase()+'. ')}if(notes){var n=notes[val('stone').v];document.querySelector('[data-cut]').textContent=n[0];document.querySelector('[data-cutline]').textContent=n[1]}}
document.querySelectorAll('[data-set]').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.set;document.querySelectorAll('[data-set='+k+']').forEach(function(x){x.setAttribute('aria-pressed',x===b)});say();if(!g)return;var n={};n[k]=b.dataset.v;if(k==='font'&&document.fonts)document.fonts.load(n.font,g.S.text).then(function(){g.set(n)});else g.set(n)})});
if(inp)inp.addEventListener('input',function(){if(g)g.set({text:inp.value})});say()})();
;document.querySelectorAll('[data-env]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var L=[];[].forEach.call(f.elements,function(x){if(x.name&&x.value)L.push(x.name+': '+x.value)});var n=[].filter.call(f.querySelectorAll('input[type=checkbox]'),function(x){return x.checked}).map(function(x){return x.value});if(n.length)L.splice(2,0,'Needs: '+n.join(', '));location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(L.join('\n'))})});