window.HOURS = [null,[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],null];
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
(function(){var h=document.querySelector('.hero--cn');if(!h)return;var cv=h.querySelector('canvas'),N=760,R=380,rim=["TIME INNOVATIONS","NEW YORK"],say=["Shut, it’s a gold coin with two hands, set to New York time.","Slide it. A Coin Watch is a gold coin with a very thin movement set inside.","Open: wheels, jewels and a balance, all in the thickness of a coin."],r=h.querySelector('.cn__t input'),o=h.querySelector('output'),st=h.querySelector('.cn');
function strike(){var k=document.createElement('canvas');k.width=k.height=N;var c=k.getContext('2d');function g(v){return'rgb('+v+','+v+','+v+')'}
c.fillStyle=g(60);c.fillRect(0,0,N,N);c.save();c.beginPath();c.arc(R,R,283,0,7);c.clip();var i,a,cy=470;
for(i=0;i<45;i++){a=Math.PI+(i+.5)/45*Math.PI;c.fillStyle=g(i%2?100:76);c.beginPath();c.moveTo(R,cy);var w=i%2?.028:.012;c.lineTo(R+Math.cos(a-w)*400,cy+Math.sin(a-w)*400);c.lineTo(R+Math.cos(a+w)*400,cy+Math.sin(a+w)*400);c.fill()}
c.fillStyle=g(112);c.beginPath();c.arc(R,cy,120,Math.PI,0);c.fill();
[[118,60,430],[172,46,392],[214,54,350],[262,40,404],[470,52,382],[518,44,330],[558,60,402],[612,60,440],[296,46,322],[430,48,300]].forEach(function(t,j){var x=t[0],w=t[1],y=t[2],v=124+(j*37%46);c.fillStyle=g(v);c.fillRect(x,y,w,560-y);c.fillStyle=g(v+26);c.fillRect(x+4,y-12,w-8,14);c.fillStyle=g(v-40);for(var q=x+6;q<x+w-5;q+=9)for(var p=y+12;p<556;p+=15)c.fillRect(q,p,4,8)});
function tower(){c.fillStyle=g(188);c.fillRect(342,330,76,230);c.fillRect(350,268,60,70);c.fillRect(358,226,44,50);c.fillStyle=g(214);[0,1,2,3].forEach(function(n){c.beginPath();c.moveTo(360+n*4.500,228-n*15);c.quadraticCurveTo(380,196-n*20,400-n*4.500,228-n*15);c.fill()});c.beginPath();c.moveTo(375,180);c.lineTo(380,104);c.lineTo(385,180);c.fill();c.fillStyle=g(120);for(var x=350;x<414;x+=11)c.fillRect(x,344,4.500,214);for(x=358;x<404;x+=11)c.fillRect(x,276,4.500,58)}tower();
c.fillStyle=g(84);c.fillRect(60,560,640,130);c.strokeStyle=g(140);c.lineWidth=4;for(i=0;i<9;i++){c.beginPath();for(var x=60;x<720;x+=6)c.lineTo(x,574+i*12+Math.sin(x/(17+i*2.500)+i*2)*3.200);c.stroke()}c.fillStyle=g(170);c.fillRect(60,554,640,8);c.restore();
c.strokeStyle=g(150);c.lineWidth=5;c.beginPath();c.arc(R,R,286,0,7);c.stroke();
function ring(t,mid,flip){c.font='700 40px Cinzel, Georgia, serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=g(214);var ws=[].map.call(t,function(q){return(c.measureText(q).width+5)/318}),s=ws.reduce(function(a,b){return a+b},0),p=mid+(flip?s/2:-s/2);[].forEach.call(t,function(q,j){p+=(flip?-1:1)*ws[j]/2;c.save();c.translate(R+Math.cos(p)*318,R+Math.sin(p)*318);c.rotate(p+(flip?-Math.PI/2:Math.PI/2));c.fillText(q,0,2);c.restore();p+=(flip?-1:1)*ws[j]/2});return s/2}
var a1=ring(rim[0],-Math.PI/2,0),a2=ring(rim[1],Math.PI/2,1);
function star(x,y,rr){c.beginPath();for(var n=0;n<10;n++){var q=n*.6283-1.5708,l=n%2?rr*.42:rr;c.lineTo(x+Math.cos(q)*l,y+Math.sin(q)*l)}c.fill()}c.fillStyle=g(205);[1,-1].forEach(function(s){var from=a1+.1,to=Math.PI-a2-.1,n=Math.max(1,Math.floor((to-from)/.155));for(var j=0;j<=n;j++){var p=-Math.PI/2+s*(from+(to-from)*(j+.5)/(n+1));star(R+Math.cos(p)*318,R+Math.sin(p)*318,14)}});
c.fillStyle=g(175);for(i=0;i<120;i++){a=i/120*6.2832;c.beginPath();c.arc(R+Math.cos(a)*353,R+Math.sin(a)*353,6,0,7);c.fill()}c.strokeStyle=g(238);c.lineWidth=17;c.beginPath();c.arc(R,R,370,0,7);c.stroke();
var src=c.getImageData(0,0,N,N).data,H=new Float32Array(N*N),T=new Float32Array(N*N);for(i=0;i<N*N;i++)H[i]=src[i*4];
for(var pass=0;pass<3;pass++){var x,y;for(y=0;y<N;y++)for(x=1;x<N-1;x++){i=y*N+x;T[i]=(H[i-1]+H[i]+H[i+1])/3}for(y=1;y<N-1;y++)for(x=1;x<N-1;x++){i=y*N+x;H[i]=(T[i-N]+T[i]+T[i+N])/3}}return H}
var H=null,S=[[0,58,32,4],[.28,128,78,14],[.52,196,138,40],[.72,236,186,84],[.88,253,226,146],[1,255,250,222]];
function light(){if(!H)return;var c=cv.getContext('2d'),im=c.createImageData(N,N),D=im.data,t=+r.value/100,la=-2.250-t*.5,lx=Math.cos(la)*.74,ly=Math.sin(la)*.74,lz=.67,x,y,i;
for(y=1;y<N-1;y++)for(x=1;x<N-1;x++){i=y*N+x;var X=x-R,Y=y-R,q=X*X+Y*Y;if(q>144400)continue;var nx=(H[i-1]-H[i+1])*.05,ny=(H[i-N]-H[i+N])*.05,m=1/Math.sqrt(nx*nx+ny*ny+1),df=(nx*lx+ny*ly+lz)*m,an=Math.atan2(Y,X),cw=Math.cos(an-la-.35),lu=Math.pow(Math.abs(cw),9)*Math.min(1,Math.sqrt(q)/170);
var v=.14+df*.62+lu*.16+(H[i]-90)*.0006-(X*lx+Y*ly)*-.00016;var sp=Math.max(0,df-.86)*3.200;v+=sp;v+=((x*73856093^y*19349663)&15)/15*.02;v=v<0?0:v>1?1:v;var n=0;while(n<4&&v>S[n+1][0])n++;var A=S[n],B=S[n+1],f=(v-A[0])/(B[0]-A[0]),j=i*4;D[j]=A[1]+(B[1]-A[1])*f;D[j+1]=A[2]+(B[2]-A[2])*f;D[j+2]=A[3]+(B[3]-A[3])*f;D[j+3]=255*Math.min(1,Math.max(0,379.500-Math.sqrt(q)))}c.putImageData(im,0,0)}
var hh=h.querySelector('[data-hh]'),mh=h.querySelector('[data-mh]');function tick(){var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()),q={};p.forEach(function(x){q[x.type]=+x.value});var m=q.minute,ho=q.hour%12+m/60;hh.setAttribute('transform','rotate('+ho*30+' 380 380)');mh.setAttribute('transform','rotate('+m*6+' 380 380)')}tick();setInterval(tick,15000);
var raf=0;function up(){st.style.setProperty('--o',r.value/100);var t=+r.value;o.textContent=t<8?say[0]:t<70?say[1]:say[2];if(!raf)raf=requestAnimationFrame(function(){raf=0;light()})}r.addEventListener('input',up);
var go=function(){H=strike();up()};(document.fonts&&document.fonts.load?document.fonts.load('700 40px Cinzel').then(go,go):go())})();
(function(){document.querySelectorAll('[data-wks]').forEach(function(w){var n=w.dataset.wks.split(',').map(Number),i=w.querySelector('input'),t=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));function p(x){return(x<10?'0':'')+x}i.value=t.getFullYear()+'-'+p(t.getMonth()+1)+'-'+p(t.getDate());function s(d,k){var q=new Date(d.getTime());q.setDate(q.getDate()+7*k);return q.toLocaleDateString('en-US',{month:'long',day:'numeric'})}function up(){var v=i.value.split('-').map(Number);if(v.length<3||!v[0])return;var d=new Date(v[0],v[1]-1,v[2]);w.querySelector('[data-a]').textContent=s(d,n[0]);w.querySelector('[data-b]').textContent=s(d,n[1])}i.addEventListener('input',up);up()})})();