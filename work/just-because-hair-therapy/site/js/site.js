window.HOURS = [[["11:00","17:00"]],null,null,[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]]];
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
(function(){var H=["#150c0d","#3a2422","#b98a72"],TN=["#8a3b1c","#d08a3e","#5b1f24"],L=[["straight","it moves"],["coils","it’s mine"],["braids","I slept in"],["locs","I’m patient"],["color","I felt like it"]],TD={"open":"it’s {d}","shut":"it’s nearly {n}"},cur=0,cv=document.querySelector('.bw canvas'),T=6.28318530718;
if(TD&&window.HOURS){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay(),D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],e=document.querySelector('.hero h1 span+span'),i=n;if(!HOURS[n])while(!HOURS[i%7])i++;if(e)e.textContent=(HOURS[n]?TD.open:TD.shut).replace('{d}',D[n]).replace('{n}',D[i%7])}
function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}function mix(a,b,t){t=Math.max(0,Math.min(1,t));a=rgb(a);b=rgb(b);return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join()+')'}
function R(i){var s=Math.sin(i*127.1+9.3)*43758.5453;return s-Math.floor(s)}
function B(p,t){var n=(p.length-2)/6|0,k=Math.min(n-1,Math.floor(t*n)),f=t*n-k,o=k*6,g=1-f;return[g*g*g*p[o]+3*g*g*f*p[o+2]+3*g*f*f*p[o+4]+f*f*f*p[o+6],g*g*g*p[o+1]+3*g*g*f*p[o+3]+3*g*f*f*p[o+5]+f*f*f*p[o+7]]}
function lerp(a,b,u){return a.map(function(v,i){return v+(b[i]-v)*u})}
/* outlines, inner and outer edge, right side; the left side is a mirror with small changes */
var OUT=[.015,-.045,.10,-.21,.27,-.335,.385,-.27,.475,-.215,.47,-.02,.375,.075,.27,.165,.11,.10,.015,.045],INN=[.01,-.01,.10,-.075,.21,-.135,.295,-.125,.355,-.115,.36,-.045,.29,-.012,.22,.02,.09,.02,.01,.012];
var TO=[.03,.03,.10,.12,.17,.20,.19,.33,.20,.40,.245,.45,.29,.50],TI=[-.015,.04,.02,.14,.045,.23,.045,.33,.05,.41,.075,.46,.10,.53];
function draw(){var W=cv.clientWidth,Hh=cv.clientHeight,q=Math.min(window.devicePixelRatio||1,2),k=L[cur][0];if(!W)return;cv.width=Math.round(W*q);cv.height=Math.round(Hh*q);var x=cv.getContext('2d');x.setTransform(q,0,0,q,0,0);var S=W*.98,cx=W*.49,cy=Hh*.40;x.lineCap='round';x.lineJoin='round';
var G={straight:0,color:0,coils:12,braids:6,locs:7}[k];
function sheet(pos,N,len,light,seed,tail,dim){/* pos(u,s) in S units, len in S units */
var P=70+Math.round(len*(k==='coils'?460:k==='braids'?120:40)),bk={},add=function(c,w,z,a,b){var K=z+'|'+w+'|'+c;(bk[K]=bk[K]||[]).push(a[0],a[1],b[0],b[1])};
for(var i=0;i<N;i++){var u0=(i+.5)/N,r1=R(i+seed),r2=R(i*3+seed+1),g=Math.floor(u0*G),v=G?u0*G-g-.5:0,gg=R(g*5+seed+2),end=tail?(G?.93+.07*gg-(1-Math.min(1,Math.abs(v)*1.2))*0-.03*r1:.95+.05*Math.sin(u0*9+seed)-.10*r1*r1):1,prev=null;
for(var s=0;s<=P;s++){var t=s/P*end,l=t*len,open=Math.min(1,t/.12)*(tail?1:Math.min(1,(1-t)/.12)),u=u0,tt=t,sh=light(t,u0),z=1,ph=gg*T;
if(k==='straight'||k==='color'){u=u0+Math.sin(l*16+r1*5)*.008*open;sh+=(r2-.5)*.42}
else if(k==='coils'){var lam=.030+.010*gg,a=l*T/lam+ph+v*1.1+(r1-.5)*.7,am=(.40+.16*r2)*Math.max(.25,open);u=(g+.5+(R(g*3+seed+Math.floor(l*9))-.5)*.0+v*.42+Math.sin(a)*am)/G+Math.sin(l*21+g*2.4)*.012*open;tt=t+Math.cos(a)*lam*.36/len*open;var dp=Math.sin(a+.7);sh=sh*.5+.06+dp*.40+(r2-.5)*.22+(1-Math.abs(v)*2)*.05;z=dp>.1?1:0;if(u>.97||u<.03)sh-=.12}
else if(k==='braids'){var st=i%3,a=l*T/.066+ph+st*T/3,taper=1-.25*t*(tail?1:0);u=(g+.5+(Math.sin(a)*.27+((i*7%11)/11-.5)*.30)*taper*Math.max(.35,open))/G;sh=sh*.62+Math.cos(a)*.42-Math.abs((i*7%11)/11-.5)*.55+.06;z=Math.cos(a)>.05?1:0;if(tail&&t>end-.05){u=(g+.5+v*(.5+((t-end+.05)/.05)*.7))/G;sh+=.1}}
else if(k==='locs'){var lump=.84+.1*Math.sin(l*58+gg*20)+.07*Math.sin(l*131+g*7);u=(g+.5+v*.86*lump)/G;sh=sh*.62+.40-Math.pow(Math.abs(v+.12)*2,2)*.78+(R(s*.37+g*31+Math.floor(v*7))-.5)*.36+Math.sin(l*190+v*5+g)*.08}
u=Math.max(-.03,Math.min(1.03,u));var p=pos(u,Math.max(0,Math.min(1,tt)));p=[cx+p[0]*S,cy+p[1]*S];if(prev){sh=Math.max(0,Math.min(1,sh-(dim||0)));var lv=Math.round(sh*7),c;if(k==='color'){var tn=TN[Math.floor(R(Math.floor(u0*17)+seed*2)*TN.length)];c=lv<2?mix(H[0],tn,.45+lv*.2):lv<5?mix(H[1],tn,.55+lv*.1):mix(tn,'#ffe2b0',(lv-4)*.17)}else c=lv<4?mix(H[0],H[1],lv/3.2):mix(H[1],H[2],(lv-3)/4.2);add(c,k==='locs'?2:lv>4?1:0,z,prev,p)}prev=p}}
Object.keys(bk).sort().forEach(function(K){var m=K.split('|'),a=bk[K];x.strokeStyle=m[2];x.lineWidth=S/600*(k==='coils'?[1.75,1.25,2][m[1]]:[2.3,1.5,3.1][m[1]]);x.beginPath();for(var i=0;i<a.length;i+=4){x.moveTo(a[i],a[i+1]);x.lineTo(a[i+2],a[i+3])}x.stroke()})}
function area(f,c,blur,oy){x.save();if(blur){x.shadowColor='rgba(88,16,40,.5)';x.shadowBlur=blur*S*q;x.shadowOffsetY=(oy||0)*S*q}x.fillStyle=c;x.beginPath();f();x.fill(blur?'nonzero':'evenodd');x.restore()}
function trace(p,m,rev){for(var i=0;i<=60;i++){var b=B(p,rev?1-i/60:i/60);x[i||rev?'lineTo':'moveTo'](cx+m*b[0]*S,cy+b[1]*S)}}
var full=k==='coils'?1.045:1;function side(m,o){return function(u,s){var p=B(lerp(INN,OUT,u*full),s);return[m*p[0]*(o||1),p[1]*(m<0?.97:1)+(m<0?-.006*Math.sin(s*3):0)]}}
function tailf(m,a){return function(u,s){var p=B(lerp(TI,TO,u),s);return[m*p[0]*a,p[1]*(m<0?.92:1)]}}
var tl=function(s,u){return .16+.62*Math.exp(-Math.pow((s-.36-.05*u)/.12,2))+.4*Math.exp(-Math.pow((s-.8)/.1,2))-(s<.1?(.1-s)*3:0)-Math.pow(Math.abs(u-.55)*1.5,3)*.3},ll=function(s,u){return .13+.78*Math.exp(-Math.pow((s-.29-.03*u)/.085,2))+.42*Math.exp(-Math.pow((s-.70+.03*u)/.075,2))+.12*Math.exp(-Math.pow((s-.5)/.06,2))-(s<.09?(.09-s)*4:s>.9?(s-.9)*4:0)-(u<.14?(.14-u)*1.6:0)-(u>.92?(u-.92)*2:0)};
var N=W<520?.62:1;
[-1,1].forEach(function(m){var f=tailf(m,m<0?1.12:.95);area(function(){for(var i=0;i<=40;i++){var p=f(1,i/40*.93);x[i?'lineTo':'moveTo'](cx+p[0]*S,cy+p[1]*S)}for(i=40;i>=0;i--){p=f(0,i/40*.93);x.lineTo(cx+p[0]*S,cy+p[1]*S)}x.closePath()},G&&k!=='coils'?'rgba(60,20,30,.01)':H[0],.018,.012);sheet(f,Math.round((k==='locs'?190:k==='coils'?190:210)*N),.56,tl,m<0?11:47,true)});
[-1,1].forEach(function(m){area(function(){trace(OUT,m);x.closePath()},H[0],.03,.016);x.save();x.beginPath();trace(lerp(INN,OUT,.2),m);x.closePath();x.clip();for(var i=0;i<130;i++){var u=(i+.5)/130,a=B(INN,.12+u*.38),b=B(INN,.88-u*.38);x.strokeStyle=mix(H[0],H[1],.1+R(i+m)*.7*(u*.9+.1));x.lineWidth=S/600*2.4;x.beginPath();x.moveTo(cx+m*(a[0]-.01)*S,cy+(a[1]-.02)*S);x.quadraticCurveTo(cx+m*((a[0]+b[0])/2+.035)*S,cy+(a[1]+b[1])/2*S,cx+m*(b[0]-.01)*S,cy+(b[1]+.02)*S);x.stroke()}var g=x.createRadialGradient(cx+m*.1*S,cy-.03*S,0,cx+m*.18*S,cy-.04*S,.22*S);g.addColorStop(0,'rgba(10,3,5,.95)');g.addColorStop(1,'rgba(10,3,5,.25)');x.fillStyle=g;x.fillRect(cx-S,cy-S,2*S,2*S);x.restore();
sheet(side(m),Math.round((k==='locs'?250:k==='coils'?300:300)*N),1.22,ll,m<0?3:71,false)});
if(k==='coils')[-1,1].forEach(function(m){for(var i=0;i<(W<520?70:120);i++){var s=.1+.8*R(i*2+m),p=B(OUT,s),o=B(OUT,s+.01),nx=(o[1]-p[1]),ny=-(o[0]-p[0]),nl=Math.hypot(nx,ny)||1,rr=.007+.008*R(i+90),tn=T*(1.1+R(i+7)*.9);nx/=nl;ny/=nl;x.strokeStyle=mix(H[0],H[1],R(i+33)*1.1);x.lineWidth=S/600*1.5;x.beginPath();for(var j=0;j<=26;j++){var a=j/26*tn+R(i)*T,g=j/26,dx=Math.cos(a)*rr*(1-g*.4),dy=Math.sin(a)*rr*(1-g*.4),X=p[0]+nx*(-.012+.026*g)+dx,Y=p[1]+ny*(-.012+.026*g)+dy;x[j?'lineTo':'moveTo'](cx+m*X*S,cy+Y*S)}x.stroke()}[TO,TI].forEach(function(E,z){for(i=0;i<(W<520?22:40);i++){var s=.12+.8*R(i*2+m+z*50),p=B(E,s),rr=.006+.007*R(i+190+z),sd=z?-1:1;x.strokeStyle=mix(H[0],H[1],R(i+3));x.beginPath();for(j=0;j<=24;j++){a=R(i)*T+j/24*T*1.4;g=j/24;x[j?'lineTo':'moveTo'](cx+m*(p[0]*(m<0?1.12:.95)+sd*(-.01+.022*g)+Math.cos(a)*rr)*S,cy+(p[1]*(m<0?.92:1)+Math.sin(a)*rr)*S)}x.stroke()}})});
/* the knot */
var kw=.066,kh=.098;area(function(){x.ellipse(cx,cy+.004*S,(kw+.004)*S,(kh+.002)*S,.04,0,T)},H[0],.03,.012);var kf=function(u,s){var a=(s-.5)*2,w=kw*(1-.34*Math.pow(Math.abs(a),2.2));return[(u*2-1)*w+.012*a*(1-a*a),a*kh*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u*2-1),2.6)*.32))]},sv=G;x.save();x.beginPath();x.ellipse(cx,cy+.002*S,(kw+.005)*S,(kh+.003)*S,0,0,T);x.clip();G=G?Math.max(3,Math.round(G*.5)):0;sheet(kf,Math.round(120*N),.24,function(s,u){return .12+.8*Math.exp(-Math.pow((s-.4)/.13,2))-Math.pow(Math.abs(u-.45)*1.9,2)*.42-(s<.1?(.1-s)*4:s>.88?(s-.88)*4:0)},131,false);G=sv;x.restore();
/* string to the tag */
var tg=document.querySelector('.bw__t'),tx=tg.offsetLeft+17,ty=tg.offsetTop+tg.offsetHeight/2;x.save();x.shadowColor='rgba(60,10,30,.4)';x.shadowBlur=3*q;x.shadowOffsetY=2*q;x.strokeStyle='#fffaf0';x.lineWidth=Math.max(1.6,S/340);x.beginPath();x.moveTo(cx+.03*S,cy+.085*S);x.bezierCurveTo(cx+.02*S,cy+.2*S,tx-.05*S,ty-.09*S,tx+6,ty+1);x.stroke();x.restore()}
var Bt=document.querySelectorAll('.bw [data-w]'),TX=document.querySelectorAll('.bw__s p');Bt.forEach(function(b,i){b.addEventListener('click',function(){Bt.forEach(function(y){y.setAttribute('aria-pressed',y===b)});TX.forEach(function(p,k){p.hidden=k!==i});cur=i;document.querySelector('[data-tag]').textContent=L[i][1];draw()})});draw();if(document.fonts)document.fonts.ready.then(draw);var W0=innerWidth;addEventListener('resize',function(){if(innerWidth!==W0){W0=innerWidth;draw()}})})();