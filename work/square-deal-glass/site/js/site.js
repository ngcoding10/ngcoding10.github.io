window.HOURS = [null,[["8:00","16:00"]],[["8:00","16:00"]],[["8:00","16:00"]],[["8:00","16:00"]],[["8:00","16:00"]],[["8:00","16:00"]]];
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
(function(){var w=document.querySelector('.shw');if(!w)return;var sh=w.querySelector('.sh'),gl=w.querySelector('.gl'),P=[].slice.call(w.querySelectorAll('.gl canvas')),D=[{"k":"framed","b":"Framed","t":"Framed","d":"3/16 inch tempered glass with metal around everything, the door too. The one that is easiest on the budget."},{"k":"semi","b":"Semi-frameless","t":"Semi-frameless","d":"1/4 inch tempered glass. A header on top and slim channel around the fixed glass, but no frame on the door."},{"k":"less","b":"Frameless","t":"Frameless","d":"3/8 or 1/2 inch tempered glass. No metal on the edges, only clips, hinges and a handle."}],B=[].slice.call(w.querySelectorAll('.sg button')),still=matchMedia('(prefers-reduced-motion:reduce)').matches,word="1980";
var drops=[],r=function(){return Math.random()};
function size(c){var b=c.parentNode,k=Math.min(2,window.devicePixelRatio||1),W=b.offsetWidth,H=b.offsetHeight;c.width=W*k;c.height=H*k;var x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);c.W=W;c.H=H;return x}
function fog(c,a){var x=c.getContext('2d');x.globalCompositeOperation='source-over';x.fillStyle='rgba(232,241,238,'+a+')';x.fillRect(0,0,c.W,c.H)}
function mist(c){var x=c.getContext('2d');for(var i=0;i<46;i++){var a=r()*c.W,b=r()*c.H,s=20+r()*60,g=x.createRadialGradient(a,b,0,a,b,s);g.addColorStop(0,'rgba(255,255,255,'+(.05+r()*.08)+')');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(a-s,b-s,s*2,s*2)}for(i=0;i<130;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.55)':'rgba(120,150,145,.28)';x.beginPath();x.arc(r()*c.W,r()*c.H,.6+r()*1.7,0,7);x.fill()}}
function cut(c,x0,y0,x1,y1,s){var x=c.getContext('2d');x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineJoin='round';[[s*1.25,.3],[s,.9]].forEach(function(q){x.strokeStyle='rgba(0,0,0,'+q[1]+')';x.lineWidth=q[0];x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1+.1);x.stroke()})}
function write(){if(!word)return;var c=P[1],x=c.getContext('2d'),s=c.W*.62;x.save();x.globalCompositeOperation='destination-out';x.fillStyle='#000';x.strokeStyle='#000';x.font='700 '+s+'px Caveat';x.textAlign='center';x.translate(c.W*.45,c.H*.31);x.rotate(-.07);var m=x.measureText(word).width,k=Math.min(1,c.W*.68/m);x.scale(k,k);x.lineWidth=s*.035;x.lineJoin='round';x.strokeText(word,0,0);x.fillText(word,0,0);x.restore();x.globalCompositeOperation='destination-out';x.lineCap='round';[[.2,.33,.47],[.47,.32,.6],[.68,.3,.41]].forEach(function(q){x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=3;x.beginPath();x.moveTo(c.W*q[0],c.H*q[1]);x.lineTo(c.W*q[0],c.H*q[2]);x.stroke();x.fillStyle='#000';x.beginPath();x.arc(c.W*q[0],c.H*q[2],3.4,0,7);x.fill()})}
function start(){P.forEach(function(c){size(c);fog(c,.84);mist(c)});var f=P[0],z=[],n;for(n=0;n<=60;n++){var v=n/60,q=v*13.6-1,R=.3-.24*v;z.push([f.W*(.5+R*Math.cos(q)),f.H*.42+f.W*R*1.12*Math.sin(q)])}for(n=0;n<60;n++){var x=f.getContext('2d');x.globalCompositeOperation='destination-out';x.lineCap='round';x.strokeStyle='rgba(0,0,0,.42)';x.lineWidth=f.W*(.15+.02*Math.sin(n*1.7));x.beginPath();x.moveTo(z[n][0],z[n][1]);x.lineTo(z[n+1][0],z[n+1][1]);x.stroke()}write()}
var last=null;function pt(e){return P.map(function(c){var b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.W/b.width,(e.clientY-b.top)*c.H/b.height]})}
gl.addEventListener('pointerdown',function(e){last=pt(e);P.forEach(function(c,i){cut(c,last[i][0],last[i][1],last[i][0],last[i][1],34)})});
gl.addEventListener('pointermove',function(e){if(!last)return;var n=pt(e);P.forEach(function(c,i){cut(c,last[i][0],last[i][1],n[i][0],n[i][1],34)});if(r()<.16&&!still)P.forEach(function(c,i){if(n[i][0]>4&&n[i][0]<c.W-4)drip(c,n[i][0],n[i][1])});last=n});
['pointerup','pointercancel','pointerleave'].forEach(function(v){gl.addEventListener(v,function(){last=null})});
function drip(c,x,y){drops.push({c:c,x:x,y:y+12,v:.6+r()*1.4,e:y+40+r()*120});if(drops.length===1)requestAnimationFrame(run)}
function run(){drops=drops.filter(function(o){var n=o.y+o.v;cut(o.c,o.x,o.y,o.x,n,3);o.y=n;return n<o.e&&n<o.c.H});if(drops.length)requestAnimationFrame(run)}
var t=0;w.querySelector('[data-hot]').addEventListener('click',function(){drops=[];if(still){P.forEach(function(c){size(c);fog(c,.84);mist(c)});return}clearInterval(t);var i=0;t=setInterval(function(){P.forEach(function(c){fog(c,.07)});if(++i>28){clearInterval(t);P.forEach(mist)}},50)});
var o=w.querySelector('[data-door]');o.addEventListener('click',function(){var v=sh.classList.toggle('op');o.textContent=v?'Close the door':'Open the door'});
B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});sh.className='sh t-'+D[i].k+(sh.classList.contains('op')?' op':'');w.querySelector('[data-t]').textContent=D[i].t;w.querySelector('[data-d]').textContent=D[i].d})});
start();if(document.fonts&&document.fonts.load)document.fonts.load('700 80px Caveat').then(start);var ww=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-ww)>30){ww=innerWidth;start()}})})();
(function(){var T=document.querySelector('#showers .tb');if(!T)return;var N=[].map.call(T.querySelectorAll('.tb__h b'),function(b){return b.textContent}),g=document.createElement('div');g.className='sdt';g.setAttribute('role','group');g.setAttribute('aria-label','Kind of shower door');function set(k){T.dataset.on=k;[].forEach.call(g.children,function(b,i){b.setAttribute('aria-pressed',i===k)})}N.forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent=n;b.addEventListener('click',function(){set(i)});g.appendChild(b)});T.before(g);T.classList.add('sd');set(2)})();