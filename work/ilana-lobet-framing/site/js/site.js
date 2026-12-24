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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
var SD2Frame=(function(){
function hs(x,y){var s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vn(x,y){var X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y;a=a*a*(3-2*a);b=b*b*(3-2*b);var p=hs(X,Y),q=hs(X+1,Y),r=hs(X,Y+1),s=hs(X+1,Y+1);return p+(q-p)*a+(r-p)*b+(p-q-r+s)*a*b}
function fb(x,y){return vn(x,y)*.55+vn(x*2.1+7,y*2.1+3)*.3+vn(x*4.3+1,y*4.3+9)*.15}
var FIN={
 gold:{pts:[[0,.35],[.04,.62],[.1,.66],[.13,.5],[.17,.5],[.2,.72],[.3,.96],[.4,1],[.5,.9],[.6,.55],[.68,.36],[.78,.32],[.8,.42],[.93,.42],[.96,.3],[1,.12]],dep:.62,b:[196,142,44],s:[66,30,8],l:[255,241,190],met:1,bole:[150,58,30],orn:'bead',leaf:1},
 whitegold:{pts:[[0,.8],[.04,1],[.13,1],[.17,.86],[.3,.5],[.46,.26],[.62,.16],[.78,.16],[.81,.34],[.92,.36],[1,.12]],dep:.6,b:[205,199,182],s:[62,56,47],l:[255,254,246],met:1,bole:[116,84,66],leaf:1},
 black:{pts:[[0,.25],[.04,.45],[.14,.5],[.17,.36],[.24,.4],[.56,.86],[.62,1],[.72,1],[.76,.78],[.8,.6],[.92,.55],[1,.3]],dep:.6,b:[38,35,33],s:[8,7,7],l:[236,232,226],met:.35,orn:'ripple'},
 walnut:{pts:[[0,.1],[.05,.3],[.12,.34],[.18,.42],[.4,.72],[.56,.96],[.68,1],[.8,.94],[.86,.7],[.9,.5],[.96,.48],[1,.3]],dep:.52,b:[112,68,38],s:[34,18,9],l:[255,222,184],met:.1,wood:1},
 maple:{pts:[[0,.6],[.04,.95],[.1,1],[.86,.88],[.94,.8],[1,.5]],dep:.42,b:[222,190,144],s:[104,74,42],l:[255,250,238],met:.05,wood:.5},
 red:{pts:[[0,.1],[.06,.42],[.16,.7],[.32,.93],[.5,1],[.68,.93],[.84,.7],[.94,.42],[1,.1]],dep:.52,b:[142,30,24],s:[42,6,5],l:[255,226,214],met:.18}};
function lut(P){var a=new Float32Array(514),i,k=0;for(i=0;i<514;i++){var t=i/512;while(k<P.length-2&&P[k+1][0]<t)k++;var u=(t-P[k][0])/(P[k+1][0]-P[k][0]||1);a[i]=P[k][1]+(P[k+1][1]-P[k][1])*Math.min(1,u)}
 var b=a.slice();for(var r=0;r<3;r++){for(i=4;i<509;i++){b[i]=(a[i-4]+a[i-2]+a[i]+a[i+2]+a[i+4])/5}a=b.slice()}return a}
function path(c,P){c.beginPath();P.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath()}
return function(cv,W,H,o){
 var dpr=o.scale||1,c=cv.getContext('2d',{willReadFrequently:true});cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 var z=o.fit||[1,0,0],P=o.poly.map(function(q){return[q[0]*z[0]+z[1],q[1]*z[0]+z[2]]}),F=FIN[o.fin]||FIN.gold,R=o.rail,n=P.length,i,x,y;
 if(o.shadow!==false){c.save();c.shadowColor='rgba(38,30,24,.42)';c.shadowBlur=46*dpr;c.shadowOffsetX=24*dpr;c.shadowOffsetY=34*dpr;c.fillStyle='#3a332c';path(c,P);c.fill();c.shadowColor='rgba(28,22,18,.5)';c.shadowBlur=9*dpr;c.shadowOffsetX=5*dpr;c.shadowOffsetY=7*dpr;c.fill();c.restore()}
 c.save();path(c,P);c.clip();c.fillStyle='rgb('+(o.mount||[236,231,220])+')';c.fillRect(0,0,W,H);if(o.draw){c.translate(z[1],z[2]);c.scale(z[0],z[0]);o.draw(c)}c.restore();
 var w=cv.width,h=cv.height,B=(R+46)*dpr,rr=R*dpr,N=w*h,D=new Float32Array(N).fill(1e9),DX=new Float32Array(N),DY=new Float32Array(N),U=new Float32Array(N);
 var m=document.createElement('canvas');m.width=w;m.height=h;var mc=m.getContext('2d',{willReadFrequently:true});mc.setTransform(dpr,0,0,dpr,0,0);mc.fillStyle='#000';path(mc,P);mc.fill();var MA=mc.getImageData(0,0,w,h).data;
 var ar=0;for(i=0;i<n;i++){var a=P[i],b=P[(i+1)%n];ar+=a[0]*b[1]-b[0]*a[1]}var sg=ar>0?1:-1,sn=[],vv=[],cs=o.sharp==null?.88:o.sharp,len=0,LN=[],rf=[];
 for(i=0;i<n;i++){a=P[i];b=P[(i+1)%n];var ex=b[0]-a[0],ey=b[1]-a[1],L=Math.hypot(ex,ey)||1;sn.push([-ey/L*sg,ex/L*sg,L])}
 for(i=0;i<n;i++){var p0=sn[(i+n-1)%n],p1=sn[i],sm=p0[0]*p1[0]+p0[1]*p1[1]>cs;var q=[p0[0]+p1[0],p0[1]+p1[1]],ql=Math.hypot(q[0],q[1])||1;vv.push(sm?[q[0]/ql,q[1]/ql]:null);rf.push((p0[0]*p1[1]-p0[1]*p1[0])*sg<0)}
 for(i=0;i<n;i++){a=P[i];b=P[(i+1)%n];var s=sn[i],na=vv[i]||s,nb=vv[(i+1)%n]||s,ax=a[0]*dpr,ay=a[1]*dpr,bx=b[0]*dpr,by=b[1]*dpr;ex=bx-ax;ey=by-ay;var LL=ex*ex+ey*ey||1;
  var x0=Math.max(0,Math.floor(Math.min(ax,bx)-B)),x1=Math.min(w-1,Math.ceil(Math.max(ax,bx)+B)),y0=Math.max(0,Math.floor(Math.min(ay,by)-B)),y1=Math.min(h-1,Math.ceil(Math.max(ay,by)+B));
  for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){var k=y*w+x;if(!MA[k*4+3])continue;var px=x+.5-ax,py=y+.5-ay,t=(px*ex+py*ey)/LL;if((t<0&&!vv[i]&&rf[i])||(t>1&&!vv[(i+1)%n]&&rf[(i+1)%n]))continue;t=t<0?0:t>1?1:t;var qx=px-t*ex,qy=py-t*ey,d=qx*qx+qy*qy;if(d<D[k]){D[k]=d;DX[k]=na[0]+(nb[0]-na[0])*t;DY[k]=na[1]+(nb[1]-na[1])*t;U[k]=len+t*s[2]}}
  LN.push(len);len+=s[2]}
 for(i=0;i<n;i++)if(!vv[i]&&rf[i]){var v0=P[i],s0=sn[(i+n-1)%n],s1=sn[i],vx=v0[0]*dpr,vy=v0[1]*dpr,e0=[s0[1]*sg,-s0[0]*sg],e1=[s1[1]*sg,-s1[0]*sg],BB=B*1.5;
  for(y=Math.max(0,Math.floor(vy-BB));y<=Math.min(h-1,vy+BB);y++)for(x=Math.max(0,Math.floor(vx-BB));x<=Math.min(w-1,vx+BB);x++){k=y*w+x;if(!MA[k*4+3])continue;px=x+.5-vx;py=y+.5-vy;var a0=px*e0[0]+py*e0[1],a1=px*e1[0]+py*e1[1];if(a0<0||a1>0)continue;
   var d0=px*s0[0]+py*s0[1],d1=px*s1[0]+py*s1[1],f0=d0>d1;d=f0?d0:d1;if(d<0)d=0;d*=d;if(d<D[k]){D[k]=d;DX[k]=f0?s0[0]:s1[0];DY[k]=f0?s0[1]:s1[1];U[k]=LN[i]+(f0?a0:a1)/dpr}}}
 var T=lut(F.pts),dep=F.dep*rr,im=c.getImageData(0,0,w,h),Q=im.data,lx=-.46,ly=-.62,lz=.635,hx=lx,hy=ly,hz=lz+1,hl=Math.hypot(hx,hy,hz);hx/=hl;hy/=hl;hz/=hl;
 var nb2=Math.max(8,Math.round(len/(R*.17))),per=len/nb2,rp=len/Math.max(8,Math.round(len/(R*.2)));
 function hf(t,u){t=t<0?0:t>1?1:t;var f=t*512,j=f|0,v=T[j]+(T[j+1]-T[j])*(f-j);
  if(F.orn==='bead'){var e=(t-.865)/.062,g=((u/per)%1+1)%1-.5,z=1-e*e-g*g*4.2;if(z>0)v+=.3*Math.sqrt(z)}
  else if(F.orn==='ripple'){if(t>.24&&t<.58)v+=.05*Math.sin(u/rp*6.2832);else if(t>.8&&t<.92)v+=.045*Math.sin(u/rp*6.2832+3.1)}
  return v}
 for(var k=0;k<N;k++){var al=MA[k*4+3];if(!al||D[k]>B*B)continue;d=Math.sqrt(D[k]);var r=k*4,ll=Math.hypot(DX[k],DY[k])||1,dx=DX[k]/ll,dy=DY[k]/ll;
  if(d>rr-.8){var face=-(dx*lx+dy*ly);/* +1 where the rail stands between lamp and picture */
   var reach=(6+30*Math.max(0,face))*dpr,sh=1-(d-rr)/reach;if(sh>0){sh=sh*sh*(3-2*sh);var mu=1-(.16+.44*Math.max(0,face))*sh;Q[r]*=mu;Q[r+1]*=mu;Q[r+2]*=mu*1.01}}
  if(d<rr+.8){t=d/rr;var u=U[k],e=.012,h0=hf(t,u),ht=(hf(t+e,u)-hf(t-e,u))/(2*e)*F.dep,hu=(hf(t,u+.6)-hf(t,u-.6))/1.2*dep/dpr,X=k%w,Y=(k/w)|0;
   var wear=0;if(o.wear){var f1=fb(X*.011+3,Y*.011),f2=fb(X*.045,Y*.045+20);wear=(f1*.68+f2*.32+(1-Math.abs(t-.38)*1.1)*.1+(t<.12?.06:0))*1.0-.565;var cut=wear>0;if(cut){var g2=fb(X*.09,Y*.09);h0-=.3*Math.min(1,wear*22);ht+= (fb((X+2)*.07,Y*.07)-fb((X-2)*.07,Y*.07))*3.2;hu*=wear>.05?0:.5;ht*=.75}}
   var nx=-ht*dx+hu*dy,ny=-ht*dy-hu*dx,nz=1,q2=1/Math.sqrt(nx*nx+ny*ny+1);nx*=q2;ny*=q2;nz=q2;
   var df=nx*lx+ny*ly+nz*lz;df=df<0?0:df;var sp=nx*hx+ny*hy+nz*hz;sp=sp<0?0:sp;var ao=.58+.42*Math.min(1,Math.max(0,h0));
   var b0=F.b[0],b1=F.b[1],b2=F.b[2],me=F.met,gl;
   if(F.wood){var g=fb(u*.018+vn(u*.004,2)*3,d/dpr*.32+u*.002)*.62+vn(u*.09,d/dpr*1.5)*.38,gm=1+(g-.5)*.62*F.wood;b0*=gm;b1*=gm*(1+(g-.5)*.06);b2*=gm}
   if(F.leaf){var lp=((u+vn(d*.1,u*.02)*6)%74)/74,mo=fb(X/dpr*.035,Y/dpr*.035),lf=lp<.03?.9:1,rub=Math.max(0,h0-.86)*2.2*Math.max(0,mo-.42)*2.4;rub=Math.min(.62,rub);b0=(b0*(.9+mo*.2))*lf*(1-rub)+F.bole[0]*rub;b1=(b1*(.9+mo*.2))*lf*(1-rub)+F.bole[1]*rub;b2=(b2*(.9+mo*.2))*lf*(1-rub)+F.bole[2]*rub}
   if(wear>0){if(wear>.075){b0=150;b1=112;b2=72;var wg=.8+.4*vn(u*.03,d*.3);b0*=wg;b1*=wg;b2*=wg;me=0}else if(wear>.014){var gs=.92+.12*fb(X*.12,Y*.12);b0=232*gs;b1=226*gs;b2=212*gs;me=0}else{b0=F.bole?F.bole[0]:120;b1=F.bole?F.bole[1]:60;b2=F.bole?F.bole[2]:40;me=.1}}
   /* metal gets a soft sky and a dark floor to mirror; wood and paint take the lamp */
   var ry=2*nz*ny,rx=2*nz*nx,sky=.5-.5*(ry*.74+rx*.5);sky=sky<0?0:sky>1?1:sky;sky=sky*sky*(3-2*sky);
   var lit=(.24+.92*df)*(1-me)+(.1+1.18*sky)*me;lit*=ao;gl=Math.pow(sp,me>.5?22:38)*(me>.5?.72:me>.2?.55:.16+me*1.5);if(wear>.014)gl=0;
   var lo=lit<.62?1-lit/.62:0,r0=b0*Math.min(1.25,lit*1.12)*(1-lo)+F.s[0]*lo*(.6+lit),r1=b1*Math.min(1.25,lit*1.12)*(1-lo)+F.s[1]*lo*(.6+lit),r2=b2*Math.min(1.25,lit*1.12)*(1-lo)+F.s[2]*lo*(.6+lit);
   if(me>.5&&lit>.9){var hi=Math.min(1,(lit-.9)*1.5);r0+=(F.l[0]-r0)*hi*.6;r1+=(F.l[1]-r1)*hi*.6;r2+=(F.l[2]-r2)*hi*.6}
   r0+=(F.l[0]-r0)*gl;r1+=(F.l[1]-r1)*gl;r2+=(F.l[2]-r2)*gl;
   var cr=Math.max(0,1-Math.abs(d-rr)/(1.6*dpr))*.0,ed=Math.min(1,Math.max(0,(rr+.8-d)/1.6)),AA=al/255*ed;
   var und=o.shadow===false?0:1;if(al<255&&!und){Q[r]=r0;Q[r+1]=r1;Q[r+2]=r2;Q[r+3]=al}else{Q[r]+=(r0-Q[r])*AA;Q[r+1]+=(r1-Q[r+1])*AA;Q[r+2]+=(r2-Q[r+2])*AA}}}
 c.putImageData(im,0,0)}})();
var SD2Things=(function(){
function arc(cx,cy,rx,ry,a0,a1,n){var r=[],i;for(i=0;i<=n;i++){var a=(a0+(a1-a0)*i/n)*Math.PI/180;r.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return r}
function hull(p){p=p.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});function hf(q){var h=[];q.forEach(function(c){while(h.length>1){var a=h[h.length-2],b=h[h.length-1];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<=0)h.pop();else break}h.push(c)});h.pop();return h}return hf(p).concat(hf(p.slice().reverse()))}
/* even steps round a closed line, then a few rounds of softening */
function relax(p,m,k){var L=[0],i,j=0;for(i=0;i<p.length;i++){var b=p[(i+1)%p.length];L.push(L[i]+Math.hypot(b[0]-p[i][0],b[1]-p[i][1]))}var T=L[L.length-1],o=[];for(i=0;i<m;i++){var d=T*i/m;while(L[j+1]<d)j++;var a=p[j%p.length];b=p[(j+1)%p.length];var t=(d-L[j])/(L[j+1]-L[j]||1);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
 while(k-->0)o=o.map(function(q,i){var a=o[(i+m-1)%m],b=o[(i+1)%m];return[(a[0]+2*q[0]+b[0])/4,(a[1]+2*q[1]+b[1])/4]});return o}
function rd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function P(c,pts,close){c.beginPath();pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});if(close)c.closePath()}
function soft(c,col,b,x,y,fn){c.save();c.shadowColor=col;var k=c.getTransform().a;c.shadowBlur=b*k;c.shadowOffsetX=x*k;c.shadowOffsetY=y*k;fn();c.restore()}
/* rounds a drawn outline: each corner within radius r */
function round(p,r,n){var o=[],m=p.length;for(var i=0;i<m;i++){var a=p[(i+m-1)%m],b=p[i],d=p[(i+1)%m],R=b[2]!=null?b[2]:r;if(!R){o.push([b[0],b[1]]);continue}var u=[a[0]-b[0],a[1]-b[1]],v=[d[0]-b[0],d[1]-b[1]],ul=Math.hypot(u[0],u[1]),vl=Math.hypot(v[0],v[1]),q=Math.min(R,ul*.48,vl*.48);u=[b[0]+u[0]/ul*q,b[1]+u[1]/ul*q];v=[b[0]+v[0]/vl*q,b[1]+v[1]/vl*q];for(var k=0;k<=n;k++){var t=k/n;o.push([(1-t)*(1-t)*u[0]+2*t*(1-t)*b[0]+t*t*v[0],(1-t)*(1-t)*u[1]+2*t*(1-t)*b[1]+t*t*v[1]])}}return o}
var T={};T.relax=relax;T.hull=hull;
/* a paper fan, opened flat: pleats, sticks and a painted branch */
(function(){var cx=450,cy=612,R=430,r=176,A0=199,A1=341,n=26,o=hull(arc(cx,cy,R+88,R+88,A0-9,A1+9,72).concat(arc(cx,cy+16,96,96,0,360,72)));
T.fan={fit:[.77,92,76],mount:[52,62,74],poly:o,draw:function(c){var i,a=function(i){return(A0+(A1-A0)*i/n)*Math.PI/180},p=function(i,q){return[cx+Math.cos(a(i))*q,cy+Math.sin(a(i))*q]};
 soft(c,'rgba(8,10,14,.6)',18,9,12,function(){c.fillStyle='#e9dcc0';P(c,arc(cx,cy,R,R,A0,A1,50).concat(arc(cx,cy,r,r,A1,A0,30)),1);c.fill()});
 for(i=0;i<n;i+=2){soft(c,'rgba(8,10,14,.5)',5,3,4,function(){var q0=p(i+.55,r+20),q1=p(i+1.45,r+20),e=a(i+1);P(c,[[cx+Math.cos(e-1.57)*7,cy+Math.sin(e-1.57)*7],q0,q1,[cx+Math.cos(e+1.57)*7,cy+Math.sin(e+1.57)*7]],1);var g=c.createLinearGradient(q0[0],q0[1],q1[0],q1[1]);g.addColorStop(0,'#5a3018');g.addColorStop(.4,'#9b6335');g.addColorStop(1,'#4a2612');c.fillStyle=g;c.fill()})}
 c.save();P(c,arc(cx,cy,R,R,A0,A1,50).concat(arc(cx,cy,r,r,A1,A0,30)),1);c.clip();var g=c.createRadialGradient(cx,cy,r,cx,cy,R);g.addColorStop(0,'#f3e8cf');g.addColorStop(.62,'#ecd9b2');g.addColorStop(1,'#d9b97e');c.fillStyle=g;c.fillRect(0,0,900,760);
 /* gold band, moon, branch */
 c.strokeStyle='#b98a35';c.lineWidth=7;c.beginPath();c.arc(cx,cy,R-13,0,7);c.stroke();c.lineWidth=2;c.beginPath();c.arc(cx,cy,R-26,0,7);c.stroke();
 c.fillStyle='#c4442f';c.beginPath();c.arc(616,306,52,0,7);c.fill();
 var rn=rd(41);function br(x,y,an,l,w){if(w<1.2)return;var x2=x+Math.cos(an)*l,y2=y+Math.sin(an)*l,mx=(x+x2)/2+(rn()-.5)*16,my=(y+y2)/2+(rn()-.5)*16;c.strokeStyle='#33241d';c.lineCap='round';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,x2,y2);c.stroke();br(x2,y2,an+(rn()-.5)*.5,l*.86,w*.78);if(rn()>.34)br(mx,my,an+(rn()>.5?1:-1)*(.5+rn()*.5),l*.62,w*.5);if(w<8)fl(x2,y2,8+rn()*6)}
 function fl(x,y,s){for(var j=0;j<5;j++){var e=j*1.2566+x;c.fillStyle=j%2?'#fbf3ee':'#f0cfc9';c.beginPath();c.arc(x+Math.cos(e)*s*.72,y+Math.sin(e)*s*.72,s*.62,0,7);c.fill()}c.fillStyle='#b8402f';c.beginPath();c.arc(x,y,s*.3,0,7);c.fill()}
 br(66,470,-.52,104,17);br(150,520,-.2,62,8);
 for(i=0;i<n;i++){var q=p(i,r),q1=p(i,R),q2=p(i+1,R),q3=p(i+1,r);P(c,[q,q1,q2,q3],1);var e=a(i+.5),li=(i%2?1:-1)*(-Math.sin(e)*-.46+Math.cos(e)*-.62);c.fillStyle=li>0?'rgba(255,250,235,'+(.12+li*.34)+')':'rgba(60,34,14,'+(.12-li*.42)+')';c.fill();c.strokeStyle='rgba(70,44,20,.28)';c.lineWidth=1;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q1[0],q1[1]);c.stroke()}
 c.restore();c.fillStyle='#d8b25a';c.beginPath();c.arc(cx,cy,10,0,7);c.fill();c.fillStyle='rgba(60,30,8,.55)';c.beginPath();c.arc(cx+2,cy+2,5,0,7);c.fill()}}})();
/* a canoe paddle */
(function(){function hw(x){/* half width along x 70..830 */if(x<92)return 34*Math.sqrt(Math.max(0,1-Math.pow((92-x)/22,2)));if(x<132)return 34-20*Math.pow((x-92)/40,1.4);if(x<470)return 14;if(x>=812)return 0;var t=(x-470)/342;if(t<.62)return 14+60*Math.pow(Math.sin(1.5708*t/.62),1.7);return 74*Math.sqrt(Math.max(0,1-Math.pow((t-.62)/.38,2.3)))}
 var up=[],i,x;for(x=70;x<=812;x+=4)up.push([x,hw(x)]);var top=up.map(function(p){return[p[0],380-p[1]]}),bot=up.slice().reverse().map(function(p){return[p[0],380+p[1]]}),sil=top.concat(bot);
 /* the frame keeps clear of the paddle and gives it slow curves */
 function ow(x){var s=0,w=0;for(var k=-90;k<=90;k+=10){var g=Math.exp(-k*k/3400),z=x+k;s+=g*(z<70||z>812?0:hw(z));w+=g}return 108+Math.max(s/w,0)*.98}
 var f=[];for(x=66;x<=760;x+=8)f.push([x,380-ow(x)]);var eR=ow(760),eL=ow(66);f=f.concat(arc(760,380,138,eR,-90,90,40).slice(1,-1));var g=[];for(x=760;x>=66;x-=8)g.push([x,380+ow(x)]);f=f.concat(g).concat(arc(66,380,86,eL,90,270,30).slice(1,-1));
T.paddle={fit:[.9,28,40],mount:[222,214,198],poly:relax(f,150,5),draw:function(c){soft(c,'rgba(40,26,14,.55)',16,9,14,function(){P(c,sil,1);c.fillStyle='#b9854a';c.fill()});c.save();P(c,sil,1);c.clip();var g=c.createLinearGradient(0,300,0,470);g.addColorStop(0,'#e4b878');g.addColorStop(.45,'#c78f50');g.addColorStop(1,'#8a5527');c.fillStyle=g;c.fillRect(0,0,900,760);
 var rn=rd(9);for(i=0;i<70;i++){var y=300+rn()*160;c.strokeStyle='rgba(84,44,16,'+(.1+rn()*.2)+')';c.lineWidth=.8+rn()*1.6;c.beginPath();c.moveTo(60,y);for(x=60;x<840;x+=40)c.lineTo(x,380+(y-380)*(x>540?1:.6)+Math.sin(x*.012+y)*3);c.stroke()}
 c.fillStyle='#8c231d';c.fillRect(690,280,150,200);c.fillStyle='#f1e8d6';c.fillRect(668,280,13,200);c.fillRect(640,280,6,200);c.fillStyle='#8c231d';c.fillRect(214,340,34,80);c.fillRect(258,340,8,80);
 rn=rd(77);for(i=0;i<46;i++){c.strokeStyle='rgba(243,226,196,'+(.25+rn()*.4)+')';c.lineWidth=.8+rn()*2;x=700+rn()*130;y=320+rn()*120;c.beginPath();c.moveTo(x,y);c.lineTo(x+6+rn()*24,y+(rn()-.5)*7);c.stroke()}
 g=c.createLinearGradient(0,300,0,462);g.addColorStop(0,'rgba(255,246,224,.55)');g.addColorStop(.3,'rgba(255,240,210,.05)');g.addColorStop(.6,'rgba(50,24,8,0)');g.addColorStop(1,'rgba(40,18,6,.5)');c.fillStyle=g;c.fillRect(530,280,310,200);g=c.createLinearGradient(0,362,0,398);g.addColorStop(0,'rgba(255,246,224,.5)');g.addColorStop(.4,'rgba(255,240,210,0)');g.addColorStop(1,'rgba(40,18,6,.6)');c.fillStyle=g;c.fillRect(60,340,470,80);
 c.strokeStyle='rgba(60,28,10,.35)';c.lineWidth=2;c.beginPath();c.moveTo(540,380);c.quadraticCurveTo(640,377,800,380);c.stroke();c.restore();
 [[330],[610]].forEach(function(q){var X=q[0];c.fillStyle='rgba(30,20,12,.35)';c.fillRect(X+4,352,12,62);g=c.createLinearGradient(X,0,X+12,0);g.addColorStop(0,'#f0d28a');g.addColorStop(1,'#8d6322');c.fillStyle=g;c.fillRect(X,350,12,60)})}}})();
/* a kimono, back view, dyed with waves */
(function(){var L=128,Ri=772,b0=300,b1=600,y0=128,sl=372,yb=648;
T.kimono={fit:[.92,36,40],mount:[231,223,207],poly:[[L-76,y0-104],[Ri+76,y0-104],[Ri+76,sl+76],[b1+76,sl+76],[b1+76,yb+74],[b0-76,yb+74],[b0-76,sl+76],[L-76,sl+76]],draw:function(c){var sil=[[L,y0+6],[410,y0-2],[490,y0-2],[Ri,y0+6],[Ri-3,sl-20],[Ri-22,sl],[b1+34,sl],[b1+14,sl-18],[b1+6,250],[b1+4,yb],[b0-4,yb],[b0-6,250],[b0-14,sl-18],[b0-34,sl],[L+22,sl],[L+3,sl-20]];
 soft(c,'rgba(40,30,20,.5)',18,8,12,function(){P(c,sil,1);c.fillStyle='#24406b';c.fill()});c.save();P(c,sil,1);c.clip();var g=c.createLinearGradient(0,y0,0,yb);g.addColorStop(0,'#1e3357');g.addColorStop(.5,'#2c5080');g.addColorStop(1,'#4c86ac');c.fillStyle=g;c.fillRect(0,0,900,760);
 function wave(x,y,s,al){c.save();c.beginPath();c.arc(x,y,s,Math.PI,0);c.closePath();c.fillStyle='rgba(33,66,110,'+al+')';c.fill();c.strokeStyle='rgba(240,238,226,'+al+')';for(var k=0;k<4;k++){c.lineWidth=k?2:2.8;c.beginPath();c.arc(x,y,s*(1-k*.24)-1.500,Math.PI,0);c.stroke()}c.restore()}
 for(var r=0;r<13;r++)for(var i=0;i<16;i++){var x=276+i*46+(r%2?23:0)-23,y=452+r*18+(x-450)*-.12;if(x>720)continue;wave(x,y,24,1)}
 for(r=0;r<5;r++)for(i=0;i<20;i++){x=100+i*46+(r%2?23:0)-23;y=318+r*18-(x-450)*.05;if(x>b0-10&&x<b1+14)continue;wave(x,y,24,1)}
 var rn=rd(5);c.strokeStyle='#e9e2d0';c.lineWidth=3;[[250,220],[652,196],[470,300],[398,392]].forEach(function(q,j){for(i=0;i<3;i++){x=q[0]+i*26;y=q[1]+(i%2)*13-j;c.beginPath();c.moveTo(x-15,y-5);c.quadraticCurveTo(x-6,y-13,x,y);c.quadraticCurveTo(x+6,y-13,x+15,y-5);c.stroke()}});
 c.fillStyle='#c4442f';c.beginPath();c.arc(560,246,27,0,7);c.fill();
 /* seams and folds */
 c.strokeStyle='rgba(10,18,36,.55)';c.lineWidth=2;[[450,y0+16,450,yb],[b0-6,y0,b0-8,sl],[b1+6,y0,b1+8,sl]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke()});
 [[330,70],[392,40],[520,60],[572,40],[190,60],[242,30],[668,50],[724,40]].forEach(function(q){g=c.createLinearGradient(q[0]-q[1]/2,0,q[0]+q[1]/2,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.35,'rgba(255,255,255,.13)');g.addColorStop(.6,'rgba(6,12,30,.2)');g.addColorStop(1,'rgba(6,12,30,0)');c.fillStyle=g;c.fillRect(q[0]-q[1]/2,y0,q[1],560)});
 c.restore();P(c,[[404,y0-4],[424,y0-20],[476,y0-20],[496,y0-4],[478,y0+16],[422,y0+16]],1);c.fillStyle='#f0ead9';c.fill();c.strokeStyle='rgba(60,50,40,.5)';c.lineWidth=1.5;c.stroke();P(c,[[418,y0+2],[482,y0+2],[474,y0+16],[426,y0+16]],1);c.fillStyle='#1b2f50';c.fill();
 c.fillStyle='#7d5a34';c.fillRect(L-34,y0+30,30,9);c.fillRect(Ri+4,y0+30,30,9)}}})();
/* a nautilus, sawn in half */
(function(){var cx=383,cy=322,a=8.4,b=.1738,t0=3.0,t1=t0+Math.PI*2*2.92,rot=2.62;function pt(t,k){var r=a*Math.exp(b*t)*(k||1);return[cx+Math.cos(-t+rot)*r,cy+Math.sin(-t+rot)*r]}
 var egg=[];for(var i=0;i<96;i++){var e=i/96*Math.PI*2,q=1+.1*Math.cos(e-.4);egg.push([446+Math.cos(e)*352*q,396+Math.sin(e)*300*(1+.05*Math.sin(e))])}
T.shell={mount:[38,40,44],poly:egg,draw:function(c){var o=[],n=260,k;for(k=0;k<=n;k++)o.push(pt(t0+(t1-t0)*k/n));var last=o.slice(-Math.round(n/2.92)-1);
 var p0=pt(t1),p1=pt(t1-Math.PI*2);soft(c,'rgba(0,0,0,.7)',20,10,14,function(){P(c,last,1);c.fillStyle='#e8cfae';c.fill()});c.save();P(c,last,1);c.clip();var g=c.createRadialGradient(cx-40,cy-60,10,cx,cy,250);g.addColorStop(0,'#f7ead6');g.addColorStop(.55,'#f0d9ba');g.addColorStop(1,'#dcb48a');c.fillStyle=g;c.fillRect(0,0,900,760);
 for(k=0;k<34;k++){var t=t1-1.95-k*.33*(1+k*.004);if(t<t0+6.5)break;var A=pt(t),B=pt(t-Math.PI*2),A2=pt(t-.31),B2=pt(t-.31-Math.PI*2);g=c.createLinearGradient(A[0],A[1],A2[0],A2[1]);g.addColorStop(0,'rgba(255,250,240,.75)');g.addColorStop(.6,'rgba(214,168,140,.35)');g.addColorStop(1,'rgba(120,74,56,.62)');var M=function(u){return[(pt(u)[0]+pt(u-6.2832)[0])/2+Math.cos(-u+rot+1.57)*Math.hypot(pt(u)[0]-pt(u-6.2832)[0],pt(u)[1]-pt(u-6.2832)[1])*.3,(pt(u)[1]+pt(u-6.2832)[1])/2+Math.sin(-u+rot+1.57)*Math.hypot(pt(u)[0]-pt(u-6.2832)[0],pt(u)[1]-pt(u-6.2832)[1])*.3]};var m1=M(t),m2=M(t-.31);
  c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(m1[0],m1[1],B[0],B[1]);c.lineTo(B2[0],B2[1]);c.quadraticCurveTo(m2[0],m2[1],A2[0],A2[1]);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#fff6e6';c.lineWidth=Math.max(1.2,(t-t0)*.26);c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(m1[0],m1[1],B[0],B[1]);c.stroke()}
 g=c.createLinearGradient(p1[0],p1[1],p0[0],p0[1]);c.restore();
 /* the open chamber */
 c.save();P(c,last,1);c.clip();var op=[];for(k=0;k<=40;k++)op.push(pt(t1-1.95*k/40,.965));var ip=[];for(k=0;k<=40;k++)ip.push(pt(t1-1.95+1.95*k/40-Math.PI*2,1.05));P(c,op.concat(ip),1);g=c.createRadialGradient(p0[0],p0[1]-60,20,p0[0]+60,p0[1],300);g.addColorStop(0,'#fffaf0');g.addColorStop(.5,'#f3dcc6');g.addColorStop(1,'#c08c70');c.fillStyle=g;c.fill();c.restore();
 /* tiger stripes on the wall of the shell */
 c.lineCap='round';for(k=0;k<n;k++){t=t0+(t1-t0)*k/n;var q0=pt(t),q1=pt(t+(t1-t0)/n);c.strokeStyle=t>t0+9.8&&(Math.sin(t*9)+.6*Math.sin(t*23))>.45?'#b1592c':'#f6e6cb';c.lineWidth=2+(t-t0)*.62;c.beginPath();c.moveTo(q0[0],q0[1]);c.lineTo(q1[0],q1[1]);c.stroke()}
 c.strokeStyle='rgba(80,40,20,.35)';c.lineWidth=1.2;P(c,o.map(function(q,j){var u=t0+(t1-t0)*j/n;return pt(u,.985-.0)}));c.stroke()}}})();
/* a mirror with an ogee top */
(function(){var pl=[],k,o=[];function cb(a,b,d,e,n){for(var i=0;i<n;i++){var t=i/n,s=1-t;o.push([s*s*s*a[0]+3*s*s*t*b[0]+3*s*t*t*d[0]+t*t*t*e[0],s*s*s*a[1]+3*s*s*t*b[1]+3*s*t*t*d[1]+t*t*t*e[1]])}}
 cb([450,22],[486,96],[612,86],[668,172],26);cb([668,172],[694,214],[690,250],[690,300],14);o.push([690,300]);o.push([690,612]);cb([690,612],[690,676],[660,704],[600,704],14);o.push([600,704]);o.push([300,704]);cb([300,704],[240,704],[210,676],[210,612],14);o.push([210,612]);o.push([210,300]);cb([210,300],[210,250],[206,214],[232,172],14);cb([232,172],[288,86],[414,96],[450,22],26);
T.mirror={mount:[176,196,204],poly:o,draw:function(c){var g=c.createLinearGradient(200,60,700,720);g.addColorStop(0,'#eef4f5');g.addColorStop(.35,'#b9ccd3');g.addColorStop(.62,'#8ea6b0');g.addColorStop(1,'#d8dedb');c.fillStyle=g;c.fillRect(0,0,900,760);
 /* a room seen in it: window, sill, river light */
 c.save();c.transform(1,-.06,0,1,0,28);c.fillStyle='#6f7f84';c.fillRect(180,60,540,700);g=c.createLinearGradient(0,150,0,560);g.addColorStop(0,'#f3e9d2');g.addColorStop(.5,'#eebf8c');g.addColorStop(.66,'#c98b74');g.addColorStop(.67,'#7d8ea0');g.addColorStop(1,'#a9bcc4');c.fillStyle=g;c.fillRect(326,150,300,392);
 c.fillStyle='#5d6d78';c.beginPath();c.moveTo(326,414);c.lineTo(380,398);c.lineTo(452,404);c.lineTo(520,392);c.lineTo(626,406);c.lineTo(626,416);c.lineTo(326,416);c.fill();c.fillStyle='rgba(255,240,214,.8)';c.fillRect(470,420,52,3);c.fillRect(456,434,82,3);c.fillRect(464,452,62,3);c.fillRect(438,478,112,3);
 c.fillStyle='#e9e4d8';c.fillRect(312,136,328,14);c.fillRect(312,136,14,420);c.fillRect(626,136,14,420);c.fillRect(470,150,11,392);c.fillRect(326,330,300,10);c.fillRect(296,542,360,20);c.fillStyle='#8b9698';c.fillRect(296,562,360,8);
 c.fillStyle='#7c3a2c';c.beginPath();c.moveTo(572,542);c.quadraticCurveTo(560,500,584,484);c.lineTo(582,464);c.lineTo(604,464);c.lineTo(602,484);c.quadraticCurveTo(626,500,614,542);c.fill();c.strokeStyle='#3f4a3a';c.lineWidth=3;[[-34,-96],[-8,-124],[26,-104],[44,-70]].forEach(function(q){c.beginPath();c.moveTo(593,466);c.quadraticCurveTo(593+q[0]*.2,466+q[1]*.7,593+q[0],466+q[1]);c.stroke();c.fillStyle='#55614a';for(var i=1;i<6;i++){var t=i/5.2;c.beginPath();c.ellipse(593+q[0]*t*t*.8+q[0]*.2*t+6,466+q[1]*t,9,4.5,q[0]*.02+i,0,7);c.fill()}});c.restore();
 c.save();c.globalAlpha=.36;c.fillStyle='#fff';P(c,[[180,470],[180,260],[470,20],[560,20]],1);c.fill();c.globalAlpha=.2;P(c,[[180,560],[180,500],[600,20],[640,20]],1);c.fill();c.restore();
 /* bevel */
 var s=o.map(function(p){return[450+(p[0]-450)*.78,388+(p[1]-388)*.815]});c.lineWidth=2.5;c.strokeStyle='rgba(255,255,255,.75)';P(c,s,1);c.stroke();s=o.map(function(p){return[451.5+(p[0]-450)*.772,390+(p[1]-388)*.808]});c.strokeStyle='rgba(50,70,80,.35)';P(c,s,1);c.stroke()}}})();
/* a canvas that isn't a rectangle */
(function(){var o=[[70,250],[262,64],[450,250],[638,64],[830,250],[830,470],[610,690],[450,532],[290,690],[70,470]];
T.chevron={mount:[238,230,212],poly:o,draw:function(c){var cols=['#1d1c1b','#e2a12e','#c43d2a','#efe6d2','#2f5d7c','#1d1c1b','#e2a12e'],i;for(i=0;i<9;i++){var y=i*52-26;[[-1],[1]].forEach(function(q){c.save();c.beginPath();c.rect(q[0]<0?0:450,0,450,760);c.clip();var s=q[0],m=450+s*188;P(c,[[450,250+y],[m,64+y],[450+s*420,290+y],[450+s*420,350+y],[m,64+y+54],[450,250+y+54]],1);c.fillStyle=cols[(i+(s>0?0:3))%7];c.fill();c.restore()})}
 var rn=rd(12);for(i=0;i<900;i++){c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';c.fillRect(rn()*900,rn()*760,2+rn()*34,1.4)}}}})();
var X={things:T,relax:T.relax,hull:T.hull};delete T.relax;delete T.hull;return X})();

(function(){var h=document.querySelector('.hero--ol');if(!h)return;var FN={"fan":"gold","paddle":"walnut","kimono":"black","shell":"red","mirror":"whitegold","chevron":"maple"},T=SD2Things.things,C=h.querySelectorAll('canvas'),cv=C[0],pen=C[1],hint=h.querySelector('.ol__h'),B=[].slice.call(h.querySelectorAll('.ol__b button')),F=[].slice.call(h.querySelectorAll('.ol__f button')),L=h.querySelector('.ol__l'),cur=B.filter(function(b){return b.getAttribute('aria-pressed')==='true'})[0].dataset.k,fin=FN[cur]||'gold',own=null;
function weave(c){var i;c.fillStyle='rgba(120,104,80,.13)';for(i=0;i<800;i+=4)c.fillRect(0,i,900,1.5);for(i=0;i<900;i+=4)c.fillRect(i,0,1.5,800)}
function go(){F.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===fin)});if(cur==='draw'){if(own)SD2Frame(cv,900,800,{poly:own,rail:46,fin:fin,mount:[226,217,198],draw:weave});else cv.getContext('2d').clearRect(0,0,cv.width,cv.height);return}var t=T[cur],f=(t.fit||[1,0,0]).slice();f[2]+=14;SD2Frame(cv,900,800,{poly:t.poly,fit:f,rail:50,fin:fin,mount:t.mount,draw:t.draw})}
B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cur=b.dataset.k;var dr=cur==='draw';pen.hidden=!dr;hint.hidden=!dr;own=null;if(!dr){fin=FN[cur]||fin;L.textContent=b.dataset.l;cv.setAttribute('aria-label','A '+b.textContent.toLowerCase()+' in a frame built to its outline')}else{L.textContent="Draw an outline here. Any shape will do.";cv.setAttribute('aria-label','Your own outline')}go();
 if(innerWidth<960){var q=cv.getBoundingClientRect();if(q.top<60||q.bottom>innerHeight-56)window.scrollTo({top:scrollY+q.top-74,behavior:'smooth'})}})});
F.forEach(function(b){b.addEventListener('click',function(){fin=b.dataset.f;go()})});
var S=null,g=pen.getContext('2d');function at(e){var q=pen.getBoundingClientRect();return[Math.max(16,Math.min(836,(e.clientX-q.left)*900/q.width)),Math.max(16,Math.min(750,(e.clientY-q.top)*800/q.height))]}
pen.addEventListener('pointerdown',function(e){e.preventDefault();try{pen.setPointerCapture(e.pointerId)}catch(x){}S=[at(e)];own=null;hint.hidden=true;go();g.clearRect(0,0,900,800);g.strokeStyle='#8c231d';g.lineWidth=6;g.lineCap=g.lineJoin='round'});
pen.addEventListener('pointermove',function(e){if(!S)return;var p=at(e),q=S[S.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])<7)return;S.push(p);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(p[0],p[1]);g.stroke()});
function X(a,b,c,e){function o(p,q,r){return(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])}return o(a,b,c)*o(a,b,e)<0&&o(c,e,a)*o(c,e,b)<0}
function end(){if(!S)return;var P=S;S=null;g.clearRect(0,0,900,800);var x=P.map(function(p){return p[0]}),y=P.map(function(p){return p[1]}),w=Math.max.apply(0,x)-Math.min.apply(0,x),t=Math.max.apply(0,y)-Math.min.apply(0,y);if(P.length<8||w<150||t<150){hint.hidden=false;return}
 var o=SD2Things.relax(P,120,3),n=o.length,i,j,bad=false;for(i=0;i<n&&!bad;i++)for(j=i+2;j<n;j++){if(i===0&&j===n-1)continue;if(X(o[i],o[i+1],o[j],o[(j+1)%n])){bad=true;break}}if(bad)o=SD2Things.relax(SD2Things.hull(o),120,3);own=o;L.textContent="There it is, framed. Draw again to change it, or try another finish.";go()}
pen.addEventListener('pointerup',end);pen.addEventListener('pointercancel',end);go();window.SD2own=function(p){own=SD2Things.relax(p,120,3);go()}})();
document.querySelectorAll('[data-rp]').forEach(function(z){var v=z.querySelector('.rp__v'),r=z.querySelector('input'),done=false;function set(x){x=Math.max(0,Math.min(100,x));v.style.setProperty('--x',x+'%');r.value=x}r.addEventListener('input',function(){set(+r.value)});
var dn=false;function mv(e){var q=v.getBoundingClientRect();set((e.clientX-q.left)/q.width*100)}v.addEventListener('pointerdown',function(e){dn=true;try{v.setPointerCapture(e.pointerId)}catch(x){}mv(e)});v.addEventListener('pointermove',function(e){if(dn)mv(e)});['pointerup','pointercancel'].forEach(function(k){v.addEventListener(k,function(){dn=false})});
function pic(c){var g=c.createLinearGradient(0,200,0,560);g.addColorStop(0,'#8fa0a0');g.addColorStop(.5,'#d9c49a');g.addColorStop(.72,'#b98f62');g.addColorStop(1,'#4c4a34');c.fillStyle=g;c.fillRect(0,0,960,540);c.fillStyle='#4b5a4c';c.beginPath();c.moveTo(200,440);c.bezierCurveTo(420,380,560,450,700,410);c.bezierCurveTo(820,380,900,420,960,404);c.lineTo(960,540);c.lineTo(200,540);c.fill();c.fillStyle='#2f3a2c';for(var i=0;i<60;i++){var a=i*2.4,q=Math.sqrt(i)*9.5;c.beginPath();c.arc(800+Math.cos(a)*q,372+Math.sin(a)*q*.8,20+i%5*3,0,7);c.fill()}c.fillRect(792,380,17,130);c.fillStyle='rgba(120,130,84,.5)';for(i=0;i<26;i++){a=i*2.4;q=Math.sqrt(i)*11;c.beginPath();c.arc(780+Math.cos(a)*q,346+Math.sin(a)*q*.7,11,0,7);c.fill()}}
function mk(){if(done)return;done=true;var P=[[44,40],[2400,40],[2400,2000],[44,2000]];['b','a'].forEach(function(k){SD2Frame(z.querySelector('[data-'+k+']'),960,540,{poly:P,rail:232,fin:'gold',mount:[120,120,100],draw:pic,wear:k==='a'?1:0})})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();mk()}},{rootMargin:'500px'});io.observe(z)}else mk();setTimeout(mk,2500)});