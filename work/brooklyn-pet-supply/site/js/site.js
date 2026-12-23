window.HOURS = [[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]]];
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

(function(){var K=[].slice.call(document.querySelectorAll('.tk')),B=[].slice.call(document.querySelectorAll('.ais__s button'));
function aisle(id){if(!B.some(function(b){return b.dataset.a===id}))return;B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.a===id)});document.querySelectorAll('.ais__p>div').forEach(function(p){p.hidden=p.dataset.p!==id})}
B.forEach(function(b){b.addEventListener('click',function(){aisle(b.dataset.a)})});
K.forEach(function(k){var t;k.addEventListener('click',function(){K.forEach(function(q){if(q!==k)q.classList.remove('on')});k.classList.remove('on');void k.offsetWidth;k.classList.add('on');clearTimeout(t);t=setTimeout(function(){k.classList.remove('on')},4200);if(k.dataset.go)aisle(k.dataset.go)})});
var S=document.querySelector('[data-tank]');if(!S)return;var still=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg',FL=S.querySelector('[data-flakes]'),food=[],last=0,seen=true;
var F=[].slice.call(S.querySelectorAll('.fish')).map(function(e,i){return{e:e,t:e.querySelector('.fish__tail'),x:+e.dataset.x,y:+e.dataset.y,s:+e.dataset.s,d:e.dataset.l?-1:1,f:e.dataset.l?-1:1,tx:+e.dataset.x,ty:+e.dataset.y,v:.6,i:i,w:0}});
function draw(a){a.e.setAttribute('transform','translate('+a.x.toFixed(1)+' '+a.y.toFixed(1)+') scale('+(a.s*a.f).toFixed(3)+' '+a.s+')');a.t.setAttribute('transform','translate(-54 0) skewY('+(Math.sin(a.w)*9).toFixed(1)+') scale('+(1-.12*Math.abs(Math.sin(a.w))).toFixed(3)+' 1) translate(54 0)')}
F.forEach(draw);
function drop(x,y){for(var i=0;i<7;i++){var c=document.createElementNS(NS,'circle');c.setAttribute('r',4+Math.random()*3);c.setAttribute('fill',['#c8402b','#e9a13a','#7a4f2c'][i%3]);var p={e:c,x:x+(Math.random()-.5)*46,y:y+(Math.random()-.5)*16};FL.appendChild(c);c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);food.push(p)}}
function step(t){var dt=Math.min(40,t-last)/16;last=t;if(seen){food.forEach(function(p){p.y+=.35*dt;p.e.setAttribute('cy',p.y)});food=food.filter(function(p){if(p.y>322){p.e.remove();return false}return true});
F.forEach(function(a){var go=null,bd=1e9;food.forEach(function(p){var q=Math.hypot(p.x-a.x,p.y-a.y)+a.i*18;if(q<bd){bd=q;go=p}});if(go){var mx=a.x+a.f*60*a.s;if(Math.hypot(go.x-mx,go.y-a.y)<20){go.e.remove();food.splice(food.indexOf(go),1)}a.tx=go.x-(go.x>a.x?1:-1)*56*a.s;a.ty=go.y;a.v=3.1}else{a.v+=(.55-a.v)*.03;if(Math.hypot(a.tx-a.x,a.ty-a.y)<16){a.tx=90+Math.random()*460;a.ty=60+Math.random()*180}}
var dx=a.tx-a.x,dy=a.ty-a.y,h=Math.hypot(dx,dy)||1,v=Math.min(a.v,h*.05+.1);a.x+=dx/h*v*dt;a.y+=dy/h*v*dt*.8;if(Math.abs(dx)>6)a.d=dx>0?1:-1;a.f+=(a.d-a.f)*.12*dt;if(Math.abs(a.f)<.08)a.f=.08*a.d;a.w+=(.07+v*.08)*dt;draw(a)})}requestAnimationFrame(step)}
S.parentNode.addEventListener('click',function(e){var x=320,y=70;if(e.clientX){var m=S.getScreenCTM();if(m){var p=S.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());x=Math.max(40,Math.min(600,p.x));y=Math.max(30,Math.min(280,p.y))}}if(still){F.forEach(function(a){a.x=x-(a.i-1)*110;a.y=y+a.i*34;draw(a)})}else drop(x,y)});
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(S);if(!still)requestAnimationFrame(step)})();