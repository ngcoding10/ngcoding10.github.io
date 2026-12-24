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

(function(){var F=document.querySelector('[data-fr]');if(!F)return;var G=F.querySelector('[data-gl]'),S=G.querySelector('svg'),B=[].slice.call(document.querySelectorAll('[data-x]')),T=[["Japanese paper hinges","Works on paper hang from strips of Japanese paper. It’s thin, strong, and it ages well."],["Wheat starch paste","The only thing holding the strips on. It’s strong, and it can be taken off again."],["An acid-free mount","Nothing acidic goes behind the sheet, because framing materials can age the art faster than time does."],["Made right here","Designed, built and finished under one roof on Hudson Street, in a workshop you can look into through a glass wall."]],o=document.querySelector('.sp__t'),Z=1.45,x=+B[0].dataset.x,y=+B[0].dataset.y,raf;
function put(cx,cy){var w=F.clientWidth,h=F.clientHeight,g=G.offsetWidth;S.style.width=w*Z+'px';S.style.height=h*Z+'px';S.style.left=(g/2-cx*w*Z)+'px';S.style.top=(g/2-cy*h*Z)+'px'}
function near(){var m=0,b=9;B.forEach(function(q,i){var a=q.dataset.x-x,c=q.dataset.y-y,e=a*a+c*c;if(e<b){b=e;m=i}});say(m)}function say(i){B.forEach(function(q,k){q.setAttribute('aria-pressed',k===i)});if(o.firstChild.textContent!==T[i][0]){o.firstChild.textContent=T[i][0];o.lastChild.textContent=T[i][1]}}
function go(nx,ny,i){var fx=x,fy=y,t0;x=nx;y=ny;cancelAnimationFrame(raf);G.style.transition='none';if(matchMedia('(prefers-reduced-motion:reduce)').matches){at(x,y);return say(i)}(function f(t){t0=t0||t||performance.now();var k=Math.min(1,((t||t0)-t0)/650),e=1-Math.pow(1-k,3);at(fx+(x-fx)*e,fy+(y-fy)*e);if(k<1)raf=requestAnimationFrame(f)})();say(i)}
function at(a,c){G.style.left=a*100+'%';G.style.top=c*100+'%';put(a,c)}
B.forEach(function(b,i){b.addEventListener('click',function(){go(+b.dataset.x,+b.dataset.y,i)})});
function mv(e){var r=F.getBoundingClientRect();x=Math.max(.02,Math.min(.98,(e.clientX-r.left)/r.width-ox));y=Math.max(.02,Math.min(.98,(e.clientY-r.top)/r.height-oy));at(x,y);near()}var on=0,ox=0,oy=0;
G.addEventListener('pointerdown',function(e){var r=F.getBoundingClientRect();on=1;cancelAnimationFrame(raf);ox=(e.clientX-r.left)/r.width-x;oy=(e.clientY-r.top)/r.height-y;G.classList.add('drag');G.setPointerCapture(e.pointerId);e.preventDefault()});G.addEventListener('pointermove',function(e){if(on)mv(e)});['pointerup','pointercancel'].forEach(function(n){G.addEventListener(n,function(){on=0;G.classList.remove('drag')})});
at(x,y);addEventListener('resize',function(){at(x,y)});addEventListener('load',function(){at(x,y)})})();