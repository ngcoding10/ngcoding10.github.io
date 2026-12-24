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

(function(){var w=document.querySelector('[data-gyre]');if(!w)return;function figure(k) { /* also runs in the page */
  var P = [], n = k === 'spiral' ? 900 : 1100, cx = 300, cy = 372, i, t, r, a, b;
  for (i = 0; i <= n; i++) { t = i / n * 2 * Math.PI;
    if (k === 'ring') { a = 145; b = 92; P.push([cx + a * Math.cos(t) + b * Math.cos(21 * t), cy + a * Math.sin(t) + b * Math.sin(21 * t)]); }
    else if (k === 'eight') { r = 1 - .0 * t; a = t * 13; b = t; var x = 218 * Math.sin(a), y = 118 * Math.sin(2 * a); P.push([cx + x * Math.cos(b / 2) - y * Math.sin(b / 2), cy + x * Math.sin(b / 2) + y * Math.cos(b / 2)]); }
    else if (k === 'petals') { a = 122; b = 122; P.push([cx + a * Math.cos(5 * t) + b * Math.cos(-12 * t), cy + a * Math.sin(5 * t) + b * Math.sin(-12 * t)]); }
    else { r = 18 + 214 * Math.sin(t / 2); P.push([cx + r * Math.cos(t * 11), cy + r * Math.sin(t * 11)]); } }
  return P; }
var K=["ring","spiral","eight","petals"],s=w.querySelector('svg'),L=s.querySelector('[data-line]'),C=s.querySelector('[data-cab]'),H=s.querySelector('[data-hd]'),R=s.querySelector('[data-ro]'),G=s.querySelector('[data-wt]'),U=s.querySelector('[data-wire]'),b=w.querySelector('[data-grab]'),P=figure(K[0]),i=0,raf=0,own=null,seen=true,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function str(p){return'M'+p.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('L')}
function hold(x,y){var dx=x-560,dy=y-92,q=Math.sqrt(dx*dx+dy*dy)||1,a=Math.atan2(dx,-dy)*180/Math.PI+180;if(a>180)a-=360;C.setAttribute('d','M'+(560-dy/q*0-14).toFixed(1)+' 100L'+(x-dx/q*50).toFixed(1)+' '+(y-dy/q*50).toFixed(1));H.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');R.setAttribute('transform','rotate('+a.toFixed(1)+')');var up=Math.max(-10,Math.min(330,(q-110)*.52));G.setAttribute('transform','translate(0 '+(60-up).toFixed(1)+')');U.setAttribute('d','M822 100V'+(545-up).toFixed(1));b.style.left=(x/900*s.clientWidth+s.offsetLeftX)+'px';b.style.top=(y/760*s.clientHeight)+'px'}
function measure(){var a=s.getBoundingClientRect(),c=w.getBoundingClientRect();s.offsetLeftX=a.left-c.left}
function full(){measure();var p=P[P.length-1];L.setAttribute('d',str(P));hold(p[0],p[1])}
function run(){cancelAnimationFrame(raf);if(still){full();return}i=2;(function f(){if(seen){i+=2.200;var n=Math.min(P.length,i|0);L.setAttribute('d',str(P.slice(0,n)));hold(P[n-1][0],P[n-1][1]);if(n>=P.length)return}raf=requestAnimationFrame(f)})()}
document.querySelectorAll('input[name=fig]').forEach(function(r,j){r.addEventListener('change',function(){P=figure(K[j]);run()})});
b.addEventListener('pointerdown',function(e){cancelAnimationFrame(raf);own=[];b.setPointerCapture(e.pointerId);document.querySelectorAll('input[name=fig]').forEach(function(r){r.checked=false})});
b.addEventListener('pointermove',function(e){if(!own)return;var a=s.getBoundingClientRect(),x=Math.max(20,Math.min(690,(e.clientX-a.left)/a.width*900)),y=Math.max(130,Math.min(735,(e.clientY-a.top)/a.height*760));own.push([x,y]);if(own.length>1500)own.shift();L.setAttribute('d',str(own));hold(x,y)});['pointerup','pointercancel'].forEach(function(t){b.addEventListener(t,function(){if(own&&own.length>1)P=own;own=null})});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(w);
measure();full();addEventListener('resize',function(){measure();var t=H.getAttribute('transform').match(/[-\d.]+/g);hold(+t[0],+t[1])});addEventListener('load',function(){measure();full();if(!still)setTimeout(run,700)})})();
document.querySelectorAll('[data-rates]').forEach(function(w){var d=JSON.parse(w.dataset.rates);function n(k){return[].findIndex.call(w.querySelectorAll('input[name='+k+']'),function(x){return x.checked})}function c(v){return'$'+v.toFixed(v%1?2:0)}w.addEventListener('change',function(){var a=n('rw'),b=n('rh'),l=n('rl'),m=[.5,1,1.5][l],r=d.r[a][b];w.querySelector('[data-rp]').textContent=c(r[0]*m)+(r[1]>r[0]?' to '+c(r[1]*m):'');w.querySelector('[data-rs]').textContent=d.w[a]+', '+d.h[b].toLowerCase()+', '+[30,60,90][l]+' minutes'})});