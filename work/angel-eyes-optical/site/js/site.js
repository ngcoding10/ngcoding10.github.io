window.HOURS = [null,[["12:30","19:00"]],[["12:30","19:00"]],[["12:30","19:00"]],[["12:30","19:00"]],[["12:30","18:30"]],[["12:30","18:00"]]];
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

;(function(){var P=document.getElementById('pairs');if(!P)return;P=JSON.parse(P.textContent);var box=document.querySelector('.rowsbox'),g=document.querySelector('.glasses'),sharp=document.querySelector('.rows--sharp'),big=document.querySelector('[data-big]'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,first=document.querySelector('[data-pair]'),key=first?first.dataset.pair+first.dataset.col:Object.keys(P)[0],x=.5,y=.5,gw=300;key=Object.keys(P)[0];
function size(){if(!box)return;gw=Math.min(box.clientWidth*.86,520);g.style.setProperty('--gw',gw+'px');put()}
function put(){var W=box.clientWidth,H=box.clientHeight,k=gw/410,px=x*W,py=y*H;g.style.transform='translate('+(px-gw/2).toFixed(1)+'px,'+(py-84*k).toFixed(1)+'px)';var i=0;var d=P[key].l.replace(/-?[0-9.]+/g,function(n){i++;return(i%2?px+n*k:py+n*k).toFixed(1)});sharp.style.clipPath='path("'+d+'")'}
function wear(k){key=k;if(big)big.innerHTML=P[k].f;if(g){g.firstElementChild.innerHTML=P[k].f;put()}}
if(box){var dn=null;g.addEventListener('pointerdown',function(e){dn=[e.clientX,e.clientY,x,y];try{g.setPointerCapture(e.pointerId)}catch(z){}});g.addEventListener('pointermove',function(e){if(!dn)return;x=Math.max(0,Math.min(1,dn[2]+(e.clientX-dn[0])/box.clientWidth));y=Math.max(-.9,Math.min(1.15,dn[3]+(e.clientY-dn[1])/box.clientHeight));put()});['pointerup','pointercancel'].forEach(function(t){g.addEventListener(t,function(){dn=null})});g.addEventListener('keydown',function(e){var m={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];if(m){x=Math.max(0,Math.min(1,x+m[0]));y=Math.max(-.9,Math.min(1.15,y+m[1]));put();e.preventDefault()}});
size();addEventListener('resize',size);if(document.fonts)document.fonts.ready.then(size);if(!still){var t0=null;x=.5;y=-1;requestAnimationFrame(function go(t){t0=t0||t;var q=Math.min(1,(t-t0)/1500);q=1-Math.pow(1-q,3);if(!dn){y=-1+1.45*q;put()}if(q<1&&!dn)requestAnimationFrame(go)})}else{y=.45;put()}}
document.querySelectorAll('[data-pair]').forEach(function(b){b.addEventListener('click',function(){wear(b.dataset.pair+b.dataset.col);var h=document.querySelector('.hero');if(!b.closest('.hero'))h.scrollIntoView({behavior:still?'auto':'smooth'})})});
var who=document.querySelectorAll('[data-who]'),say=document.querySelector('[data-whosay]');who.forEach(function(b){b.addEventListener('click',function(){who.forEach(function(o){o.setAttribute('aria-pressed',o===b)});say.textContent=b.dataset.say;document.querySelectorAll('.sec--frames [data-pair]').forEach(function(p){p.classList.toggle('off',b.dataset.who!=='all'&&p.dataset.g.split(' ').indexOf(b.dataset.who)<0)})})})})();