window.HOURS = [[["11:30","17:30"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:30","17:30"]]];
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

(function(){var R=document.querySelector('[data-room]');if(R){var P=JSON.parse(R.dataset.room),b=R.querySelector('.rm__p'),v=b.querySelector('svg'),cur=-1,L=[].slice.call(R.querySelectorAll('[data-i]'));
function place(){var w=b.clientWidth,h=b.clientHeight,f=Math.max(w/1200,h/760),p=cur<0?[w<700?430:600,w<700?420:380,1]:P[cur],s=f*(cur<0?1:1+(p[2]-1)*(w<700?.62:.8)),x=Math.min(0,Math.max(w-1200*s,w/2-p[0]*s)),y=Math.min(0,Math.max(h-760*s,h/2-p[1]*s));v.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'}
L.forEach(function(q){q.addEventListener('click',function(){cur=+q.dataset.i;L.forEach(function(z){z.setAttribute('aria-pressed',z===q)});R.querySelector('[data-n]').textContent=q.textContent;R.querySelector('[data-d]').textContent=q.dataset.t;place()})});place();addEventListener('resize',place)}
var F=document.querySelector('[data-repair]');if(F){var C=[].slice.call(F.querySelectorAll('input')),go=F.querySelector('[data-go]');function up(){var T=[];C.forEach(function(c){var g=F.querySelector('[data-w="'+c.value+'"]');if(g)g.classList.toggle('on',c.checked);if(c.checked)T.push('- '+c.dataset.t)});go.href='mailto:'+F.dataset.mail+'?subject='+encodeURIComponent(F.dataset.subject)+'&body='+encodeURIComponent('Hello,\n\nI have an old quilt I would like you to look at.\n\n'+(T.length?'What is wrong with it:\n'+T.join('\n')+'\n\n':'')+'When is a good time to bring it in?\n')}
C.forEach(function(c){c.addEventListener('change',up)});F.querySelectorAll('[data-w]').forEach(function(g){g.addEventListener('click',function(){var c=C.filter(function(z){return z.value===g.dataset.w})[0];c.checked=!c.checked;up()})});up()}})();
(function(){var H=document.querySelector('[data-loft]');if(!H)return;var O=JSON.parse(H.dataset.loft),cv=H.querySelector('canvas'),x=cv.getContext('2d'),W=1040,N=1000,E=46;
function mk(w,h){var c=document.createElement('canvas');c.width=w||W;c.height=h||N;return c}
var TB=new Float32Array(65536),sd=5,i;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}for(i=0;i<65536;i++)TB[i]=rnd();
function n2(a,b){var X=Math.floor(a),Y=Math.floor(b),u=a-X,v=b-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);var p=TB[((Y&255)<<8)|(X&255)],q=TB[((Y&255)<<8)|((X+1)&255)],r=TB[(((Y+1)&255)<<8)|(X&255)],s=TB[(((Y+1)&255)<<8)|((X+1)&255)];return p+(q-p)*u+(r-p)*v+(p-q-r+s)*u*v}
// printed cottons
function tile(k,a,b,c){var t=mk(48,48),g=t.getContext('2d'),j;g.fillStyle=a;g.fillRect(0,0,48,48);g.fillStyle=b;
 function dot(X,Y,r,f){g.fillStyle=f||b;g.beginPath();g.arc(X,Y,r,0,7);g.fill()}
 if(k==='dots')[[12,12],[36,36],[36,12],[12,36]].forEach(function(p){dot(p[0],p[1],2.6)});
 else if(k==='flower')[[12,13],[36,35]].forEach(function(p){for(j=0;j<5;j++)dot(p[0]+Math.cos(j*1.257)*5,p[1]+Math.sin(j*1.257)*5,3.6);dot(p[0],p[1],2.6,c);g.strokeStyle=b;g.lineWidth=1.6;g.beginPath();g.arc(p[0]+15,p[1]-1,7,2.2,4.6);g.stroke()});
 else if(k==='tick'){for(j=0;j<48;j+=12){g.fillRect(j,0,3,48);g.fillRect(j+5,0,1,48);g.fillRect(j+8,0,1,48)}}
 else if(k==='gingham'){g.globalAlpha=.5;for(j=0;j<48;j+=16){g.fillRect(j,0,8,48);g.fillRect(0,j,48,8)}g.globalAlpha=1}
 else if(k==='leaf'){for(j=0;j<4;j++){g.save();g.translate([10,34,12,38][j],[10,16,34,40][j]);g.rotate([.6,2.2,3.8,5.1][j]);g.beginPath();g.moveTo(-9,0);g.quadraticCurveTo(0,-7,9,0);g.quadraticCurveTo(0,7,-9,0);g.fill();g.strokeStyle=a;g.lineWidth=1.2;g.beginPath();g.moveTo(-7,0);g.lineTo(7,0);g.stroke();g.restore()}}
 return x.createPattern(t,'repeat')}
var S=250,GAP=34,ALB={},DST={};
function albedo(ci){if(ALB[ci])return ALB[ci];var C=O.c[ci],c=mk(),g=c.getContext('2d');var F={g:tile('dots',C[0],C[4],C[4]),d:tile('flower',C[1],C[0],C[3]),m:tile('leaf',C[2],C[0],C[0]),b:tile('gingham',C[3],C[0],C[0]),t:tile('tick',C[0],C[1],C[1]),s:tile('dots',C[1],C[2],C[2]),r:tile('flower',C[3],C[0],C[1])};
 g.fillStyle=F.s;g.fillRect(0,0,W,N);var P=S+GAP;
 for(var r=-1;r<5;r++)for(var q=-1;q<5;q++){var X=E+26+q*P,Y=-78+r*P,u=S/4,al=(r+q)&1,a=al?F.d:F.r,b=al?F.b:F.m,z=al?F.m:F.d;g.fillStyle=F.g;g.fillRect(X,Y,S,S);
  function tri(p){g.beginPath();g.moveTo(X+p[0]*u,Y+p[1]*u);g.lineTo(X+p[2]*u,Y+p[3]*u);g.lineTo(X+p[4]*u,Y+p[5]*u);g.fill()}
  g.fillStyle=a;[[1,1,1,0,2,1],[3,1,3,0,2,1],[1,3,1,4,2,3],[3,3,3,4,2,3],[1,1,0,1,1,2],[1,3,0,3,1,2],[3,1,4,1,3,2],[3,3,4,3,3,2]].forEach(tri);
  g.fillStyle=b;g.fillRect(X+u,Y+u,2*u,2*u);g.fillStyle=z;g.beginPath();g.moveTo(X+2*u,Y+u);g.lineTo(X+3*u,Y+2*u);g.lineTo(X+2*u,Y+3*u);g.lineTo(X+u,Y+2*u);g.fill();g.fillStyle=al?F.r:F.s;g.fillRect(X+1.5*u,Y+1.5*u,u,u);
  g.fillStyle=C[3];g.fillRect(X+S,Y+S,GAP,GAP)}
 return ALB[ci]=g.getImageData(0,0,W,N).data}
function seams(g){var P=S+GAP,u=S/4;for(var r=-1;r<5;r++)for(var q=-1;q<5;q++){var X=E+26+q*P,Y=-78+r*P;g.strokeRect(X,Y,S,S);g.strokeRect(X+u,Y+u,2*u,2*u);g.strokeRect(X+1.5*u,Y+1.5*u,u,u);[[0,1,1,1],[1,0,1,1],[3,0,3,1],[3,1,4,1],[0,3,1,3],[1,3,1,4],[3,3,4,3],[3,3,3,4],[1,0,2,1],[3,0,2,1],[1,4,2,3],[3,4,2,3],[0,1,1,2],[0,3,1,2],[4,1,3,2],[4,3,3,2],[2,1,3,2],[3,2,2,3],[2,3,1,2],[1,2,2,1]].forEach(function(p){g.beginPath();g.moveTo(X+p[0]*u,Y+p[1]*u);g.lineTo(X+p[2]*u,Y+p[3]*u);g.stroke()})}}
// one line that never crosses itself: walk round the outside of a random tree
function walk(st){var n=Math.ceil(W/st)+1,m=Math.ceil(N/st)+1,R=new Uint8Array(n*m),D=new Uint8Array(n*m),V=new Uint8Array(n*m),Q=[0];sd=77;V[0]=1;while(Q.length){var k=Q[rnd()<.75?Q.length-1:rnd()*Q.length|0],a=k%n,b=k/n|0,L=[];if(a<n-1&&!V[k+1])L.push(1);if(a>0&&!V[k-1])L.push(2);if(b<m-1&&!V[k+n])L.push(3);if(b>0&&!V[k-n])L.push(4);if(!L.length){Q.splice(Q.indexOf(k),1);continue}var g=L[rnd()*L.length|0],t=k+[0,1,-1,n,-n][g];V[t]=1;if(g===1)R[k]=1;if(g===2)R[t]=1;if(g===3)D[k]=1;if(g===4)D[t]=1;Q.push(t)}
 var w=n*2,A={};function lk(p,q){(A[p]=A[p]||[]).push(q);(A[q]=A[q]||[]).push(p)}for(b=0;b<m;b++)for(a=0;a<n;a++){k=b*n+a;var X=a*2,Y=b*2,p0=Y*w+X,p1=p0+1,p3=p0+w,p2=p3+1;if(R[k]){lk(p1,p1+1);lk(p2,p2+1)}else lk(p1,p2);if(D[k]){lk(p3,p3+w);lk(p2,p2+w)}else lk(p3,p2);if(!(a>0&&R[k-1]))lk(p0,p3);if(!(b>0&&D[k-n]))lk(p0,p1)}
 var P=[],c=0,pr=-1;do{P.push([(c%w+.5)*st/2+(TB[c&65535]-.5)*st*.22-st*.4,((c/w|0)+.5)*st/2+(TB[(c*7)&65535]-.5)*st*.22-st*.4]);var nx=A[c][0]===pr?A[c][1]:A[c][0];pr=c;c=nx}while(c!==0&&P.length<90000);return P}
var PATH={};function lines(k,g){if(k==='cross'){for(var a=-N;a<W+N;a+=88){g.beginPath();g.moveTo(a+20,0);g.lineTo(a+20+N,N);g.stroke();g.beginPath();g.moveTo(a+20,N);g.lineTo(a+20+N,0);g.stroke()}}else if(k!=='tied'){var P=PATH[k]||(PATH[k]=walk(k==='stipple'?44:98));g.beginPath();for(var i=0;i<P.length;i++){var p=P[i],q=P[(i+1)%P.length],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;if(i)g.quadraticCurveTo(p[0],p[1],mx,my);else g.moveTo(mx,my)}g.stroke()}}
function ties(){var L=[],P=S+GAP;for(var r=-1;r<5;r++)for(var q=-1;q<5;q++){var X=E+26+q*P,Y=-78+r*P;[[S/2,S/2],[S+GAP/2,S+GAP/2],[S/2,S+GAP/2],[S+GAP/2,S/2]].forEach(function(p){if(X+p[0]>E+30)L.push([X+p[0],Y+p[1]])})}return L}
function dist(draw){var c=mk(),g=c.getContext('2d');g.lineWidth=2.2;g.strokeStyle='#000';draw(g);var A=g.getImageData(0,0,W,N).data,D=new Float32Array(W*N),k,X,Y;for(k=0;k<W*N;k++)D[k]=A[k*4+3]>90?0:999;for(Y=1;Y<N;Y++)for(X=1;X<W-1;X++){k=Y*W+X;D[k]=Math.min(D[k],D[k-1]+1,D[k-W]+1,D[k-W-1]+1.414,D[k-W+1]+1.414)}for(Y=N-2;Y>=0;Y--)for(X=W-2;X>0;X--){k=Y*W+X;D[k]=Math.min(D[k],D[k+1]+1,D[k+W]+1,D[k+W+1]+1.414,D[k+W-1]+1.414)}return D}
var seam,BIG,WEAVE;function base(k){if(DST[k])return DST[k];if(!seam){seam=dist(function(g){g.lineWidth=1.6;seams(g)});BIG=new Float32Array(W*N);WEAVE=new Float32Array(W*N);for(var Y=0,q=0;Y<N;Y++)for(var X=0;X<W;X++,q++){BIG[q]=17*Math.sin(X*.0052+Y*.0088+1.1+1.3*n2(X*.004,Y*.004))+40*n2(X*.0046+7,Y*.0046);WEAVE[q]=n2(X*.055,Y*.055)*.6+n2(X*.13,Y*.13)*.4}}
 var R=k==='cross'?31:k==='meander'?25:k==='stipple'?11.5:76,D;if(k==='tied'){D=new Float32Array(W*N).fill(999);ties().forEach(function(t){for(var Y=Math.max(0,t[1]-190|0);Y<Math.min(N,t[1]+190);Y++)for(var X=Math.max(0,t[0]-190|0);X<Math.min(W,t[0]+190);X++){var e=Math.hypot(X-t[0],Y-t[1]);if(e<D[Y*W+X])D[Y*W+X]=e}})}else D=dist(function(g){lines(k,g)});
 var B=new Float32Array(W*N),j;for(j=0;j<W*N;j++){var t=Math.min(1,D[j]/R);B[j]=Math.sqrt(1-(1-t)*(1-t))*R*(k==='tied'?.5:.86)+Math.exp(-D[j]/Math.min(16,R*.5))*WEAVE[j]*Math.min(8,R*.36)-1.6*Math.exp(-seam[j]/2.6)}for(var T=0;T<2;T++){var Z=B.slice();for(j=W+1;j<W*N-W-1;j++)B[j]=(Z[j]*2+Z[j-1]+Z[j+1]+Z[j-W]+Z[j+W])/6}return DST[k]={h:B,r:R}}
var im=x.createImageData(W,N),st={s:0,c:0,b:.62},HT=new Float32Array(W*N),still;
function render(){var k=O.s[st.s],B=base(k),A=albedo(st.c),D=im.data,L=.10+st.b*1.06,X,Y,j=0,C=O.c[st.c],bind=[1,3,5].map(function(q){return parseInt(C[1].substr(q,2),16)}),edge=9+st.b*30;
 for(Y=0;Y<N;Y++){var ex=E+5*Math.sin(Y*.008)+3*Math.sin(Y*.021+1);for(X=0;X<W;X++,j++){var e=X-ex;if(e<0){HT[j]=-1;continue}var r=Math.min(1,e/edge),ro=Math.sqrt(1-(1-r)*(1-r))*edge*.9;HT[j]=BIG[j]+ro+B.h[j]*L*(e<24?e/24:1)-(Math.abs(e-22)<3?2.4*(3-Math.abs(e-22))/3:0)}}
 j=0;for(Y=0;Y<N;Y++)for(X=0;X<W;X++,j++){var q=j*4;if(HT[j]<0){var sh=0,d=0;while(d<70&&X+d<W&&HT[j+d]<0)d++;var up=(6+st.b*30);sh=d<up*1.5?.42*Math.pow(1-d/(up*1.5),1.6):0;D[q]=40;D[q+1]=26;D[q+2]=4;D[q+3]=sh*255;continue}
  var h=HT[j],a=X>0&&HT[j-1]>=0?h-HT[j-1]:h>0&&X<W-1?1.6:0,b=Y>0&&HT[j-W]>=0?h-HT[j-W]:0;var il=1/Math.sqrt(a*a+b*b+1),li=(a*.52+b*.56+.645)*il; // lit from the upper left
  var ao=.70+.30*Math.min(1,B.h[j]/(B.r*.6)),s=(.27+.93*Math.max(0,li));s=s>.94?.94+(s-.94)*.5:s;s*=(1-(1-ao)*(.35+st.b*.65));var sp=Math.pow(Math.max(0,li),14)*12*st.b,tx=(X&1^(Y&1))?1.012:.988;s*=tx;
  var e2=X-E-5*Math.sin(Y*.008)-3*Math.sin(Y*.021+1),R=A[q],G=A[q+1],Q=A[q+2];if(e2<21){R=bind[0];G=bind[1];Q=bind[2]}
  D[q]=Math.min(255,R*s*1.03+sp);D[q+1]=Math.min(255,G*s+sp);D[q+2]=Math.min(255,Q*s*.97+sp);D[q+3]=255}
 x.putImageData(im,0,0);
 // thread
 x.save();x.beginPath();x.rect(E+24,0,W,N);x.clip();x.lineCap='round';if(k==='tied'){ties().forEach(function(t,n){for(var p=0;p<2;p++){x.strokeStyle=p?C[3]:'rgba(20,10,10,.4)';x.lineWidth=4.2;[[-15,17],[13,19],[-19,6],[18,8]].forEach(function(v,m){x.beginPath();x.moveTo(t[0]+(p?0:2),t[1]+(p?0:3));x.quadraticCurveTo(t[0]+v[0]*.9,t[1]+v[1]*.2,t[0]+v[0]+TB[n*4+m]*8-4+(p?0:2),t[1]+v[1]+(p?0:3));x.stroke()});}x.fillStyle=C[3];x.beginPath();x.arc(t[0],t[1],5,0,7);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(t[0]-1.5,t[1]-1.5,1.8,0,7);x.fill()})}
 else{var sm=k==='stipple';x.setLineDash(sm?[4,2.6]:[6,3.4]);x.translate(.8,1.4);x.strokeStyle='rgba(20,16,20,.26)';x.lineWidth=sm?1.3:1.6;lines(k,x);x.translate(-.8,-1.4);x.strokeStyle='rgba(255,252,240,.92)';x.lineWidth=sm?1.3:1.7;lines(k,x)}x.setLineDash([]);x.beginPath();x.strokeStyle='rgba(255,250,235,.7)';x.restore()}
var q=0;function go(){if(!q)q=requestAnimationFrame(function(){q=0;render()})}
[['data-s','s'],['data-c','c']].forEach(function(t){var L=[].slice.call(H.querySelectorAll('['+t[0]+']'));L.forEach(function(b,i){b.addEventListener('click',function(){st[t[1]]=i;L.forEach(function(z,k){z.setAttribute('aria-pressed',k===i)});go()})})});
H.querySelector('[data-b]').addEventListener('input',function(){st.b=this.value/100;go()});go()})();