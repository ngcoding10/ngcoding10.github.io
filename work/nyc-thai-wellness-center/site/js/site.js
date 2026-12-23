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

(function(){var L=[{"m":60,"p":"$140","n":"for an hour"},{"m":75,"p":"$175","n":"for an hour and a quarter"},{"m":90,"p":"$210","n":"for an hour and a half"},{"m":120,"p":"$280","n":"for two hours"}],C=document.querySelectorAll('.cn'),cv=document.querySelector('.wl'),N=8,tgt=[],cur=[],ps=[],g,st=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!C.length)return;
function lit(m){C.forEach(function(c,i){var o=+c.dataset.r<m/15;c.classList.toggle('on',o);tgt[i]=o?1:0});for(var i=C.length;i<8;i++)tgt[i]=0}
lit(L[0].m);cur=tgt.slice();
document.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){var l=L[+b.dataset.c];document.querySelectorAll('[data-c]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});document.querySelector('[data-cp]').textContent=l.p;document.querySelector('[data-cl]').textContent=l.n;lit(l.m);if(st)cur=tgt.slice();})});
g=cv.getContext('webgl',{antialias:false});if(!g)return;
var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',fs='precision highp float;uniform vec2 r;uniform float t,k;uniform vec3 w;uniform vec3 c[8];float hgt(vec2 p){float a=p.y*8.+1.15*sin(p.x*1.7+p.y*1.1)+.55*sin(p.x*3.3-p.y*2.3+1.3)+.25*sin(p.x*.8+4.);float s=abs(sin(a));return pow(s,.72)*.13;}void main(){vec2 u=gl_FragCoord.xy/k;float e=.004;float h=hgt(u);vec3 n=normalize(vec3(h-hgt(u+vec2(e,0.)),h-hgt(u+vec2(0.,e)),e*.9));vec3 q=vec3(u,h);vec3 L=vec3(0.);for(int i=0;i<8;i++){vec3 d=vec3(c[i].xy,.30)-q;float l=length(d);float f=c[i].z*(1.+.05*sin(t*(3.+float(i)*.37)+float(i)*2.1));L+=vec3(1.,.72,.40)*f*max(dot(n,d/l),0.)/(1.+l*l*7.5);}float g=.94+.06*sin(u.x*170.+sin(u.y*36.)*3.+u.y*20.);float ao=.45+.55*smoothstep(0.,.085,h);vec3 col=w*g*ao*(L*1.05+vec3(.05,.035,.04));col=col/(1.+col*.45);gl_FragColor=vec4(pow(col,vec3(.82)),1.);}';
function sh(y,s){var o=g.createShader(y);g.shaderSource(o,s);g.compileShader(o);return o}var P=g.createProgram();g.attachShader(P,sh(35633,vs));g.attachShader(P,sh(35632,fs));g.linkProgram(P);if(!g.getProgramParameter(P,35714)){cv.style.display='none';return}g.useProgram(P);g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,5126,false,0,0);
var U=function(n){return g.getUniformLocation(P,n)},uk=U('k'),ut=U('t'),uc=U('c'),D=1,S=600,seen=true;g.uniform3f(U('w'),0.86,0.46,0.2);
function size(){D=Math.min(1.5,devicePixelRatio||1);cv.width=cv.clientWidth*D;cv.height=cv.clientHeight*D;g.viewport(0,0,cv.width,cv.height);S=Math.max(330,Math.min(620,cv.clientWidth*.62));var b=cv.getBoundingClientRect();ps=[];C.forEach(function(c){var f=c.querySelector('.gl').getBoundingClientRect();ps.push([(f.left+f.width/2-b.left)/S,(b.bottom-f.top-f.height/2)/S])});while(ps.length<8)ps.push([0,0])}
var last=4000;function paint(ms){last=ms;var a=[];for(var i=0;i<8;i++)a.push(ps[i][0],ps[i][1],cur[i]);g.uniform3fv(uc,a);g.uniform1f(uk,S*D);g.uniform1f(ut,st?1:ms*.001);g.drawArrays(4,0,3)}
size();paint(4000);if(document.fonts)document.fonts.ready.then(function(){size();paint(last)});addEventListener('resize',function(){size();paint(last)});if(st){document.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){paint(4000)})});return}
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(cv);var q=0;(function loop(ms){if(seen&&ms-q>40){q=ms;for(var i=0;i<8;i++)cur[i]+=(tgt[i]-cur[i])*.12;paint(ms||0)}requestAnimationFrame(loop)})(0);})();