window.HOURS = [null,[["9:00","17:00"]],[["12:00","20:00"]],[["10:00","18:00"]],[["12:00","20:00"]],[["10:00","18:00"]],null];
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
(function(){var L=[{"n":"Waxing","from":4,"to":6,"what":"Your next wax","why":"Every four to six weeks keeps it even. Don’t shave in between.","p":"Brow $65, underarm $40, half leg $65"},{"n":"Brow or lash tint","from":3.5,"to":4,"what":"Your next tint","why":"Tint fades as you wash your face and leaves no line growing out.","p":"$40 each, 30 minutes"},{"n":"Lash lift","from":8,"to":8,"what":"Your next lift","why":"A lift holds for about eight weeks, and Di won’t repeat it sooner.","p":"$155, 60 minutes"},{"n":"Dermaplaning","from":4,"to":4,"what":"Your next one","why":"Can be done once a month. No downtime.","p":"$175, 60 minutes"}],M={"lit":"#f4eed6","ink":"#2e2422","ring":"#f4eed6"},cv=document.querySelector('.mo canvas'),x=cv.getContext('2d'),on=0,ago=2,cur=0,raf,NL,NS,A=[],P=[],D=Math.PI/180;
var maria=[[-16,33,17,1],[17,28,11,1],[31,8,13,1],[59,17,8,1.1],[51,-8,11,.8],[35,-15,6,.8],[-57,14,18,.85],[-48,38,12,.7],[-39,-24,7,1],[-17,-21,11,.8],[-23,-10,8,.75],[2,13,5,.6],[0,57,7,.55],[-30,58,8,.55],[25,56,7,.5]],spots=[[-11,-43,4,.7],[-20,10,4,.6],[-38,8,3,.6],[-47,24,3,.75],[61,16,1.5,.3],[-9,51,2,-.7],[16,-9,2,-.25]];
function R(i){var s=Math.sin(i*91.7+4.1)*43758.5453;return s-Math.floor(s)}
function ang(a,b,c,e){return Math.acos(Math.max(-1,Math.min(1,Math.sin(b)*Math.sin(e)+Math.cos(b)*Math.cos(e)*Math.cos(a-c))))/D}
function prep(w){NL=w<460?62:w>900?130:88;NS=220;A=[];P=[];for(var j=0;j<NL;j++){var row=[],pr=[],y0=-1+2*(j+.5)/NL,hw=Math.sqrt(1-y0*y0);for(var s=0;s<=NS;s++){var u=-1+2*s/NS,X=u*hw,bow=.13*(1-u*u)*(1-y0*y0),Y=y0+bow,z=Math.sqrt(Math.max(0,1-X*X-Y*Y)),la2=Math.asin(Math.max(-1,Math.min(1,-Y))),lo2=Math.atan2(X,z),al=1,dk=0;
for(var k=0;k<maria.length;k++){var m=maria[k],g=ang(lo2,la2,m[0]*D,m[1]*D)+Math.sin(lo2*17+k*2)*1.5+Math.sin(la2*21+k)*1.5+Math.sin((lo2-la2)*39)*.7;if(g<m[2]+6)dk=Math.max(dk,m[3]/(1+Math.exp((g-m[2])/.9)))}al-=.5*dk;
for(k=0;k<spots.length;k++){var c=spots[k];g=ang(lo2,la2,c[0]*D,c[1]*D);if(g<c[2]*8){al+=c[3]*Math.exp(-g*g/(c[2]*c[2]))*.5;if(!k&&g>2)al+=.16*Math.pow(Math.max(0,Math.cos(Math.atan2(la2-c[1]*D,lo2-c[0]*D)*5+.6)),4)*Math.exp(-g/14)}}
if(dk<.3){var cr=Math.sin(lo2*31+Math.sin(la2*19)*2)*Math.sin(la2*37+Math.sin(lo2*13)*2);if(cr>.62&&la2<.2)al-=.2*(cr-.62)*2.4}
row.push(Math.min(1.06,al));pr.push([X,Y,z,1+.13*(1-u*u)*-2*y0])}A.push(row);P.push(pr)}}
function draw(){var w=cv.clientWidth,q=Math.min(window.devicePixelRatio||1,2),W=Math.round(w*q);if(!w)return;if(cv.width!==W){cv.width=cv.height=W;prep(w)}x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,w,w);var c=w/2,r=w*(w<350?.316:.335),l=L[on],ph=Math.PI*(1-Math.min(1,cur/l.from)),lx=Math.sin(ph),lz=Math.cos(ph),gap=2*r/NL;
x.save();x.translate(c,c);x.fillStyle=M.lit;x.beginPath();x.arc(0,0,r,0,6.2832);x.fill();x.beginPath();x.arc(0,0,r,0,6.2832);x.clip();x.fillStyle=M.ink;
for(var j=0;j<NL;j++){var up=[],dn=[];for(var s=0;s<=NS;s++){var p=P[j][s],b=Math.max(0,p[0]*lx+p[2]*lz);b=Math.min(1,Math.pow(b,.5)*1.12)*A[j][s];b=Math.max(b,.13*A[j][s]);var g=gap*p[3],t=g*Math.max(.07,Math.min(.9,1.04-b*.98)),X=p[0]*r,Y=p[1]*r;up.push(X,Y-t/2);dn.push(X,Y+t/2)}x.beginPath();x.moveTo(up[0],up[1]);for(s=2;s<up.length;s+=2)x.lineTo(up[s],up[s+1]);for(s=dn.length-2;s>=0;s-=2)x.lineTo(dn[s],dn[s+1]);x.closePath();x.fill()}
x.restore();x.save();x.translate(c,c);x.strokeStyle=M.ink;x.lineWidth=w<460?1.6:2.2;x.beginPath();x.arc(0,0,r+.5,0,6.2832);x.stroke();
var a0=-Math.PI/2,per=6.2832/56,r1=r*1.13,r2=r*1.2;x.lineCap='butt';x.strokeStyle=M.ring;x.lineWidth=r*.085;x.beginPath();x.arc(0,0,(r1+r2)/2,a0+l.from*7*per-(l.to>l.from?0:per*1.6),a0+l.to*7*per+(l.to>l.from?0:l.to<8?per*1.6:0));x.stroke();
x.strokeStyle=M.ink;for(var i=0;i<56;i++){var a=a0+i*per,wk=i%7===0,past=i/7<=cur+.001;x.lineWidth=wk?2.2:past?1.8:1;x.beginPath();x.moveTo(Math.cos(a)*(wk?r1-r*.02:r1+r*.015),Math.sin(a)*(wk?r1-r*.02:r1+r*.015));x.lineTo(Math.cos(a)*(wk?r2+r*.02:r2-r*.015),Math.sin(a)*(wk?r2+r*.02:r2-r*.015));x.stroke()}
x.fillStyle=M.ink;x.textAlign='center';x.textBaseline='middle';x.font='500 '+(w<460?17:23)+'px '+getComputedStyle(document.documentElement).getPropertyValue('--fd');for(i=0;i<8;i++){a=a0+i*7*per;x.fillText(i===0?'8':String(i),Math.cos(a)*r*1.33,Math.sin(a)*r*1.33)}
x.font='500 '+(w<460?12.5:14.5)+'px '+getComputedStyle(document.documentElement).getPropertyValue('--fb');x.fillText('weeks',0,-r*1.33-(w<350?14:w<460?15:21));
a=a0+cur*7*per;var mx=Math.cos(a)*(r1+r2)/2,my=Math.sin(a)*(r1+r2)/2,mr=r*.075;x.fillStyle=M.ink;x.beginPath();x.arc(mx,my,mr,0,6.2832);x.fill();x.fillStyle=M.lit;x.beginPath();x.arc(mx,my,mr*.52,0,6.2832);x.fill();x.restore();
x.fillStyle=M.ink;for(i=0;i<22;i++){var sx=R(i)*w,sy=R(i+40)*w,dd=Math.hypot(sx-c,sy-c);if(dd<r*1.47)continue;var z=1.2+R(i+80)*2.4;x.beginPath();x.moveTo(sx,sy-z*2);x.quadraticCurveTo(sx,sy,sx+z*2,sy);x.quadraticCurveTo(sx,sy,sx,sy+z*2);x.quadraticCurveTo(sx,sy,sx-z*2,sy);x.quadraticCurveTo(sx,sy,sx,sy-z*2);x.fill()}}
function wk(n){var f=Math.floor(n),h=n-f>.01;return h?(f?f+'\u00bd':'Half a'):String(f)}
function day(off){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));n.setDate(n.getDate()+Math.round(off*7));return n.toLocaleDateString('en-US',{month:'short',day:'numeric'})}
function say(){var l=L[on],q=function(s){return document.querySelector('.mo '+s)};q('[data-ago]').textContent=ago===0?'Just now':ago===.5?'Half a week':wk(ago)+(ago===1?' week':' weeks');var a=l.from-ago,b=l.to-ago;q('[data-say]').textContent=a>0?l.what+(l.to>l.from?' falls between '+day(a)+' and '+day(b):' is due around '+day(a)):b>=0?'Full moon. Time to come back':'Past full. Any open day will do';q('[data-why]').textContent=l.why;q('[data-price]').textContent=l.p}
function go(v,now){cancelAnimationFrame(raf);if(now||matchMedia('(prefers-reduced-motion:reduce)').matches){cur=v;return draw()}var a=cur,t0;raf=requestAnimationFrame(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/900);k=1-Math.pow(1-k,3);cur=a+(v-a)*k;draw();if(k<1)raf=requestAnimationFrame(f)})}
var B=document.querySelectorAll('.mo [data-m]');B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===b)});on=i;say();go(ago,true)})});document.querySelector('.mo input').addEventListener('input',function(){ago=+this.value;say();go(ago,true)});say();go(ago);if(document.fonts)document.fonts.ready.then(function(){draw()});var W=innerWidth;addEventListener('resize',function(){if(innerWidth!==W){W=innerWidth;draw()}});
var mo=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getMonth();document.querySelectorAll('[data-mo="'+mo+'"]').forEach(function(e){e.classList.add('now')})})();