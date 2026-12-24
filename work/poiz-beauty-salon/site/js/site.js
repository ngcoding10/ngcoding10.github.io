window.HOURS = [[["11:00","18:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","19:00"]]];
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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var T={"w":640,"h":660,"x":306,"y":-40,"up":118,"l":158,"r":176,"a":{"up":62,"l":84,"r":88,"a":0,"b":{"up":116,"l":66,"r":56,"a":1,"b":2,"sa":34,"sb":84},"sa":40},"b":{"up":104,"l":78,"r":84,"a":{"up":150,"l":50,"r":76,"a":3,"b":4,"sa":72,"sb":20},"b":5,"sb":58}},P=[300,135,75,120,375,50],s=document.querySelector('[data-mo]'),w=s.querySelector('[data-mo-w]'),g=[].slice.call(s.querySelectorAll('[data-mp]')),b=[].slice.call(document.querySelectorAll('[data-ml]')),out=document.querySelector('[data-ml-s]'),arms=[],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var on=P.map(function(_,i){return b[i].getAttribute('aria-pressed')==='true'});
(function dig(a){a.t=0;a.v=0;a.i=arms.length;arms.push(a);['a','b'].forEach(function(k){if(typeof a[k]==='object')dig(a[k])})})(T);
function mass(n){return typeof n==='object'?mass(n.a)+mass(n.b)+.3:on[n]?2.1:1}
function goal(a){var L=mass(a.a)*a.l,R=mass(a.b)*a.r;return Math.max(-.27,Math.min(.27,(R-L)/(R+L)*.62))}
function draw(tm){var d='';function wire(x,y,X,Y,t){d+='<path d="M'+x.toFixed(1)+' '+y.toFixed(1)+(t?'Q'+((x+X)/2).toFixed(1)+' '+((y+Y)/2-t).toFixed(1)+' ':'L')+X.toFixed(1)+' '+Y.toFixed(1)+'" stroke-width="'+(t?5:1.7)+'"/>'}
function hang(a,x,y){var py=y+a.up,sw=calm?0:Math.sin(tm/1900+a.i*1.7)*.012,th=a.t+sw,c=Math.cos(th),n=Math.sin(th);wire(x,y,x,py);var lx=x-a.l*c,ly=py-a.l*n,rx=x+a.r*c,ry=py+a.r*n;d+='<path d="M'+lx.toFixed(1)+' '+ly.toFixed(1)+'Q'+(x+n*16).toFixed(1)+' '+(py-16).toFixed(1)+' '+rx.toFixed(1)+' '+ry.toFixed(1)+'" stroke-width="5"/>';
[[a.a,lx,ly,a.sa],[a.b,rx,ry,a.sb]].forEach(function(e){if(typeof e[0]==='object')hang(e[0],e[1],e[2]);else{var q=e[3]||40;wire(e[1],e[2],e[1],e[2]+q);g[e[0]].setAttribute('transform','translate('+e[1].toFixed(1)+' '+(e[2]+q).toFixed(1)+') rotate('+(calm?0:Math.sin(tm/1500+e[0]*2.1)*2.4+a.v*60).toFixed(2)+')')}})}
hang(T,T.x,T.y);w.innerHTML=d}
var run=true,last=0;function step(tm){var dt=Math.min(.04,(tm-last)/1000||.016);last=tm;arms.forEach(function(a){a.v+=((goal(a)-a.t)*26-a.v*3.6)*dt;a.t+=a.v*dt});draw(tm);if(run)requestAnimationFrame(step)}
function sum(){var t=0;on.forEach(function(o,i){if(o)t+=P[i];g[i].classList.toggle('on',o);b[i].setAttribute('aria-pressed',o)});out.textContent=t?'$'+t:'$0'}
function tap(i){on[i]=!on[i];sum();if(calm){arms.forEach(function(a){a.t=goal(a)});draw(0)}}
b.forEach(function(x,i){x.addEventListener('click',function(){tap(i)})});g.forEach(function(x,i){x.addEventListener('click',function(){tap(i)})});sum();arms.forEach(function(a){a.t=goal(a)});draw(0);
if(!calm&&'IntersectionObserver'in window)new IntersectionObserver(function(e){var r=e[0].isIntersecting;if(r&&!run2){run2=true;run=true;last=performance.now();requestAnimationFrame(step)}else if(!r){run=false;run2=false}}).observe(s);var run2=false;})();