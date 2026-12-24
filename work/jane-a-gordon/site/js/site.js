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

(function(){var h=document.querySelector('[data-toss]');if(!h)return;var P=[["Look","Leap","https://janegordon.com/jewelry/decision-coin-look-leap-sterling-silver-with-diamonds/"],["Be naughty","Be nice","https://janegordon.com/jewelry/jewelry-by-inspiration/decision-coin-be-naughty-be-nice-sterling-silver-with-diamonds/"],["Work out","Pig out","https://janegordon.com/jewelry/decision-coin-work-out-pig-out-sterling-silver-with-diamonds/"],["His way","Her way","https://janegordon.com/jewelry/decision-coin-his-way-her-way-sterling-silver-with-diamonds/"],["Her way","Her way","https://janegordon.com/jewelry/decision-coin-her-way-her-way-sterling-silver-with-diamonds/"],["Gratitude","Entitlement","https://janegordon.com/jewelry/decision-coin-gratitude-entitlement-sterling-silver-with-diamonds/"]],GL=[242,106,46],c=h.querySelector('.coin'),a=h.querySelector('.cf--a'),b=h.querySelector('.cf--b'),ed=h.querySelector('.edge'),sh=h.querySelector('.shd'),gm=h.querySelector('.cd'),res=h.querySelector('[data-res]'),fb=h.querySelector('.flip'),cur=0,first=1,busy=false,side=0,N=720,R=360,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function strike(word,cv){var k=document.createElement('canvas');k.width=k.height=N;var x=k.getContext('2d',{willReadFrequently:true});function g(v){return'rgb('+v+','+v+','+v+')'}
x.fillStyle=g(96);x.fillRect(0,0,N,N);x.lineWidth=24;x.strokeStyle=g(150);x.beginPath();x.arc(R,R,343,0,7);x.stroke();x.lineWidth=7;x.strokeStyle=g(140);x.beginPath();x.arc(R,R,304,0,7);x.stroke();
var q=x.createRadialGradient(R,166,30,R,166,66);q.addColorStop(0,g(190));q.addColorStop(.5,g(165));q.addColorStop(1,g(96));x.fillStyle=q;x.beginPath();x.arc(R,166,66,0,7);x.fill();
var L=word.toUpperCase().split(' '),fs=176;x.font='700 '+fs+'px "League Spartan",Arial,sans-serif';if('letterSpacing' in x)x.letterSpacing=(word.length>8?'9px':'5px');var w=Math.max.apply(0,L.map(function(t){return x.measureText(t).width})),mx=L.length>1?430:510;fs=Math.min(fs,fs*mx/w,L.length>1?136:176);x.font='700 '+fs+'px "League Spartan",Arial,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';var lh=fs*.98,y0=400+fs*.36-(L.length-1)*lh/2+(L.length>1?16:0);
L.forEach(function(t,i){x.lineWidth=Math.max(5,fs*.064);x.strokeStyle=g(138);x.strokeText(t,R,y0+i*lh);x.fillStyle=g(48);x.fillText(t,R,y0+i*lh)});
var s=x.getImageData(0,0,N,N).data,n=N*N,H=new Float32Array(n),T=new Float32Array(n),i,X,Y,p;for(i=0;i<n;i++)H[i]=s[i*4];
var sd=7;function rn(){sd=(sd*16807)%2147483647;return sd/2147483647}var gr=new Float32Array(3721);for(i=0;i<3721;i++)gr[i]=rn();for(Y=0;Y<N;Y++)for(X=0;X<N;X++){var u=X/13,v=Y/13,iu=u|0,iv=v|0,f=u-iu,e=v-iv,o=iv*61+iu;H[Y*N+X]+=((gr[o]*(1-f)+gr[o+1]*f)*(1-e)+(gr[o+61]*(1-f)+gr[o+62]*f)*e)*7+rn()*3.500}
for(p=0;p<3;p++){for(Y=0;Y<N;Y++)for(X=1;X<N-1;X++){i=Y*N+X;T[i]=(H[i-1]+H[i]+H[i+1])/3}for(Y=1;Y<N-1;Y++)for(X=1;X<N-1;X++){i=Y*N+X;H[i]=(T[i-N]+T[i]+T[i+N])/3}}
var z=cv.getContext('2d'),im=z.createImageData(N,N),D=im.data,S=[[0,38,43,48],[.3,104,113,121],[.55,170,179,186],[.78,222,228,232],[1,255,255,255]];
for(Y=1;Y<N-1;Y++)for(X=1;X<N-1;X++){var dx=X-R,dy=Y-R,r2=dx*dx+dy*dy;if(r2>129600)continue;i=Y*N+X;var nx=(H[i-1]-H[i+1])*.075,ny=(H[i-N]-H[i+N])*.075,m=1/Math.sqrt(nx*nx+ny*ny+1),df=(-nx*.5-ny*.62+.6)*m;df=(nx*-.5+ny*-.62+.6)*m;
var sw=(dx*.72+dy*.7)/R,val=.6+(df-.6)*1.050+.1*Math.cos(sw*5.200+.5)-.09*sw;val=val<0?0:val>1?1:val;var j=0;while(j<3&&val>S[j+1][0])j++;var A=S[j],B=S[j+1],t=(val-A[0])/(B[0]-A[0]),w2=Math.max(0,Math.min(.62,ny*m*.75+.07+.1*Math.max(0,sw)))*(1-val*.35),d=i*4;
for(p=0;p<3;p++)D[d+p]=(A[p+1]+(B[p+1]-A[p+1])*t)*(1-w2)+GL[p]*(.35+val*.75)*w2;D[d+3]=255*Math.min(1,359.500-Math.sqrt(r2))}
z.putImageData(im,0,0)}
function face(s){side=s;a.hidden=!!s;b.hidden=!s}
function pick(n){cur=n;strike(P[n][0],a.querySelector('canvas'));strike(P[n][1],b.querySelector('canvas'));face(0);res.textContent=P[n][0]===P[n][1]?'Any guesses?':P[n][0]+', or '+P[n][1].toLowerCase()+'?';if(first){first=0;res.textContent="Give it a tap."}h.querySelector('[data-u]').href=P[n][2]}
function put(an,y,k){var co=Math.cos(an),s=Math.max(.035,Math.abs(co));c.style.transform='translateY('+y+'%) scale('+k+')';[a,b,gm].forEach(function(e){e.style.transform=e===gm?'none':'scaleY('+s+')'});gm.style.opacity=s;gm.style.transform='translateY('+((.5-.23)*(1-s)*c.offsetWidth)+'px) scaleY('+s+')';ed.style.transform='translateY('+(2.200+5*Math.abs(Math.sin(an)))+'%) scaleY('+s+')';a.style.filter=b.style.filter='';sh.style.transform='scale('+(1-Math.abs(y)/210)+')';sh.style.opacity=1-Math.abs(y)/80;var n=co<0?1:0;if(n!==side)face(n)}
function end(){busy=false;var w=P[cur][side];res.textContent=w+'.';fb.textContent='Flip again'}
function flip(){if(busy)return;busy=true;var to=Math.random()<.5?0:1,from=side*Math.PI,turns=(to===side?6:5),t0=0,ms=1250;res.textContent='…';if(still){face(to);end();return}
function step(t){if(!t0)t0=t;var u=Math.min(1,(t-t0)/ms),y=-4*u*(1-u)*46;put(from+turns*Math.PI*u,y,1+.0*u);if(u<1)requestAnimationFrame(step);else{put(to*Math.PI,0,1);face(to);var b0=t;(function b(t2){var q=(t2-b0)/260;if(q>=1){c.style.transform='none';end();return}c.style.transform='translateY('+(-Math.sin(q*Math.PI)*4)+'%)';requestAnimationFrame(b)})(t)}}requestAnimationFrame(step)}
c.addEventListener('click',flip);fb.addEventListener('click',flip);
h.querySelectorAll('[data-p]').forEach(function(x){x.addEventListener('click',function(){if(busy)return;h.querySelectorAll('[data-p]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});pick(+x.dataset.p);fb.textContent='Flip it'})});
var go=function(){pick(0)};document.fonts&&document.fonts.load?document.fonts.load('700 100px "League Spartan"','LOOK').then(go,go):go()})();
(function(){document.querySelectorAll('[data-say]').forEach(function(w){var B=w.querySelectorAll('button'),T=w.querySelectorAll('template'),k=w.querySelector('.sy__c');B.forEach(function(x,i){x.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});k.innerHTML=T[i].innerHTML;if(k.getBoundingClientRect().bottom>innerHeight)k.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})})});
document.querySelectorAll('[data-match]').forEach(function(m){var b=m.querySelector('button'),p=m.querySelector('p');b.addEventListener('click',function(){var on=m.classList.toggle('is-made');p.textContent=on?m.dataset.b:m.dataset.a;b.textContent=on?m.dataset.y:m.dataset.x})})})();