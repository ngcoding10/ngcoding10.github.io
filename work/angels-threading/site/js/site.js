window.HOURS = [[["10:30","18:00"]],[["9:30","19:00"]],[["9:30","19:00"]],[["9:30","19:00"]],[["9:30","19:00"]],[["9:30","19:00"]],[["9:30","19:00"]]];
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

function Q1VW(cv,o){var c=cv.getContext('2d'),W,H,D,F,skin=document.createElement('canvas'),st={s:.6,shape:1},seed=7;function R(){seed=(seed*16807)%2147483647;return seed/2147483647}
function g(d,w){return Math.exp(-d*d/(w*w))}function mix(a,b,t){return a+(b-a)*t}function sm(a,b,x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
// the middle of the brow from the nose (t=0) to the tail (t=1)
function mid(t){var a=1-t,x=a*a*a*.222+3*a*a*t*.085+3*a*t*t*-.10+t*t*t*-.292,y=a*a*a*.128+3*a*a*t*.182+3*a*t*t*.262+t*t*t*.112;return[x,y]}
function thick(t){return(.0385+.012*Math.sin(Math.PI*Math.min(1,t*1.25)))*(1-.76*Math.pow(sm(.45,1.04,t),1.15))}
function ht(x,y){var dx=x-.345,n=sm(.34,-.44,y),h=-.62*dx*dx-.34*Math.pow(Math.max(0,.18-x),2)-.10*(y-.2)*(y-.2);
 h+=mix(.042,.150,n)*g(dx,mix(.080,.104,n))*(1-sm(-.40,-.62,y));
 var t=(.222-x)/.514,b=t<0?.128+.10*(x-.222):t>1?.112-1.2*(-.292-x):0;if(t>=0&&t<=1)b=mid(t)[1];h+=.040*g(y-b+.012,.066)*sm(-.42,-.22,x)*(1-.35*sm(.12,.33,x));
 h-=.022*g(y-.060,.046)*g(x-.02,.19);h-=.032*g(x-.205,.066)*g(y-.012,.085);
 var ex=x/.190,ey=(y+.012)/(y>-.012?.100:.096),r=ex*ex+ey*ey;h+=.060*Math.pow(Math.max(0,1-r),1.05);h+=.010*g(Math.sqrt(r)-1.24,.10)*sm(0,-.08,y);h-=.010*g(Math.sqrt(r)-1.50,.14)*sm(0,-.10,y);
 h+=.075*g(x+.10,.22)*g(y+.46,.20);return h}
var ramp=o.ramp.map(function(q){q=parseInt(q.slice(1),16);return[q>>16,q>>8&255,q&255]});
function paint(){var k=F[2],n=Math.max(150,Math.min(380,Math.round(W/3.2))),q=W/n,m=Math.ceil(H/q)+1;skin.width=n;skin.height=m;var X=skin.getContext('2d'),I=X.createImageData(n,m),d=I.data,e=.0032,L=[-.40,.62,.675];for(var j=0;j<m;j++)for(var i=0;i<n;i++){var x=(i*q+q/2-F[0])/k,y=-(j*q+q/2-F[1])/k,h=ht(x,y),a=(ht(x+e,y)-h)/e,b=(ht(x,y+e)-h)/e,l=Math.sqrt(a*a+b*b+1),v=(-a*L[0]-b*L[1]+L[2])/l,sp=Math.pow(Math.max(0,(-a*-.22-b*.36+.907)/l),26)*.20;v=Math.max(0,Math.min(1,(v-.08)/.92))*.93+sp;v=Math.max(0,Math.min(.9999,v))*(ramp.length-1);var A=ramp[v|0],B=ramp[(v|0)+1]||A,f=v-(v|0)+(((i*7+j*13)%16)/16-.5)*.06,z=4*(j*n+i);d[z]=mix(A[0],B[0],f);d[z+1]=mix(A[1],B[1],f);d[z+2]=mix(A[2],B[2],f);d[z+3]=255*(o.edge?o.edge(i/n,j/m):1)}X.putImageData(I,0,0)}
// every hair: root, way it lies, length, weight; u = place along the brow, v = across it (-1 lower edge, 1 upper edge)
var hairs=[];(function(){var i,N=1180;for(i=0;i<N;i++){var u=Math.pow(R(),.93),v=R()*2-1,p=mid(u),p2=mid(u+.01),tx=p2[0]-p[0],ty=p2[1]-p[1],l=Math.hypot(tx,ty);tx/=l;ty/=l;var th=thick(u)*1.28,px=p[0]+ty*v*th*-1*-1,py=p[1]-tx*v*th;
 var lift=mix(1.25,.30,sm(0,.42,u))-.42*v*sm(.12,.5,u)-.12*sm(.7,1,u)+(R()-.5)*.22,co=Math.cos(-lift),si=Math.sin(-lift),L=(mix(.052,.078,sm(0,.35,u))*(1-.42*sm(.6,1,u)))*(.78+.4*R());hairs.push([px,py,tx*co-ty*si,tx*si+ty*co,L,.7+.6*R(),u,v,0,R()])}
 // strays: on the lid side, above, and between the brows
 for(i=0;i<150;i++){var z=R(),x,y,a;if(z<.55){u=.12+.86*R();p=mid(u);y=p[1]-thick(u)*1.3-.004-.052*Math.pow(R(),1.3)*(1-.4*u);x=p[0]+(R()-.5)*.02;a=2.85-.5*u+(R()-.5)*.7}else if(z<.80){u=.1+.8*R();p=mid(u);y=p[1]+thick(u)*1.3+.002+.030*R()*R();x=p[0];a=3.0+(R()-.5)*.7}else{x=.235+.15*R();y=.105+.085*R();a=1.75+(R()-.5)*1.1}hairs.push([x,y,Math.cos(a),Math.sin(a),.022+.024*R(),.45+.35*R(),0,0,1,R()])}hairs.sort(function(a,b){return a[1]-b[1]})})();
function keep(h,k){if(h[8])return 0;var u=h[6],v=h[7],a=g(u-.60,.20),lo,hi;if(k===0){lo=-.90;hi=.92}else if(k===1){lo=-.66+.30*a;hi=.66+.16*a}else if(k===2){lo=-.72+.98*a;hi=.40+.60*a}else{lo=-.90+.16*sm(.7,1,u);hi=.64-.82*g(u-.56,.26)}return v>lo&&v<hi}
function px(x){return F[0]+x*F[2]}function py(y){return F[1]-y*F[2]}function sx(s){return .43-.80*s}
function hair(h,al,up){var k=F[2],x=px(h[0]),y=py(h[1])-(up||0),L=h[4]*k,dx=h[2]*L,dy=-h[3]*L,b=(h[9]-.5)*.10-.07,w=Math.max(.7,k*.0021*h[5]);c.globalAlpha=al;c.lineWidth=w*1.25;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dx*.32-dy*b,y+dy*.32+dx*b,x+dx*.62-dy*b*.8,y+dy*.62+dx*b*.8);c.stroke();c.lineWidth=w*.62;c.beginPath();c.moveTo(x+dx*.5-dy*b*.9,y+dy*.5+dx*b*.9);c.quadraticCurveTo(x+dx*.78-dy*b*.6,y+dy*.78+dx*b*.6,x+dx,y+dy);c.stroke()}
function curve(P,w,col,al){c.globalAlpha=al==null?1:al;c.strokeStyle=col;c.lineWidth=w;c.beginPath();P.forEach(function(p,i){i?c.quadraticCurveTo(px(p[0]),py(p[1]),px(p[2]),py(p[3])):c.moveTo(px(p[0]),py(p[1]))});c.stroke()}
function draw(){var k=F[2],i;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.lineCap='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.globalAlpha=1;c.drawImage(skin,0,0,W,skin.height*W/skin.width);
 // the crease of the lid, then the lashes
 // crease: a thin crescent that follows the top of the lid and fades into the skin at both ends
 [[.0,.020,.16],[.0,.011,.34],[.001,.0045,.75]].forEach(function(q){c.globalAlpha=q[2];c.fillStyle=o.line;c.beginPath();c.moveTo(px(.176),py(.004));c.bezierCurveTo(px(.125),py(.098+q[0]),px(-.075),py(.128+q[0]),px(-.196),py(.004));c.bezierCurveTo(px(-.075),py(.128+q[0]-q[1]),px(.125),py(.098+q[0]-q[1]),px(.176),py(.004));c.fill()});
 curve([[.168,-.030],[.03,-.128,-.168,-.040]],k*.0085,o.ink,1);
 c.strokeStyle=o.ink;for(i=0;i<34;i++){var t=(i+.35+.3*Math.sin(i*7))/34,a=1-t,x=a*a*.166+2*a*t*.03+t*t*-.170,y=a*a*-.031+2*a*t*-.128+t*t*-.040,s=(t-.36),L=(.036+.050*Math.sin(Math.PI*Math.min(1,.12+t*.88)))*(.86+.2*Math.sin(i*3.7)),dx=-s*1.15*L-.012*t,dy=-L*(1-.42*Math.abs(s));c.globalAlpha=1;c.fillStyle=o.ink;var hw=k*.0046,ax=px(x),ay=py(y),bx=px(x+dx*.30),by=py(y+dy*.80),ex=px(x+dx*1.12),ey=py(y+dy*.98);c.beginPath();c.moveTo(ax-hw,ay-1);c.quadraticCurveTo(bx-hw*.9,by,ex,ey);c.quadraticCurveTo(bx+hw*.9,by,ax+hw,ay-1);c.fill()}
 // the brow
 var X=sx(st.s);c.strokeStyle=o.hair;for(i=0;i<hairs.length;i++){var h=hairs[i],q=keep(h,st.shape),r=h[0]-X;if(q)hair(h,.92);else if(r<0)hair(h,h[8]?.88:.92);else if(r<.045)hair(h,.8*(1-r/.045),r*k*.55)}
 if(st.s<=0||st.s>=1){c.globalAlpha=1;return}
 // the thread: two strands from above, twisted where they meet the skin, two strands down
 var tx=px(X),T=py(mid(Math.max(0,Math.min(1,(.222-X)/.514)))[1]),ha=k*.082,sp=k*.050,am=k*.0085,top=T-ha,bot=T+ha,lw=Math.max(1.6,k*.0046);
 function str(sg,off,col,w,al){c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(tx+sg*sp*(T+30)/(T+30)*Math.min(1.6,(top+20)/(k*.17))+off,-20);c.lineTo(tx+off,top);for(var y=0;y<=48;y++){c.lineTo(tx+off+sg*am*Math.sin(y/48*Math.PI*6),top+(bot-top)*y/48)}c.lineTo(tx-sg*-1*sp*Math.min(2.2,(H-bot)/(k*.17))+off,H+20);c.stroke()}
 str(1,k*.013,o.shade,lw*1.5,.30);str(-1,k*.013,o.shade,lw*1.5,.30);str(1,0,o.thread2,lw*1.25,1);str(1,-lw*.18,o.thread,lw*.8,1);str(-1,0,o.thread2,lw*1.25,1);str(-1,-lw*.18,o.thread,lw*.8,1);c.globalAlpha=1}
function size(){W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;D=Math.min(2,window.devicePixelRatio||1);cv.width=W*D;cv.height=H*D;F=o.fit(W,H);paint();draw()}
size();return{set:function(p){for(var a in p)st[a]=p[a];draw()},size:size,st:st,x:function(s){return px(sx(s))},at:function(x){return(.43-(x-F[0])/F[2])/.80},fit:function(){return F}}}
(function(){var box=document.querySelector('.q1zw__c');if(!box)return;var cv=box.querySelector('canvas'),r=document.getElementById('q1zw'),bs=[].slice.call(document.querySelectorAll('.q1zw__s button')),b=box.querySelector('.b'),a=box.querySelector('.a'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var B=Q1VW(cv,{ramp:["#2f8177","#5aab9f","#8ccabe","#b9e2d8","#d3f0e7","#f1fdf9"],ink:'#1a1412',hair:'#221713',line:'#1f5f58',shade:'#0d4a44',thread:'#ff4f96',thread2:'#a80f49',fit:function(w,h){if(w<880)return[w*.525,h*.665,Math.min(w/.79,h/.60)];var L=(w-Math.min(1180,w-40))/2,x0=L+452,k=Math.min(h*1.52,(w-x0)/.70);return[x0+k*.315+Math.max(0,(w-x0-k*.70)/2),h*.61,k]}});
function lab(){var x=B.x(B.st.s),g=innerWidth<900?44:78,w=box.clientWidth;b.style.left=x-g+'px';a.style.left=x+g+'px';b.hidden=B.st.s>=.99||x-g<60;a.hidden=B.st.s<=.01||x+g>w-50}
function go(s){B.set({s:s});lab()}
r.addEventListener('input',function(){cancelAnimationFrame(q);go(r.value/100)});
bs.forEach(function(e,i){e.addEventListener('click',function(){bs.forEach(function(o){o.setAttribute('aria-pressed',o===e)});B.st.shape=i;if(still){go(B.st.s<.3?1:B.st.s)}else pull(0,1,1300)})});
var q=0;function pull(from,to,ms){cancelAnimationFrame(q);var t0=performance.now();(function f(t){var e=Math.max(0,Math.min(1,(t-t0)/ms));e=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;var s=from+(to-from)*e;r.value=Math.round(s*100);go(s);if(e<1)q=requestAnimationFrame(f)})(t0)}
B.st.s=.56;go(.56);if(!still)pull(0,.56,1500);
var held=0;cv.addEventListener('pointerdown',function(e){held=1;cancelAnimationFrame(q);cv.setPointerCapture(e.pointerId);mv(e)});function mv(e){if(!held)return;var s=Math.max(0,Math.min(1,B.at(e.clientX-cv.getBoundingClientRect().left)));r.value=Math.round(s*100);go(s)}cv.addEventListener('pointermove',mv);['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){held=0})});
var W=innerWidth;addEventListener('resize',function(){if(innerWidth===W&&innerWidth<900)return;W=innerWidth;B.size();lab()})})();