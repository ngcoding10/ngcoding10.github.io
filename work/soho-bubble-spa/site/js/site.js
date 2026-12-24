window.HOURS = [[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]]];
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
(function(){var b=[].slice.call(document.querySelectorAll('[data-bb]')),c=[].slice.call(document.querySelectorAll('[data-bbc]'));
function film(cv,seed){var S=Math.round(Math.min(cv.clientWidth*(Math.min(window.devicePixelRatio||1,2)),420))||200;if(cv.width===S&&cv.done)return;cv.done=1;cv.width=cv.height=S;var g=cv.getContext('2d'),im=g.createImageData(S,S),D=im.data,L=[640,540,455],i,x,y,k;
for(y=0;y<S;y++)for(x=0;x<S;x++){var u=(x+.5)/S*2-1,w=(y+.5)/S*2-1,q=u*u+w*w;if(q>=1)continue;var r=Math.sqrt(q),n=Math.sqrt(1-q),edge=Math.min(1,(1-r)*S*.42);
var s1=Math.sin(u*2.1+w*3.2+seed)+.6*Math.sin(u*5.3-w*2.4+seed*2.1+1.6*Math.sin(w*3+seed)),t=330+230*w+62*s1,co=Math.sqrt(1-q/1.77),f=.10+.90*Math.pow(1-n,1.9),o=[0,0,0];
for(k=0;k<3;k++)o[k]=Math.pow(Math.sin(2*Math.PI*1.33*t*co/L[k]),2);
var m=(o[0]+o[1]+o[2])/3;for(k=0;k<3;k++)o[k]=Math.max(0,Math.min(1,m+(o[k]-m)*1.5));
var A=f*(.45+.55*m)*1.05,R=o[0],G=o[1],B=o[2];
function win(rx,ry,rz,p){var a=Math.atan2(rx,rz),e=Math.asin(Math.max(-1,Math.min(1,ry)));var W=function(v,l,h){return Math.max(0,Math.min(1,Math.min(v-l,h-v)*26))};var z=W(a,-1.42,-.62)*W(e,-1.02,-.34);z*=1-.9*Math.max(0,1-Math.abs(a+1.02)*30)-0;z*=1-.9*Math.max(0,1-Math.abs(e+.68)*30);return Math.max(0,z)*p}
var h=win(2*n*u,2*n*w,2*n*n-1,.92)+win(-2.1*n*u,-2.1*n*w,2*n*n-1,.34);h=Math.min(1,h);
A=A+(1-A)*h;R=R+(1-R)*h;G=G+(1-G)*h;B=B+(1-B)*h;var rim=Math.max(0,1-Math.abs(r-.975)*42)*.5;A=Math.min(1,A+rim);R+=rim*(1-R);G+=rim*(1-G);B+=rim*(1-B);
i=(y*S+x)*4;D[i]=R*255;D[i+1]=G*255;D[i+2]=B*255;D[i+3]=Math.min(1,A)*edge*255}g.putImageData(im,0,0)}
function all(){b.forEach(function(x,i){film(x.querySelector('canvas'),i*1.9+.6)})}all();var tm;window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(all,200)});
b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i);y.classList.remove('pop')});void x.offsetWidth;x.classList.add('pop');c.forEach(function(p,k){p.hidden=k!==i})})});
document.querySelectorAll('[data-bbgo]').forEach(function(a){a.addEventListener('click',function(){var t=document.querySelectorAll('[data-menu] [data-tab]')[a.dataset.bbgo];if(t)t.click()})});
document.querySelectorAll('[data-ln]').forEach(function(r){var B=r.querySelectorAll('[data-lni]');B.forEach(function(x,i){x.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});r.querySelectorAll('[data-p]').forEach(function(p){p.textContent=p.dataset.p.split('|')[i]})})})});})();