window.HOURS = [null,null,[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]]];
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
(function(){var B=document.querySelector('[data-stencil]');if(!B)return;var S=B.querySelector('svg'),r=B.querySelector('input[type=range]'),q=function(s){return B.querySelector(s)},keep=q('[data-keep]'),off=q('[data-off]'),flap=q('[data-flap]'),shade=q('[data-shade]'),lit=q('[data-lit]'),hl=q('[data-hl]'),paper=q('[data-paper]'),t=q('.st__t'),SAY=["The purple line is only a guide. The tattoo goes over it.","Fine line: thin, light, and every wobble would show.","Black and grey: the same line, shaded with black alone.","Color: heavier outline, shading, then color on top."],R=[[20,14],[720,14],[720,650],[20,650]],nx=.8,ny=-.6,hi=720*nx+14*ny,lo=20*nx+650*ny,p=46,raf=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function cut(s,sg){var o=[];for(var i=0;i<4;i++){var a=R[i],b=R[(i+1)%4],da=(a[0]*nx+a[1]*ny-s)*sg,db=(b[0]*nx+b[1]*ny-s)*sg;if(da>=0)o.push(a);if(da*db<0){var k=da/(da-db);o.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}}return o}
function str(P){return P.map(function(a){return a[0].toFixed(1)+','+a[1].toFixed(1)}).join(' ')}
function set(v){p=Math.max(0,Math.min(100,v));r.value=p;var s=hi-(hi-lo)*p/100*1.02,O=cut(s,1),F=O.map(function(a){var d=2*(a[0]*nx+a[1]*ny-s);return [a[0]-d*nx,a[1]-d*ny]});keep.setAttribute('points',str(cut(s,-1)));off.setAttribute('points',str(O));flap.setAttribute('transform','matrix('+[1-2*nx*nx,-2*nx*ny,-2*nx*ny,1-2*ny*ny,2*s*nx,2*s*ny].join(' ')+')');shade.setAttribute('points',str(F.map(function(a){return [a[0]+9,a[1]+17]})));lit.setAttribute('points',str(F));var cx=370,cy=332,d=cx*nx+cy*ny-s,ax=cx-d*nx,ay=cy-d*ny;hl.setAttribute('x1',ax);hl.setAttribute('y1',ay);hl.setAttribute('x2',ax-150*nx);hl.setAttribute('y2',ay-150*ny);paper.style.opacity=p>88?Math.max(0,(100-p)/12):1;paper.style.display=p>99.5?'none':''}
function to(v){cancelAnimationFrame(raf);if(still)return set(v);(function f(){var n=p+(v-p)*.1;if(Math.abs(v-n)<.4)return set(v);set(n);raf=requestAnimationFrame(f)})()}
function fin(k){B.className=B.className.replace(/ ?k\d/,'')+' k'+k;B.querySelectorAll('[data-k]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.k===k)});t.textContent=SAY[k]}
r.addEventListener('input',function(){cancelAnimationFrame(raf);set(+r.value);if(p<99&&!/k0|st$/.test(B.className))fin(0);if(p>=99)t.textContent=SAY[0]});r.addEventListener('change',function(){if(p>74)to(100)});
B.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){to(100);fin(+b.dataset.k)})});
var z=q('.st__p'),d=null;z.addEventListener('pointerdown',function(e){d=[e.clientX,p];cancelAnimationFrame(raf);try{z.setPointerCapture(e.pointerId)}catch(_){}});z.addEventListener('pointermove',function(e){if(d&&Math.abs(e.clientX-d[0])>3){set(d[1]+(d[0]-e.clientX)/z.clientWidth*130);if(p<99&&!/k0|st$/.test(B.className))fin(0)}});['pointerup','pointercancel'].forEach(function(n){z.addEventListener(n,function(){if(d&&p>74&&p!==d[1])to(100);d=null})});
var w=q('input[type=text]');function nm(){var v=w.value||' ',k=Math.min(60,540/Math.max(1,v.length*.92));B.querySelectorAll('[data-name]').forEach(function(x){x.textContent=v;x.parentNode.style.fontSize=k+'px'})}w.addEventListener('input',nm);nm();set(46)})();