window.HOURS = [null,[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]]];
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
(function(){var sel=document.querySelector('[data-tw]');if(!sel)return;var R=10,say={"in":"Pickup from # and delivery back are free with a repair.","edge":"# is right on the line. Call and we'll work it out.","out":"# is past the 10 miles. Call and ask what the tow would be."},q=function(s){return document.querySelector(s)},mm=q('[data-mm]'),rt=q('[data-rt]'),pin=q('[data-pin]'),dot=q('[data-dot]'),tk=q('.tk'),rw=q('[data-rw]'),pt=q('[data-pt]'),raf=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches,ang=0,lx=0;
var ops=[].slice.call(sel.querySelectorAll('optgroup option')).map(function(o){var v=o.value.split(',');return{n:o.textContent,x:+v[0],y:+v[1]}});
function ctl(p){return[p[0]*.5-p[1]*.13,p[1]*.5+p[0]*.13]}
function bez(p,t){var c=ctl(p);return[2*(1-t)*t*c[0]+t*t*p[0],2*(1-t)*t*c[1]+t*t*p[1]]}
function route(p,t){var i,s='M0 0';for(i=1;i<=24;i++){var a=bez(p,t*i/24);s+='L'+a[0].toFixed(1)+' '+a[1].toFixed(1)}rt.setAttribute('d',s)}
function place(px,flip){var w=tk.getBoundingClientRect().width;ang+=(px-lx)*2.6*(flip?-1:1);lx=px;tk.style.transform=flip?'translateX('+(px+w)+'px) scaleX(-1)':'translateX('+px+'px)';document.querySelectorAll('.tk .wh').forEach(function(g){g.setAttribute('transform','rotate('+ang.toFixed(0)+')')})}
function rest(){return innerWidth<960?16:Math.max(20,(innerWidth-1180)/2)}
function go(p,name){var mi=Math.sqrt(p[0]*p[0]+p[1]*p[1])/40,k=mi>R+.5?'out':mi>R-.8?'edge':'in';q('[data-mi]').textContent=mi<1?'1':Math.round(mi);q('[data-mw]').textContent=mi<1?'Under a mile away':Math.round(mi)===1?'mile away':'miles away, in a straight line';q('[data-ms]').textContent=say[k].replace('#',name);pin.setAttribute('transform','translate('+p[0]+' '+p[1]+')');cancelAnimationFrame(raf);
var W=rw.clientWidth,x0=rest(),w=tk.getBoundingClientRect().width;function at(t){var a=bez(p,t);dot.setAttribute('transform','translate('+a[0]+' '+a[1]+')')}
if(still||!go.ran){go.ran=1;route(p,1);at(0);tk.classList.add('full');lx=x0;place(x0,false);if(W>960)place(x0,false);return}
tk.classList.remove('full');tk.classList.add('go');var t0=0,A=1500,B=500,C=2000;lx=x0;
(function tick(ts){if(!t0)t0=ts||performance.now();var e=(ts||t0)-t0,t,u;if(e<A){t=e/A;u=t*t*(3-2*t);route(p,u);at(u);place(x0+(W-x0+10)*u,false)}else if(e<A+B){tk.classList.add('full');at(1);route(p,1);lx=W+10;place(W+10,true)}else{t=Math.min(1,(e-A-B)/C);u=t*t*(3-2*t);at(1-u);place(W+10-(W+10-x0)*u,true);if(t>=1){tk.classList.remove('go');return}}raf=requestAnimationFrame(tick)})()}
sel.addEventListener('change',function(){if(!sel.value)return;var v=sel.value.split(',');go([+v[0],+v[1]],sel.options[sel.selectedIndex].textContent)});
mm.addEventListener('click',function(e){var m=mm.getScreenCTM().inverse(),o=mm.createSVGPoint();o.x=e.clientX;o.y=e.clientY;o=o.matrixTransform(m);var b=ops[0],bd=1e9;ops.forEach(function(a){var D=(a.x-o.x)*(a.x-o.x)+(a.y-o.y)*(a.y-o.y);if(D<bd){bd=D;b=a}});var near=bd<2500;pt.hidden=false;pt.value='x';pt.textContent=near?'Near '+b.n:'The spot you touched';pt.selected=true;go([Math.round(o.x),Math.round(o.y)],near?'around '+b.n:'that spot')});
var v=sel.value.split(',');go([+v[0],+v[1]],sel.options[sel.selectedIndex].textContent);addEventListener('resize',function(){lx=rest();place(lx,false)})})();
document.querySelectorAll('[data-c24]').forEach(function(c){try{var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'numeric',hourCycle:'h23'}).format(new Date()).split(':'),n=c.querySelector('.c24__n'),v=(+p[0]+p[1]/60)/24;v=Math.max(.0,Math.min(1,v));n.hidden=false;n.style.left=Math.max(6,Math.min(94,v*100)).toFixed(1)+'%';c.querySelectorAll('u').forEach(function(u){u.hidden=false;u.style.left=(v*100).toFixed(1)+'%'})}catch(e){}});
document.querySelectorAll('[data-ti]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var o=[];f.querySelectorAll('fieldset').forEach(function(s){var a=[].map.call(s.querySelectorAll('input:checked'),function(i){return i.value});if(a.length)o.push(s.querySelector('legend').textContent+' '+a.join(', '))});f.querySelectorAll('[data-l]').forEach(function(i){if(i.value)o.push(i.dataset.l+': '+i.value)});location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(o.join('\n'))})});