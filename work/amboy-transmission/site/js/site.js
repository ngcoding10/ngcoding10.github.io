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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var w=document.querySelector('[data-pw]');if(!w)return;var S=30,P=18,R=66,T=Math.PI*2,say={"2":"The gear in the middle is held and the arms walk around it.","P":"A small lever drops into a notch and nothing turns.","R":"The red arms are held, so the outside ring goes the other way.","N":"Nothing is held. The gears spin and the car stays put.","D":"Everything is locked together and turns as one.","L":"The outside ring is held. Slow and strong, for hills."},Q=["P","R","N","D","2","L"],one=function(s){return w.querySelector(s)},gs=one('[data-s]'),g2=one('[data-s2]'),gr=one('[data-r]'),gc=one('[data-c]'),gp=w.querySelectorAll('[data-p]'),pt=w.querySelectorAll('.pt'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* speeds of sun and carrier for one turn of the engine; the ring and the planets follow from the teeth */
var M={P:[0,0,'','Parked','c'],R:[1,0,'2.20','Reverse','c'],N:[1,.0001,'0','Neutral',''],D:[1,1,'1.00','Drive',''],2:[0,R/(R+S),'1.45','Second','s'],L:[1,S/(S+R),'3.20','Low','r']},ts=0,tc=.4,ws=0,wc=0,cur='D',vis=true,raf=0,last=0,free=0;
function rot(g,a){g.setAttribute('transform','rotate('+(a*360/T%360).toFixed(2)+')')}
function draw(){rot(gs,ts);rot(g2,ts);rot(gc,tc);var tp0=0;for(var i=0;i<4;i++){var f=tc+i*T/4,tp=f+Math.PI+((f-ts)*S-Math.PI)/P;if(!i)tp0=tp;gp[i].setAttribute('transform','translate('+(240*Math.cos(f)).toFixed(2)+' '+(240*Math.sin(f)).toFixed(2)+')');rot(pt[i],tp)}rot(gr,tc-(Math.PI+(tc-tp0)*P)/R)}
function set(k){cur=k;var m=M[k];w.className='pw h'+(m[4]||'n');document.querySelectorAll('[data-q]').forEach(function(b){b.setAttribute('aria-pressed',Q[+b.dataset.q]===k)});document.querySelector('.qd i').style.transform='translateX('+Q.indexOf(k)*100+'%)';document.querySelector('[data-qr]').textContent=k==='P'||k==='N'?k:m[2];document.querySelector('[data-qh]').textContent=k==='P'||k==='N'?m[3]:m[3]+': '+m[2]+' turns in, 1 out';document.querySelector('[data-qt]').textContent=say[k];if(still)draw();else wake()}
function wake(){if(!raf&&vis&&!still){last=0;raf=requestAnimationFrame(tick)}}
function tick(t){raf=0;var dt=Math.min(.05,last?(t-last)/1000:.016),m=M[cur],v=1.5,e=Math.min(1,dt*5);last=t;ws+=(m[0]*v-ws)*e;wc+=(m[1]*v-wc)*e;ts+=ws*dt;tc+=wc*dt;draw();if(vis&&!(cur==='P'&&Math.abs(ws)+Math.abs(wc)<.004))raf=requestAnimationFrame(tick)}
var qd=document.querySelector('[data-qd]'),dn=false;function at(e){var r=qd.getBoundingClientRect(),i=Math.max(0,Math.min(5,Math.floor((e.clientX-r.left)/r.width*6)));if(Q[i]!==cur)set(Q[i])}
qd.addEventListener('pointerdown',function(e){dn=true});addEventListener('pointermove',function(e){if(dn)at(e)});addEventListener('pointerup',function(){dn=false});addEventListener('pointercancel',function(){dn=false});qd.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){set(Q[+b.dataset.q])})});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)wake()}).observe(w);draw();set(Q[5])})();