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

(function(){var s=document.querySelector('.rk');if(!s)return;var P={"front":["M648 246C672 248 696 249 716 252C738 254 760 257 782 261C806 265 830 270 850 276C890 286 932 304 950 330C958 346 957 362 948 376L900 380C896 322 862 298 824 298C786 298 754 324 748 380L640 376Z","M648 246C668 243 684 234 700 220C716 206 728 214 742 242C752 262 764 252 776 230C798 210 834 246 852 288C864 312 846 330 860 348C850 360 864 372 848 388L838 386C838 342 824 308 800 306C772 304 752 330 748 380L640 376Z"],"hood":["M654 250C700 253 738 256 782 263C806 267 830 272 850 279C878 287 906 298 926 310L900 304C860 290 790 274 654 262Z","M654 250C680 244 692 230 702 224C716 212 728 218 742 246C752 264 766 254 778 234C798 216 830 246 846 284L828 284C800 240 780 262 654 262Z"],"bump":["M866 350C900 348 936 344 956 338C962 354 958 372 946 384L868 386Z","M806 372C834 354 860 376 874 352C888 374 876 402 858 414L798 402Z"],"lamp":["M874 292C902 297 930 310 943 328L912 327C894 318 882 308 874 292Z","M818 300C838 294 854 312 850 330L832 334C820 326 814 314 818 300Z"],"rail":["M300 396L630 396C688 396 700 346 742 344L836 344L934 344L934 320L836 320L732 320C690 322 676 372 626 372L300 372Z","M300 396L630 396C688 396 704 358 744 358L792 324L852 366L862 342L788 296L738 332C694 326 676 372 626 372L300 372Z"],"line":["M654 300C720 304 800 306 880 318","M654 300C716 306 790 296 838 334"]},S=[[0,"As it came in","The hood is the part you see. The rail behind it is the part that matters."],[8,"Chains on, slowly","The tower pulls against the way the hit went in, a little at a time, and we measure after each pull."],[60,"Coming home","The wheel moves back under the car and the gaps start to line up."],[99,"Zero, at every point","Only now do the new panels go on, and then the paint."]],GO=["Pull it","Do it again"],r=document.querySelector('[data-rr]'),b=document.querySelector('[data-rg]'),q=function(k){return s.querySelector(k)},re=/-?[\d.]+/g,M=[].map.call(s.querySelectorAll('[data-m]'),function(e){var k=e.dataset.m;return{e:e,a:P[k][0].match(re).map(Number),b:P[k][1].match(re).map(Number),f:P[k][0]}}),pts=[[300,384,300,384],[630,384,630,384],[836,332,790,310],[934,332,857,354]],lab=[-1,-1,1,1],A;
function draw(){var v=+r.value,t=Math.max(0,Math.min(1,(v-8)/92)),i;t=t*t*(3-2*t)*.5+t*.5;M.forEach(function(m){var n=0;m.e.setAttribute('d',m.f.replace(re,function(){var z=m.b[n]+(m.a[n]-m.b[n])*t;n++;return z.toFixed(1)}))});q('[data-cr]').setAttribute('opacity',Math.max(0,1-t*1.15).toFixed(2));q('[data-cr]').setAttribute('transform','translate(0 '+(t*14)+')');q('[data-arch]').setAttribute('transform','translate('+(-26*(1-t))+' 4) translate(824 0) scale('+(.86+.14*t)+' 1) translate(-824 0)');q('[data-fw]').setAttribute('transform','translate('+(804+20*t)+' '+(388-4*t)+') rotate('+(-9*(1-t))+') scale('+(.9+.1*t)+' 1)');
var ex=934-77*(1-t),ey=332+22*(1-t),sag=Math.max(0,1-v/8)*46;s.querySelectorAll('[data-chain]').forEach(function(c){c.setAttribute('d','M'+(ex+14)+' '+ey+'Q'+((ex+1072)/2)+' '+((ey+332)/2+sag)+' 1066 332')});q('[data-clamp]').setAttribute('transform','translate('+ex+' '+ey+')');q('[data-ram]').setAttribute('transform','translate('+(-10+10*Math.min(1,v/100))+' 0)');
var mx=0;pts.forEach(function(p,i){var x=p[2]+(p[0]-p[2])*t,y=p[3]+(p[1]-p[3])*t,o=Math.round(Math.hypot(p[0]-x,p[1]-y)*1.02);mx=Math.max(mx,o);var g=q('[data-tg="'+i+'"]'),c=o?'#d7262d':'#18a058',ty=[132,132,170,122][i];g.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');g.querySelector('[data-tc]').setAttribute('stroke',c);var l=g.querySelector('[data-tl]');l.setAttribute('stroke',c);l.setAttribute('d','M0 0V'+(ty-y+8).toFixed(1));g.querySelector('[data-tb]').setAttribute('transform','translate(0 '+(ty-y).toFixed(1)+')');g.querySelector('[data-tt]').textContent=o+' mm'});
document.querySelector('[data-rn]').textContent=mx;document.querySelector('.rc__n').classList.toggle('ok',!mx);var z=S[0];for(i=0;i<S.length;i++)if(v>=S[i][0])z=S[i];document.querySelector('[data-rt]').textContent=z[1];document.querySelector('[data-rl]').textContent=z[2];b.textContent=v>99?GO[1]:GO[0]}
r.addEventListener('input',function(){cancelAnimationFrame(A);draw()});b.addEventListener('click',function(){cancelAnimationFrame(A);var a=+r.value,e=a>99?0:100;if(matchMedia('(prefers-reduced-motion:reduce)').matches||!e){r.value=e;return draw()}var t0;(function f(t){t0=t0||t||performance.now();var u=Math.min(1,((t||t0)-t0)/((100-a)*42));r.value=a+(100-a)*u;draw();if(u<1)A=requestAnimationFrame(f)})()});draw()})();