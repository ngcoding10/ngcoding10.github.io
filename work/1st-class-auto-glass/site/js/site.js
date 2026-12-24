window.HOURS = [null,[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","17:00"]],[["08:30","15:00"]]];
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
(function(){var v=document.querySelector('[data-ws]');if(!v)return;var box=document.querySelector('[data-wsw]'),cr=v.querySelector('[data-cr]'),msg=document.querySelector('[data-wm]'),fix=document.querySelector('[data-fix]'),hit=document.querySelector('[data-hit]'),say={"start":"It starts with one stone. Tap the glass to make it worse.","one":"And that is how it spreads.","many":"That's enough. Time for a new one.","out":"Old glass out, new bead round the frame, new glass in.","done":"New windshield. Guaranteed not to leak for as long as you own the car."},n=0,busy=false,still=matchMedia('(prefers-reduced-motion:reduce)').matches,seed=7;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function line(p){return'M'+p.map(function(a){return a[0].toFixed(1)+' '+a[1].toFixed(1)}).join('L')}
function crack(x,y,big){var k=9+Math.floor(rnd()*4),sp=[],i,j,d='',f='',off=rnd()*6;for(i=0;i<k;i++){var a=off+i*6.283/k+(rnd()-.5)*.35,L=(i===0?330+rnd()*230:i===Math.floor(k/2)?190+rnd()*120:50+rnd()*95)*big,p=[[x,y]],r=0,aa=a;while(r<L){var s=12+rnd()*24;r+=s;aa+=(rnd()-.5)*.34;var q=p[p.length-1];p.push([q[0]+Math.cos(aa)*s,q[1]+Math.sin(aa)*s]);if(rnd()<.13&&r>40){var b=aa+(rnd()<.5?-1:1)*(.5+rnd()*.5),c=p[p.length-1],m=18+rnd()*46;f+=line([c,[c[0]+Math.cos(b)*m*.5,c[1]+Math.sin(b)*m*.5+2],[c[0]+Math.cos(b+.15)*m,c[1]+Math.sin(b+.15)*m]])}}sp.push({a:a,p:p});d+=line(p)}
[13,27,46,70].forEach(function(R,w){R*=big;for(j=0;j<k;j++){if(rnd()<[.05,.12,.38,.62][w])continue;var A=sp[j],B=sp[(j+1)%k],a1=A.a,a2=B.a;if(j===k-1)a2+=6.283;var r1=R*(.88+rnd()*.24),r2=R*(.88+rnd()*.24),mx=(a1+a2)/2;f+=line([[x+Math.cos(a1)*r1,y+Math.sin(a1)*r1],[x+Math.cos(mx)*R*.9,y+Math.sin(mx)*R*.9],[x+Math.cos(a2)*r2,y+Math.sin(a2)*r2]])}});
var star='';for(i=0;i<14;i++){var z=i*6.283/14,q=(i%2?6:13)*big*(.8+rnd()*.4);star+=(i?'L':'M')+(x+Math.cos(z)*q).toFixed(1)+' '+(y+Math.sin(z)*q).toFixed(1)}
var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML='<circle cx="'+x+'" cy="'+y+'" r="'+44*big+'" fill="#fff" opacity=".16"/><path d="'+d+f+'" transform="translate(1.5 2)" fill="none" stroke="#04161c" stroke-width="2.6" opacity=".55"/><path class="ln" d="'+d+'" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="'+f+'" fill="none" stroke="#fff" stroke-width="1.5" opacity=".9"/><path d="'+star+'Z" fill="#fff"/><circle cx="'+x+'" cy="'+y+'" r="'+4*big+'" fill="#0b1013"/>';cr.appendChild(g);
if(!still&&n>0){var l=g.querySelector('.ln'),len=l.getTotalLength?1:0;if(len&&g.animate)g.animate([{opacity:0},{opacity:1}],{duration:70})}
n++;fix.disabled=false;if(n>1)msg.textContent=n>5?say.many:say.one}
function inside(x,y){var t=(y-92)/338;return t>.03&&t<1.02&&x>254-140*t+16&&x<946+140*t-16}
v.addEventListener('click',function(e){if(busy)return;var m=v.getScreenCTM().inverse(),o=v.createSVGPoint();o.x=e.clientX;o.y=e.clientY;o=o.matrixTransform(m);if(!inside(o.x,o.y)||n>11)return;seed=(seed+Math.floor(o.x*31+o.y*17)+1)%2147483646+1;crack(o.x,o.y,.8+rnd()*.5)});
hit.addEventListener('click',function(){if(busy||n>11)return;var t=.15+rnd()*.7,y=92+338*t,h=innerWidth<900?250:0,a=254-140*t+90+h*.5,b=946+140*t-90-h*.5;crack(a+(b-a)*rnd(),y,.8+rnd()*.5)});
fix.addEventListener('click',function(){if(busy)return;busy=true;hit.disabled=fix.disabled=true;msg.textContent=say.out;var W=function(f,t){setTimeout(f,still?0:t)};box.classList.add('cupon');W(function(){box.classList.add('gone')},420);W(function(){cr.textContent='';n=1;box.classList.add('beadon')},1400);W(function(){box.classList.add('come');box.classList.remove('gone')},2250);W(function(){box.className='wsw';msg.textContent=say.done;busy=false;hit.disabled=false},3500)});
crack(486,236,1);n=1})();
(function(){var r=document.querySelector('[data-dr]');if(!r)return;var F=JSON.parse(r.parentNode.querySelector('[data-dj]').textContent),q=function(s){return r.querySelector(s)},y=0,to=0,f=F[0],raf=0,last=0,ang=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function L(k,a,b){[q('[data-a'+k+']'),q('[data-a'+k+'b]')].forEach(function(e){e.setAttribute('d','M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1])})}
function C(s,p){var e=q(s);e.setAttribute('cx',p[0]);e.setAttribute('cy',p[1])}
function draw(){q('[data-gl]').setAttribute('transform','translate(0 '+(y*190).toFixed(1)+')');var top=303+y*190,h=462-top,w=Math.sqrt(Math.max(0,236*236-h*h))/2,a=[192,462],b=[Math.min(448,192+w*2*.98),top],c=[Math.min(456,192+w*2),462-h*.02],e=[212,top];L(2,c,e);L(1,a,b);C('[data-e1]',b);C('[data-e2]',e);var D=(a[0]-b[0])*(c[1]-e[1])-(a[1]-b[1])*(c[0]-e[0]);if(Math.abs(D)>1){var A=a[0]*b[1]-a[1]*b[0],B=c[0]*e[1]-c[1]*e[0];C('[data-pv]',[(A*(c[0]-e[0])-(a[0]-b[0])*B)/D,(A*(c[1]-e[1])-(a[1]-b[1])*B)/D])}q('[data-mo]').setAttribute('transform','rotate('+(y*420).toFixed(0)+')')}
function tick(t){raf=0;var dt=Math.min(.05,last?(t-last)/1000:.016);last=t;var v=f.k==='slow'?.16:f.k==='drop'&&to===1?2.6:.75,s=(to>y?1:-1)*v*dt;if(Math.abs(to-y)<=Math.abs(s))y=to;else y+=s;draw();if(y!==to)raf=requestAnimationFrame(tick)}
function go(t){to=t;if(still){y=to;draw()}else if(!raf){last=0;raf=requestAnimationFrame(tick)}}
function press(up){if(f.k==='dead')return;if(f.k==='slow'){go(up?Math.max(0,y-.22):Math.min(1,y+.22));return}if(f.k==='drop'){go(1);return}go(up?0:1)}
q('[data-up]').addEventListener('click',function(){press(true)});q('[data-dn]').addEventListener('click',function(){press(false)});
r.querySelectorAll('[data-f]').forEach(function(b,i){b.addEventListener('click',function(){f=F[i];r.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});q('[data-ft]').textContent=f.t;q('[data-fd]').textContent=f.d;if(f.k==='drop')go(1);else if(f.k==='slow'){y=.5;go(.42)}else if(f.k==='ok')go(.35);else go(y)})});y=.35;to=.35;draw()})();