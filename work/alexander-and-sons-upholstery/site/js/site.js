window.HOURS = [null,[["07:00","18:00"]],[["07:00","18:00"]],[["07:00","18:00"]],[["07:00","18:00"]],[["07:00","18:00"]],null];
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

(function(){var h=document.querySelector('.hero--mo');if(!h)return;var L=[{"w":330,"h":400,"t":"#a3125a","a":false,"s":false},{"w":250,"h":320,"t":"#2d3616","a":false,"s":false},{"w":170,"h":80,"t":"#24506b","a":false,"s":true},{"w":220,"h":220,"t":"#2b1a10","a":true,"s":false}],T={"off":"{n} inches off center","on":"Centered. Now it can be cut.","any":"No middle to find. Cut anywhere.","split":"The seat doesn’t follow the back."},i=0,x=-11*10,y=4*10,match=true,q=function(s){return h.querySelector(s)},P={};['back','seat','rail','arm'].forEach(function(k){P[k]=q('#mo-'+k)});var cx=450,cy=292;
function mod(a,n){a=((a%n)+n)%n;return a>n/2?a-n:a}
function draw(){var m=L[i],bx=cx-m.w/2+x,by=cy-m.h/2+y;var o=match?0:m.w*.37;P.back.setAttribute('patternTransform','translate('+bx+' '+by+')');P.seat.setAttribute('patternTransform','translate('+(bx+o)+' '+(by+(match?0:m.h*.3))+')');P.rail.setAttribute('patternTransform','translate('+(bx+o*.5)+' '+(by+(match?0:m.h*.6))+')');P.arm.setAttribute('patternTransform','translate('+(115-m.w/2)+' '+(cy+60-m.h/2)+')');
var dx=mod(x,m.w),dy=m.s?0:mod(y,m.h),n=Math.round(Math.hypot(dx,dy)/10),e=q('[data-mo-say]'),ok=!m.a&&n===0&&match;h.style.setProperty('--welt',m.t);e.textContent=m.a?T.any:!match?T.split:n===0?T.on:T.off.replace('{n}',n).replace(n===1?'inches':'\u0000','inch');e.toggleAttribute('data-ok',ok);q('[data-mo-line]').setAttribute('opacity',ok||m.a?0:.75)}
function set(k){var m=L[k];i=k;['back','seat','rail','arm'].forEach(function(n){P[n].setAttribute('width',m.w);P[n].setAttribute('height',m.h);P[n].firstChild.setAttribute('href','#mo-c'+k)});h.querySelectorAll('[data-mo]').forEach(function(b,j){b.setAttribute('aria-pressed',j===k)});draw()}
h.querySelectorAll('[data-mo]').forEach(function(b,k){b.addEventListener('click',function(){set(k)})});
var pic=q('[data-mo-drag]'),dn=null;pic.addEventListener('pointerdown',function(e){dn=[e.clientX,e.clientY,x,y,900/pic.getBoundingClientRect().width];try{pic.setPointerCapture(e.pointerId)}catch(z){}});pic.addEventListener('pointermove',function(e){if(!dn)return;x=dn[2]+(e.clientX-dn[0])*dn[4];y=dn[3]+(e.pointerType==='mouse'?(e.clientY-dn[1])*dn[4]:0);var m=L[i];if(Math.abs(mod(x,m.w))<5)x-=mod(x,m.w);draw()});['pointerup','pointercancel'].forEach(function(t){pic.addEventListener(t,function(){dn=null})});
q('[data-mo-fix]').addEventListener('click',function(){var m=L[i],a=mod(x,m.w),b=mod(y,m.h),x0=x,y0=y,t0=null;if(matchMedia('(prefers-reduced-motion:reduce)').matches){x-=a;y-=b;draw();return}requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/420),k=1-Math.pow(1-p,3);x=x0-a*k;y=y0-b*k;if(p===1){x=x0-a;y=y0-b}draw();if(p<1)requestAnimationFrame(f)})});
q('[data-mo-match]').addEventListener('click',function(e){match=!match;e.currentTarget.setAttribute('aria-pressed',match);draw()});draw()})();
(function(){document.querySelectorAll('.hours tr').forEach(function(r){var t=r.querySelector('th');if(/^Saturday and Sunday/.test(t.textContent)){var n=r.cloneNode(true),d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay();t.textContent='Saturday';r.querySelector('td').textContent='By appointment';r.dataset.days='6';n.querySelector('th').textContent='Sunday';n.dataset.days='0';r.after(n);r.classList.toggle('today',d===6);n.classList.toggle('today',d===0)}})})();