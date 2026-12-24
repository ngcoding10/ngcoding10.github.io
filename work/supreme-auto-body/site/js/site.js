window.HOURS = [null,[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],null];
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

(function(){var H=document.querySelector('[data-match]');if(!H)return;var C=[["Candy red","#94131f"],["Cobalt","#164a92"],["Bottle green","#0c4f3a"],["Plum","#5a1c60"],["Copper","#8a3d0c"]],T={"ask":"match. Slide until the taped spot is gone.","done":"Matched. Now find it."},n=0,tg,A,q=function(s){return document.querySelector(s)},S={h:q('[data-mx=h]'),c:q('[data-mx=c]'),l:q('[data-mx=l]')};
function lin(v){v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}function gam(v){v=Math.max(0,Math.min(1,v));return Math.round(255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055))}
function toLab(h){var r=lin(parseInt(h.substr(1,2),16)),g=lin(parseInt(h.substr(3,2),16)),b=lin(parseInt(h.substr(5,2),16)),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]}
function rgb(L,a,b){var l=Math.pow(L+.3963377774*a+.2158037573*b,3),m=Math.pow(L-.1055613458*a-.0638541728*b,3),s=Math.pow(L-.0894841775*a-1.291485548*b,3);return'rgb('+gam(4.0767416621*l-3.3077115913*m+.2309699292*s)+','+gam(-1.2684380046*l+2.6097574011*m-.3413193965*s)+','+gam(-.0041960863*l-.7034186147*m+1.707614701*s)+')'}
var off={h:0,c:0,l:0};function mix(h,c,l){h-=off.h;c-=off.c;l-=off.l;var K=Math.hypot(tg[1],tg[2])*(1+c*.0075),a=Math.atan2(tg[2],tg[1])+h*.0125,L=tg[0]+l*.0024;return[L,K*Math.cos(a),K*Math.sin(a)]}
function css(v){return rgb(v[0],v[1],v[2])}
function up(){var v=mix(+S.h.value,+S.c.value,+S.l.value),e=Math.hypot(v[0]-tg[0],v[1]-tg[1],v[2]-tg[2]),p=Math.max(0,Math.round(100-e*330)),ok=e<.0105;if(ok)p=100;else p=Math.min(p,98);H.style.setProperty('--mix',ok?C[n][1]:css(v));H.classList.toggle('is-ok',ok);q('[data-mp]').textContent=p+'%';q('[data-ml]').textContent=ok?T.done:T.ask;
['h','c','l'].forEach(function(k){var s=[],i;for(i=-100;i<=100;i+=25)s.push(css(mix(k==='h'?i:+S.h.value,k==='c'?i:+S.c.value,k==='l'?i:+S.l.value)));S[k].style.setProperty('--tk','linear-gradient(90deg,'+s.join(',')+')')})}
function load(i,st){n=i;tg=toLab(C[i][1]);H.style.setProperty('--car',C[i][1]);off={h:[34,-38,40,-30,36][i%5],c:[-20,24,-28,18,-16][i%5],l:[-36,-30,-34,-40,-28][i%5]};S.h.value=st[0];S.c.value=st[1];S.l.value=st[2];up()}
var starts=[[-28,-42,22],[30,-30,30],[-34,22,26],[34,-34,20],[-26,30,28]];
[S.h,S.c,S.l].forEach(function(r){r.addEventListener('input',function(){cancelAnimationFrame(A);up()})});
q('[data-ma]').addEventListener('click',function(){cancelAnimationFrame(A);if(matchMedia('(prefers-reduced-motion:reduce)').matches){for(var k in S)S[k].value=off[k];return up()}var a={h:+S.h.value,c:+S.c.value,l:+S.l.value},t0;(function f(t){t0=t0||t||performance.now();var u=((t||t0)-t0)/650,z=0;['h','c','l'].forEach(function(k,i){var p=Math.max(0,Math.min(1,u-i*.8));p=p*p*(3-2*p);S[k].value=a[k]+(off[k]-a[k])*p});up();if(u<2.700)A=requestAnimationFrame(f);else{for(var k in S)S[k].value=off[k];up()}})()});
q('[data-mn]').addEventListener('click',function(){cancelAnimationFrame(A);var i=(n+1)%C.length;load(i,starts[i%5])});load(0,starts[0])})();