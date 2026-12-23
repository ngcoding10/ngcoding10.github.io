window.HOURS = [null,[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["10:00","17:00"]]];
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
  var NAMES = ['mermaid', 'shiny', 'leopard', 'sequin', 'velvet', 'fishnet', 'wetlook'], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision highp float;uniform vec2 uR;uniform vec4 uG[3];uniform int uF;uniform sampler2D uX;uniform float uInk,uMix;uniform vec2 uL;',
    'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.1));}',
    'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}',
    'float fb(vec2 p){return ns(p)*.55+ns(p*2.03+3.1)*.28+ns(p*4.1+9.2)*.17;}',
    // where on the resting cloth does this point come from
    'vec2 rest(vec2 q){vec2 m=q;for(int i=0;i<3;i++){vec2 b=uG[i].xy,d=uG[i].zw;float l=length(d);if(l<.0005)continue;float s=.17+l*.55;vec2 v=q-b;m-=d*exp(-dot(v,v)/(2.*s*s));}return m;}',
    // height: soft drape, and creases that run out from the fingers
    'float hgt(vec2 q){vec2 m=rest(q);float h=.045*sin(m.x*3.1+m.y*4.6+1.6*fb(m*1.3))+.03*sin(m.x*8.-m.y*3.+3.*fb(m*1.9+4.));for(int i=0;i<3;i++){vec2 b=uG[i].xy,d=uG[i].zw;float l=length(d);if(l<.0005)continue;vec2 v=q-b;float r=length(v)+1e-4;float a=atan(v.y,v.x);float s=.2+l*.8;h+=l*.075*sin(a*13.+3.*fb(m*3.))*smoothstep(.02,.16,r)*exp(-r*r/(2.*s*s));h+=l*.42*exp(-r*r/.012)-l*.12*exp(-r*r/(s*s));}return h;}',
    'vec3 spec(float t){return .5+.5*cos(6.2832*(t+vec3(0.,.33,.67)));}',
    'void vor(vec2 p,out float a,out float b,out vec2 id){vec2 n=floor(p),f=fract(p);a=9.;b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j));vec2 o=.15+.7*h2(n+g);float d=length(g+o-f);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}}',
    'vec4 cloth(int k,vec2 m,vec3 n,float st){vec3 L=normalize(vec3(-.45+uL.x,.6+uL.y,.75));vec3 H=normalize(L+vec3(0.,0.,1.));float df=max(0.,dot(n,L)),sp=max(0.,dot(n,H)),fz=pow(1.-max(0.,n.z),2.);',
    'if(k==0){vec2 g=m*15.;float d=1.;vec2 id=vec2(0.),c=vec2(0.);for(int i=0;i<5;i++){float row=floor(g.y/.44)+3.-float(i);float of=mod(row,2.)*.5;c=vec2(floor(g.x-of)+.5+of,row*.44);d=length(g-c);id=c;if(d<.6)break;}float r=h1(id+3.);vec2 l=(g-c)/.6;vec3 nn=normalize(n+vec3(l*.22+(h2(id)-.5)*.12,0.));vec3 q=spec(.58+.55*nn.x+.7*nn.y+.10*r+m.y*.45+m.x*.22);float s2=max(0.,dot(nn,H));vec3 c3=mix(vec3(.0,.30,.46),q,.62)*(.36+.72*max(0.,dot(nn,L)));c3*=.45+.55*smoothstep(.6,.47,d);c3*=.72+.28*smoothstep(.1,-.6,l.y);c3+=.85*pow(s2,34.)+.25*pow(s2,6.)*vec3(.6,1.,.95);return vec4(c3,1.);}',
    'if(k==1){float w=.5+.5*sin(m.x*900.)*sin(m.y*900.);vec3 b=vec3(.93,.03,.36);b=mix(b,vec3(1.,.42,.6),st*.7);return vec4(b*(.28+.78*df)+.62*pow(sp,22.)*vec3(1.,.85,.9)+.26*pow(sp,5.)*vec3(1.,.4,.6)+.05*w*sp,1.);}',
    'if(k==2){float a,b;vec2 id;vec2 q=m*vec2(12.,13.5)+.35*vec2(fb(m*7.),fb(m*7.+5.));vor(q,a,b,id);float r=.33+.1*h1(id);float t=a+.13*(ns(q*5.)-.5);float gap=smoothstep(.2,.36,ns(q*2.6+id*1.7));float ring=smoothstep(r+.05,r,t)*smoothstep(r-.19,r-.14,t)*gap;float dot_=smoothstep(.5,.46,ns(q*3.6+20.))*0.;vec3 tan_=mix(vec3(.86,.60,.30),vec3(.95,.76,.47),fb(m*3.));vec3 c3=mix(tan_,vec3(.62,.35,.13),smoothstep(r,r-.1,t)*.75);c3=mix(c3,vec3(.07,.035,.02),max(ring,dot_));c3=mix(c3,vec3(1.,.9,.72),st*.22);return vec4(c3*(.42+.72*df)+.2*pow(sp,16.),1.);}',
    'if(k==3){vec2 g=m*24.;float row=floor(g.y*1.16);g.x+=mod(row,2.)*.5;vec2 id=vec2(floor(g.x),row);vec2 c=vec2(fract(g.x)-.5,fract(g.y*1.16)-.5);float d=length(c);vec2 r=h2(id)-.5;vec3 nn=normalize(n+vec3(r*.62,0.));float s2=max(0.,dot(nn,H));float ed=smoothstep(.53,.47,d);vec3 b=mix(vec3(.36,.0,.62),vec3(.10,.12,.72),smoothstep(-.5,.5,r.x+n.x));vec3 c3=b*(.25+.6*max(0.,dot(nn,L)))+1.5*pow(s2,26.)*vec3(1.,.86,1.)+.4*pow(s2,6.)*vec3(.7,.3,1.);c3*=.72+.28*smoothstep(.0,.5,.5-c.y);c3*=1.-.7*smoothstep(.07,.045,length(c-vec2(0.,.33)));return vec4(mix(vec3(.05,.0,.11),c3,ed),1.);}',
    'if(k==4){float f=fb(m*4.2+2.*fb(m*3.1));float g=fb(m*9.+4.*f);vec2 dir=vec2(cos(f*9.),sin(f*9.));float sh=pow(abs(dot(normalize(n.xy+.0001+dir*.7),normalize(vec2(-.5,.8)+uL))),2.);vec3 c3=mix(vec3(.10,.0,.03),vec3(.52,.02,.10),.25+.75*g);c3+=vec3(.95,.28,.34)*sh*.5*(.5+g)+fz*vec3(1.,.35,.4)*1.3;return vec4(c3*(.55+.55*df),1.);}',
    'if(k==5){vec2 g=m*vec2(15.,9.);vec2 a=vec2(g.x+g.y,g.x-g.y);vec2 c=abs(fract(a)-.5);float e=min(c.x,c.y);float w=.085-.05*st;float th=smoothstep(w+.03,w,e);float kn=smoothstep(.2,.13,length(c));float o=max(th,kn);vec3 skin=vec3(.96,.25,.10)*(.70+.36*df)+.12*pow(sp,9.);float shd=smoothstep(w+.16,w,min(abs(fract(a.x+.10)-.5),abs(fract(a.y+.02)-.5)))*.32;return vec4(mix(skin*(1.-shd),vec3(.05,.045,.06)+.3*pow(sp,12.),o),1.);}',
    'float f=fb(m*2.6);vec3 nn=normalize(n+vec3(cos(f*11.)*.32,sin(f*13.+m.x*4.)*.32,0.));float s2=max(0.,dot(nn,H));float str=smoothstep(.55,.95,sin(nn.x*7.+nn.y*9.+.6)*.5+.5);vec3 e=vec3(.035,.035,.05)+vec3(.30,.33,.42)*str*.55+vec3(.9,.95,1.)*(pow(s2,30.)*.95)+vec3(.35,.38,.5)*pow(s2,6.)*.35;return vec4(e,1.);}',
    'uniform int uF2;void main(){float S=min(uR.x,uR.y*1.15);vec2 q=(gl_FragCoord.xy-.5*uR)/S;vec2 m=rest(q);float e=.004;float h=hgt(q),hx=hgt(q+vec2(e,0.)),hy=hgt(q+vec2(0.,e));vec3 n=normalize(vec3(-(hx-h)/e*1.5,-(hy-h)/e*1.5,1.));vec2 mx=rest(q+vec2(e,0.)),my=rest(q+vec2(0.,e));float ar=abs((mx.x-m.x)*(my.y-m.y)-(mx.y-m.y)*(my.x-m.x))/(e*e);float st=clamp(1.-ar,0.,1.);vec4 c=cloth(uF,m,n,st);if(uMix<1.){float r=smoothstep(uMix*1.7-.12,uMix*1.7,length(q-vec2(0.,.0)));c=mix(c,cloth(uF2,m,n,st),r);}',
    'vec2 t=(m*S+.5*uR)/uR;float a=texture2D(uX,vec2(t.x,1.-t.y)).a;vec2 sh=vec2(-.004,.006);float a2=texture2D(uX,vec2(t.x,1.-t.y)-sh).a;vec3 L=normalize(vec3(-.45,.6,.75));float df=max(0.,dot(n,L));c.rgb*=1.-.45*a2*(1.-a);vec3 ink=mix(vec3(.05,.04,.06),vec3(1.),uInk)*(.72+.34*df)+.18*pow(max(0.,dot(n,normalize(L+vec3(0.,0.,1.)))),14.);c.rgb=mix(c.rgb,ink,a);gl_FragColor=vec4(c.rgb,1.);}'
  ].join('\n');
  window.STRETCH = function (cv, o) {
    var gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true }); if (!gl) return null;
    var p = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (s) { var h = gl.createShader(s[0]); gl.shaderSource(h, s[1]); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) window.GEMERR = gl.getShaderInfoLog(h); gl.attachShader(p, h); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; gl.useProgram(p);
    var u = {}; ['uR', 'uG', 'uF', 'uF2', 'uX', 'uInk', 'uMix', 'uL'].forEach(function (k) { u[k] = gl.getUniformLocation(p, k); });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var loc = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var tex = gl.createTexture(), grabs = [0, 1, 2].map(function () { return { x: 0, y: 0, dx: 0, dy: 0, vx: 0, vy: 0, id: null }; }), F = NAMES.indexOf(o.fabric || 'mermaid'), F2 = F, mix = 1, ink = 1, busy = 0, seen = true, lx = 0, ly = 0, tw = 0, th = 0;
    function inkOf(i) { return 1; } ink = inkOf(F);
    function size() { var r = cv.getBoundingClientRect(), d = Math.min(1.6, window.devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d); if (cv.width !== w || cv.height !== h || !tw) { cv.width = w; cv.height = h; print(); } }
    function print() {
      var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = tw = cv.width; c.height = th = cv.height; if (!tw || !th) return; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.textAlign = 'center';
      var L = o.lines, probe = o.font.replace('100px', '100px'); x.font = probe; var wide = Math.max.apply(0, L.map(function (l) { return x.measureText(l).width; })), s = Math.min(tw * 0.9 / wide * 100, th * 0.8 / (L.length * (o.lead || 0.9)));
      x.font = o.font.replace('100px', s.toFixed(1) + 'px'); var lh = s * (o.lead || 0.9), top = th / 2 - lh * L.length / 2 + lh * 0.82; L.forEach(function (l, i) { x.fillText(l, tw / 2, top + i * lh); });
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);[[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); });
    }
    function draw() { size(); if (!cv.width) return; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(u.uR, cv.width, cv.height); var a = []; grabs.forEach(function (g) { a.push(g.x + g.dx, g.y + g.dy, g.dx, g.dy); }); gl.uniform4fv(u.uG, a); gl.uniform1i(u.uF, F); gl.uniform1i(u.uF2, F2); gl.uniform1i(u.uX, 0); gl.uniform1f(u.uInk, ink); gl.uniform1f(u.uMix, mix); gl.uniform2f(u.uL, lx, ly); gl.drawArrays(gl.TRIANGLES, 0, 3); cv.classList.add('is-on'); }
    function tick() { busy = 0; var go = false; grabs.forEach(function (g) { if (g.id != null) return; if (still) { g.dx = g.dy = 0; return; } g.vx = (g.vx - g.dx * 0.16) * 0.84; g.vy = (g.vy - g.dy * 0.16) * 0.84; g.dx += g.vx; g.dy += g.vy; if (Math.abs(g.dx) + Math.abs(g.dy) + Math.abs(g.vx) + Math.abs(g.vy) > 0.0008) go = true; else g.dx = g.dy = g.vx = g.vy = 0; });
      if (mix < 1) { mix = still ? 1 : Math.min(1, mix + 0.045); if (mix > 0.45) ink += (inkOf(F) - ink) * 0.3; if (mix >= 1) ink = inkOf(F); go = go || mix < 1; } if (seen) draw(); if (go) kick(); }
    function kick() { if (!busy) busy = requestAnimationFrame(tick); }
    function at(e) { var r = cv.getBoundingClientRect(), S = Math.min(r.width, r.height * 1.15); return [(e.clientX - r.left - r.width / 2) / S, -(e.clientY - r.top - r.height / 2) / S]; }
    cv.addEventListener('pointerdown', function (e) { var g = grabs.filter(function (q) { return q.id == null; })[0]; if (!g) return; var p = at(e); g.x = p[0]; g.y = p[1]; g.dx = g.dy = g.vx = g.vy = 0; g.id = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (z) { } cv.classList.add('is-held'); kick(); });
    cv.addEventListener('pointermove', function (e) { var g = grabs.filter(function (q) { return q.id === e.pointerId; })[0], p = at(e); if (e.pointerType === 'mouse') { lx = p[0] * 0.5; ly = p[1] * 0.4; } if (g) { var dx = p[0] - g.x, dy = p[1] - g.y, l = Math.hypot(dx, dy), k = l > 0.0001 ? Math.min(1, 0.42 * (1 - Math.exp(-l / 0.42)) / l) : 0; g.dx = dx * k; g.dy = dy * k; } kick(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { cv.addEventListener(t, function (e) { grabs.forEach(function (g) { if (g.id === e.pointerId) g.id = null; }); cv.classList.remove('is-held'); kick(); }); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { seen = l[0].isIntersecting; if (seen) kick(); }).observe(cv);
    if ('ResizeObserver' in window) new ResizeObserver(kick).observe(cv);
    if (document.fonts) document.fonts.load(o.font, 'A').then(function () { print(); kick(); });
    kick();
    var api = { set: function (f) { var n = NAMES.indexOf(f); if (n < 0 || n === F) return; F2 = F; F = n; mix = 0; kick(); }, tug: function (x, y, dx, dy) { var g = grabs[2]; g.x = x; g.y = y; g.dx = dx; g.dy = dy; g.vx = g.vy = 0; kick(); }, draw: draw };
    if (!still) setTimeout(function () { var g = grabs[2], i = 0; g.x = 0.12; g.y = -0.02; g.id = 'demo'; (function pull() { i++; var t = Math.min(1, i / 26); g.dx = 0.26 * t * (2 - t); g.dy = -0.16 * t * (2 - t); kick(); if (i < 34) requestAnimationFrame(pull); else { g.id = null; kick(); } })(); }, 900);
    return api;
  };
})();

;(function(){var cv=document.querySelector('[data-stretch]');if(!cv||!window.STRETCH)return;var c=STRETCH(cv,JSON.parse(cv.dataset.stretch)),n=document.querySelector('[data-now]'),a=document.querySelector('[data-nowlink]'),bs=document.querySelectorAll('[data-cloth]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(o){o.setAttribute('aria-pressed',o===b)});n.textContent=b.dataset.l;a.href=b.dataset.h;if(c)c.set(b.dataset.cloth)})})})();
;(function(){var u=document.querySelector('.sw');if(!u)return;var fs=document.querySelectorAll('[data-f]'),bs=[].slice.call(u.querySelectorAll('button')),box=document.querySelector('.swc'),cnt=box.querySelector('[data-count]'),lst=box.querySelector('[data-list]'),send=box.querySelector('[data-send]'),e0=[cnt.textContent,lst.textContent],free=+u.dataset.free,max=+u.dataset.max;
fs.forEach(function(f){f.addEventListener('click',function(){fs.forEach(function(o){o.setAttribute('aria-pressed',o===f)});u.querySelectorAll('li').forEach(function(l){l.classList.toggle('off',f.dataset.f!=='all'&&l.dataset.g.split(' ').indexOf(f.dataset.f)<0)})})});
bs.forEach(function(b){b.addEventListener('click',function(){var onn=b.getAttribute('aria-pressed')==='true',k=bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length;if(!onn&&k>=max)return;b.setAttribute('aria-pressed',!onn);var L=bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.dataset.n});box.dataset.n=L.length;if(!L.length){cnt.textContent=e0[0];lst.textContent=e0[1];return}cnt.textContent=L.length+(L.length>1?' samples, ':' sample, ')+(L.length<=free?'free':'$'+(L.length-free)+' for the ones after '+free);lst.textContent=L.join(', ');send.href='mailto:'+u.dataset.mail+'?subject='+encodeURIComponent('Sample request')+'&body='+encodeURIComponent('Hi, please send me samples of:\n'+L.map(function(x){return'- '+x+' (color or style number: )'}).join('\n')+'\n\nName:\nPhone:\nMailing address:\n')})})})();