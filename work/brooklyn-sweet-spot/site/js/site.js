window.HOURS = [[["09:00","18:00"]],null,null,[["12:00","18:00"]],[["12:00","18:00"]],[["12:00","18:00"]],[["12:00","18:00"]]];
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

(function(){var S=[["That Pineapple Coconut Cake","from $60","Moist cake with pineapple and creamy coconut.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/that-pineapple-coconut-cake-2hk7d"],["Chocolate Truffle Buttercream","from $60","Dark chocolate cake, chocolate buttercream, truffle glaze.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/chocolate-truffle-buttercream-cake-pz8yw"],["Crimson and Cream Red Velvet","from $60","A fine red crumb with a hint of cocoa, and cream cheese frosting.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/crimson-and-cream-red-velvet-cake"],["Luscious Blueberry Lemon","from $60","Fresh blueberries and lemon zest in the batter, blueberry frosting.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/luscious-blueberry-lemon"],["Rosalie","from $60","Vanilla cake, vanilla buttercream. Named after the owners' grandmother.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/rosalie"],["That Bomb Carrot Cake","from $60","Organic carrots, brown sugar, caramel cream cheese frosting. Nuts or no nuts.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/that-bomb-carrot-cake"],["Ultimate Trifecta","from $80","Vanilla, red velvet and chocolate, stacked, with ganache on top.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/ultimate-trifecta-cake"],["White Chocolate Raspberry","from $60","White chocolate cake with raspberry running through it.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/white-chocolate-raspberry-cake"],["All American","from $70","Chocolate, vanilla and red velvet swirled into one cake.","https://www.thebrooklynsweetspot.com/order-standard-cake/p/all-american-cake"]],n=9,i=2,turn=2,t=document.querySelector('.wheel__t');if(!t)return;function base(){return innerWidth>=900&&document.body.classList.contains('v-turn')?-90:0}
function draw(){t.style.transform='rotate('+(base()-turn*360/n)+'deg)';document.querySelectorAll('[data-w]').forEach(function(g){g.classList.toggle('on',+g.dataset.w===i)});document.querySelector('[data-n]').textContent=S[i][0];document.querySelector('[data-p]').textContent=S[i][1];document.querySelector('[data-d]').textContent=S[i][2];document.querySelector('[data-o]').href=S[i][3]}
function go(k){var by=((k-i)%n+n)%n;if(by>n/2)by-=n;turn+=by;i=((k%n)+n)%n;draw()}
document.querySelector('[data-prev]').addEventListener('click',function(){go(i-1)});document.querySelector('[data-next]').addEventListener('click',function(){go(i+1)});document.querySelectorAll('[data-w]').forEach(function(g){g.addEventListener('click',function(){go(+g.dataset.w)})});addEventListener('resize',draw);draw();
var D=document.getElementById('pday');if(D){var F=function(x,o){return x.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})};var up=function(){if(!D.value)return;var p=D.value.split('-'),day=new Date(+p[0],p[1]-1,+p[2]),now=new Date();now.setHours(0,0,0,0);document.querySelectorAll('[data-before]').forEach(function(b){var x=new Date(day);x.setDate(x.getDate()-b.dataset.before);b.textContent=F(x)});var left=Math.round((day-now)/864e5),l=document.querySelector('.late');l.hidden=!(left<+l.dataset.days)};D.addEventListener('input',up);var s=new Date();s.setDate(s.getDate()+21);while(s.getDay()!==6)s.setDate(s.getDate()+1);D.value=s.getFullYear()+'-'+('0'+(s.getMonth()+1)).slice(-2)+'-'+('0'+s.getDate()).slice(-2);up()}
var G=document.getElementById('gst');if(G){var Z=JSON.parse(G.dataset.sizes),R=JSON.parse(G.dataset.per);var gu=function(){var g=+G.value,z=Z.filter(function(x){return g<=x[1]})[0];document.querySelector('[data-g]').textContent=g;document.querySelector('[data-size]').textContent=z?z[0]:'More than one, or a tiered cake';document.querySelector('[data-tier]').textContent='$'+g*R[0]+' to $'+g*R[1]};G.addEventListener('input',gu);gu()}})();