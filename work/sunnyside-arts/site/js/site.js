window.HOURS = [[["09:30","18:00"]],null,[["09:30","18:00"]],[["09:30","18:00"]],[["09:30","18:00"]],[["09:30","18:00"]],[["09:30","18:00"]]];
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

(function(){var c=document.querySelector('[data-sk]');if(!c)return;var x=c.getContext('2d'),h=c.closest('.sk'),ink=h.querySelector('.sk__i [aria-pressed=true]').getAttribute('data-ink'),tool='brush',last=null,down=false;
function rgba(a){var n=parseInt(ink.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function dab(px,py,w,a){for(var i=0;i<3;i++){var r=w*(.42+Math.random()*.16),g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,rgba(a*.75));g.addColorStop(.78,rgba(a));g.addColorStop(.93,rgba(a*1.2));g.addColorStop(1,rgba(0));x.fillStyle=g;x.beginPath();x.arc(px+(Math.random()-.5)*w*.16,py+(Math.random()-.5)*w*.16,r,0,7);x.fill()}}
function seg(a,b){x.globalCompositeOperation='multiply';var d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(tool==='brush'){var n=Math.max(1,Math.round(d/9));for(var i=1;i<=n;i++)dab(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,46,.05)}else if(tool==='marker'){x.globalCompositeOperation='source-over';x.strokeStyle=ink;x.lineWidth=17;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0]+.1,b[1]);x.stroke()}else{for(var k=0;k<3;k++){x.strokeStyle=rgba(.34);x.lineWidth=1.600+Math.random()*2;x.lineCap='round';x.beginPath();x.moveTo(a[0]+(Math.random()-.5)*4,a[1]+(Math.random()-.5)*4);x.lineTo(b[0]+(Math.random()-.5)*4+.1,b[1]+(Math.random()-.5)*4);x.stroke()}}}
function at(e){var b=c.getBoundingClientRect(),w=c.offsetWidth,q=c.offsetHeight,cx=b.left+b.width/2,cy=b.top+b.height/2,t=innerWidth>=960?-.8*Math.PI/180:0,dx=e.clientX-cx,dy=e.clientY-cy;return[((dx*Math.cos(t)-dy*Math.sin(t))/w+.5)*900,((dx*Math.sin(t)+dy*Math.cos(t))/q+.5)*810]}
c.addEventListener('pointerdown',function(e){down=true;last=at(e);try{c.setPointerCapture(e.pointerId)}catch(_){}seg(last,last);e.preventDefault()});c.addEventListener('pointermove',function(e){if(!down)return;var l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(function(v){var p=at(v);seg(last,p);last=p})});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){c.addEventListener(n,function(){down=false})});
function wash(col,p,al){x.globalCompositeOperation='multiply';var k=ink;ink=col;for(var j=0;j<(al||1);j++){x.fillStyle=rgba(.3);x.beginPath();p.forEach(function(q,i){var X=q[0]+(Math.sin(i*7+j*3)*5),Y=q[1]+(Math.cos(i*5+j*4)*5);i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.fill();x.strokeStyle=rgba(.22);x.lineWidth=5;x.stroke()}ink=k}
function begin(){x.clearRect(0,0,900,810);[["#f5c518",[[796,66],[792.6506994304966,82.83807102406395],[783.1126983722081,97.11269837220809],[768.838071024064,106.65069943049662],[752,110],[735.161928975936,106.65069943049662],[720.8873016277919,97.11269837220809],[711.3493005695034,82.83807102406395],[708,66],[711.3493005695034,49.16192897593605],[720.8873016277919,34.88730162779191],[735.161928975936,25.34930056950339],[752,22],[768.838071024064,25.34930056950339],[783.1126983722081,34.8873016277919],[792.6506994304966,49.16192897593602]],2],["#7a479c",[[46,140],[60,130],[402,130],[418,146],[418,222],[46,224]],2],["#d42027",[[286,406],[614,406],[614,454],[286,454]],2],["#1f9aa3",[[34,440],[92,440],[86,486],[22,486]],2],["#1f9aa3",[[150,440],[207,440],[210,486],[150,486]],2]].forEach(function(w){wash(w[0],w[1],w[2])})}begin();
h.querySelectorAll('[data-ink]').forEach(function(b){b.addEventListener('click',function(){ink=b.getAttribute('data-ink');h.querySelectorAll('[data-ink]').forEach(function(y){y.setAttribute('aria-pressed',y===b)})})});h.querySelectorAll('[data-tool]').forEach(function(b){b.addEventListener('click',function(){tool=b.getAttribute('data-tool');h.querySelectorAll('[data-tool]').forEach(function(y){y.setAttribute('aria-pressed',y===b)})})});h.querySelector('[data-wipe]').addEventListener('click',function(){x.clearRect(0,0,900,810)})})();
document.querySelectorAll('.sec--classes').forEach(function(s){var b=s.querySelectorAll('[data-cl]');b.forEach(function(x){x.addEventListener('click',function(){var t=x.getAttribute('data-cl');b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});s.querySelectorAll('.cl li').forEach(function(l){l.hidden=!!t&&l.getAttribute('data-tags').split(' ').indexOf(t)<0})})})});