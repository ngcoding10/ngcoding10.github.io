window.HOURS = [[["11:00","18:00"]],[["11:00","18:00"]],[["11:00","18:00"]],[["11:00","18:00"]],[["11:00","18:00"]],[["11:00","18:00"]],[["11:00","18:00"]]];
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
function RF2Solid(cv,opt){
var ctx=cv.getContext('2d'),SM=420,sm=new Float32Array(SM*SM),tm=new Float32Array(SM*SM),tb=new Float32Array(SM*SM),buf={};
function sub(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}function cr(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dt(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}function nm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
function finish(P,T){var N=new Float32Array(P.length),key={},i,j,k;for(i=0;i<T.length;i+=3){var a=T[i]*3,b=T[i+1]*3,c=T[i+2]*3;
 var ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
 [a,b,c].forEach(function(q){N[q]+=nx;N[q+1]+=ny;N[q+2]+=nz})}
 for(i=0;i<P.length;i+=3){k=Math.round(P[i]*4e3)+'_'+Math.round(P[i+1]*4e3)+'_'+Math.round(P[i+2]*4e3);j=key[k]||(key[k]=[0,0,0]);j[0]+=N[i];j[1]+=N[i+1];j[2]+=N[i+2]}
 for(i=0;i<P.length;i+=3){k=Math.round(P[i]*4e3)+'_'+Math.round(P[i+1]*4e3)+'_'+Math.round(P[i+2]*4e3);j=key[k];var l=Math.hypot(j[0],j[1],j[2])||1;N[i]=j[0]/l;N[i+1]=j[1]/l;N[i+2]=j[2]/l}
 return{P:new Float32Array(P),N:N,T:new Uint32Array(T)}}
function box(sx,sy,sz,r,o){o=o||{};var S=[sx/2,sy/2,sz/2],pf=o.puff||[0,0,0],n=o.n||(o.puff?10:4),P=[],T=[],f,i,j;r=Math.min(r,S[0],S[1],S[2]);
 function row(h){var a=[-h],q;for(q=1;q<=3;q++)a.push(-h+r*(1-Math.cos(q*Math.PI/6))*1);for(q=1;q<n;q++)a.push(-(h-r)+2*(h-r)*q/n);for(q=3;q>=1;q--)a.push(h-r*(1-Math.cos(q*Math.PI/6)));a.push(h);return a}
 for(f=0;f<6;f++){var ax=f>>1,sg=f&1?1:-1,u=(ax+1)%3,v=(ax+2)%3,A=row(S[u]),B=row(S[v]),base=P.length/3;
  for(i=0;i<A.length;i++)for(j=0;j<B.length;j++){var p=[0,0,0],c=[0,0,0],q;p[ax]=sg*S[ax];p[u]=A[i];p[v]=B[j];
   for(q=0;q<3;q++)c[q]=Math.max(-(S[q]-r),Math.min(S[q]-r,p[q]));var d=nm(sub(p,c)),w=[c[0]+d[0]*r,c[1]+d[1]*r,c[2]+d[2]*r];
   for(q=0;q<3;q++){var e=(q+1)%3,g=(q+2)%3,E=1-Math.pow(w[e]/S[e],2),G=1-Math.pow(w[g]/S[g],2);w[q]+=pf[q]*(w[q]/S[q])*Math.pow(Math.max(0,E*G),.6)}P.push(w[0],w[1],w[2])}
  for(i=0;i<A.length-1;i++)for(j=0;j<B.length-1;j++){var a=base+i*B.length+j,b=a+1,c2=a+B.length,d2=c2+1;if(sg>0)T.push(a,c2,b,b,c2,d2);else T.push(a,b,c2,b,d2,c2)}}
 return finish(P,T)}
function turn(pr,n){n=n||20;var P=[],T=[],i,j;for(i=0;i<pr.length;i++)for(j=0;j<=n;j++){var a=j/n*6.28318;P.push(Math.cos(a)*pr[i][1],pr[i][0],Math.sin(a)*pr[i][1])}
 for(i=0;i<pr.length-1;i++)for(j=0;j<n;j++){var a1=i*(n+1)+j,b=a1+1,c=a1+n+1,d=c+1;T.push(a1,c,b,b,c,d)}return finish(P,T)}
function mat(r){r=r||[0,0,0];var a=Math.cos(r[0]),b=Math.sin(r[0]),c=Math.cos(r[1]),d=Math.sin(r[1]),e=Math.cos(r[2]),f=Math.sin(r[2]);
 return[c*e+d*b*f,-c*f+d*b*e,d*a, a*f,a*e,-b, -d*e+c*b*f,d*f+c*b*e,c*a]}
function lin(h){return[1,3,5].map(function(i){return Math.pow(parseInt(h.substr(i,2),16)/255,2.2)})}
function hs(x,y,z){var s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
function n3(x,y,z){var X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),a=x-X,b=y-Y,c=z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 function m(p,q,t){return p+(q-p)*t}return m(m(m(hs(X,Y,Z),hs(X+1,Y,Z),a),m(hs(X,Y+1,Z),hs(X+1,Y+1,Z),a),b),m(m(hs(X,Y,Z+1),hs(X+1,Y,Z+1),a),m(hs(X,Y+1,Z+1),hs(X+1,Y+1,Z+1),a),b),c)}
var GAM=new Uint8Array(4097);for(var gi=0;gi<=4096;gi++)GAM[gi]=Math.round(255*Math.pow(gi/4096,1/2.2));
function draw(list,cam,L,scale){
 var W=Math.round(opt.w*(scale||1)),H=Math.round(opt.h*(scale||1)),B=buf[W];if(cv.width!==W){cv.width=W;cv.height=H}
 if(!B)B=buf[W]={z:new Float32Array(W*H),o:new Uint8Array(W*H),t:new Uint32Array(W*H),u:new Float32Array(W*H),v:new Float32Array(W*H),im:ctx.createImageData(W,H)};
 var Z=B.z,O=B.o,TI=B.t,UU=B.u,VV=B.v,D=B.im.data,i,j,k;Z.fill(0);O.fill(0);sm.fill(-1e9);tm.fill(0);
 var f=nm(sub(cam.to,cam.at)),rt=nm(cr(f,[0,1,0])),up=cr(rt,f),F=cam.f*W,l=nm(L.d),lr=nm(cr(l,[0,1,.01])),lu=cr(lr,l),R=L.r||2.4,mid=L.c||[0,.4,0];
 var world=list.map(function(it){var m=it.m,M=mat(it.r),s0=it.s==null?1:it.s,s=s0.length?s0:[s0,s0,s0],n=m.P.length,Pw=new Float32Array(n),Nw=new Float32Array(n),a;for(a=0;a<n;a+=3){var x=m.P[a]*s[0],y=m.P[a+1]*s[1],z=m.P[a+2]*s[2];
  Pw[a]=M[0]*x+M[1]*y+M[2]*z+it.p[0];Pw[a+1]=M[3]*x+M[4]*y+M[5]*z+it.p[1];Pw[a+2]=M[6]*x+M[7]*y+M[8]*z+it.p[2];x=m.N[a];y=m.N[a+1];z=m.N[a+2];
  Nw[a]=M[0]*x+M[1]*y+M[2]*z;Nw[a+1]=M[3]*x+M[4]*y+M[5]*z;Nw[a+2]=M[6]*x+M[7]*y+M[8]*z}return{P:Pw,N:Nw}});
 function ras(x0,y0,x1,y1,x2,y2,w,h,md,z0,z1,z2,id,tri){var ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(ar>-1e-6&&ar<1e-6)return;var ia=1/ar,a=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),b=Math.min(w-1,Math.floor(Math.max(x0,x1,x2)-.5)),c=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),d=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)-.5)),x,y,
  ux=(y1-y2)*ia,uy=(x2-x1)*ia,u0=(x1*y2-x2*y1)*ia,vx=(y2-y0)*ia,vy=(x0-x2)*ia,v0=(x2*y0-x0*y2)*ia,E=-1e-4;
  for(y=c;y<=d;y++){var u=u0+(a+.5)*ux+(y+.5)*uy,v=v0+(a+.5)*vx+(y+.5)*vy,ix=y*w+a,inn=false;for(x=a;x<=b;x++,ix++,u+=ux,v+=vx){var t=1-u-v;if(u>=E&&v>=E&&t>=E){inn=true;
   if(md===0){var q=u*z0+v*z1+t*z2;if(q>sm[ix])sm[ix]=q}else if(md===1){if(z0>tm[ix])tm[ix]=z0}else{var iz=u*z0+v*z1+t*z2;if(iz>Z[ix]){Z[ix]=iz;O[ix]=id;TI[ix]=tri;UU[ix]=u;VV[ix]=v}}}else if(inn)break}}}
 world.forEach(function(w,wi){if(list[wi].noshadow||list[wi].e)return;var T=list[wi].m.T,P=w.P,n=P.length/3,S=new Float32Array(n*5),a;for(a=0;a<n;a++){var p=[P[a*3]-mid[0],P[a*3+1]-mid[1],P[a*3+2]-mid[2]];
   S[a*5]=(dt(p,lr)/R*.5+.5)*SM;S[a*5+1]=(dt(p,lu)/R*.5+.5)*SM;S[a*5+2]=dt(p,l);S[a*5+3]=(p[0]/R*.5+.5)*SM;S[a*5+4]=(p[2]/R*.5+.5)*SM}
  for(a=0;a<T.length;a+=3){var A=T[a]*5,Bq=T[a+1]*5,C=T[a+2]*5;ras(S[A],S[A+1],S[Bq],S[Bq+1],S[C],S[C+1],SM,SM,0,S[A+2],S[Bq+2],S[C+2]);
   var hy=Math.min(P[T[a]*3+1],P[T[a+1]*3+1],P[T[a+2]*3+1]),oc=Math.max(0,1-hy/.42);if(oc>0)ras(S[A+3],S[A+4],S[Bq+3],S[Bq+4],S[C+3],S[C+4],SM,SM,1,oc)}});
 function blur(src,dst,r){var y,x,s;for(y=0;y<SM;y++){s=0;for(x=-r;x<SM;x++){if(x+r<SM)s+=src[y*SM+x+r];if(x-r-1>=0)s-=src[y*SM+x-r-1];if(x>=0)dst[y*SM+x]=s/(2*r+1)}}}
 function flip(a,b){for(var y=0;y<SM;y++)for(var x=0;x<SM;x++)b[x*SM+y]=a[y*SM+x]}var br=Math.round(SM*.1/R);for(k=0;k<2;k++){blur(tm,tb,br);flip(tb,tm);blur(tm,tb,br);flip(tb,tm)}
 world.forEach(function(w,wi){var T=list[wi].m.T,P=w.P,N=w.N,V=list[wi].m.P,n=P.length/3,S=new Float32Array(n*3),a;for(a=0;a<n;a++){var p=[P[a*3]-cam.at[0],P[a*3+1]-cam.at[1],P[a*3+2]-cam.at[2]],zz=dt(p,f);S[a*3]=W/2+dt(p,rt)/zz*F;S[a*3+1]=H/2-dt(p,up)/zz*F;S[a*3+2]=1/zz}
  for(a=0;a<T.length;a+=3){var A=T[a]*3,Bq=T[a+1]*3,C=T[a+2]*3;if((S[Bq]-S[A])*(S[C+1]-S[A+1])-(S[C]-S[A])*(S[Bq+1]-S[A+1])>=0)continue;
   ras(S[A],S[A+1],S[Bq],S[Bq+1],S[C],S[C+1],W,H,2,S[A+2],S[Bq+2],S[C+2],wi+1,a)}w.S=S});
 function shad(px,py,pz,bias,wide){var p=[px-mid[0],py-mid[1],pz-mid[2]],x=(dt(p,lr)/R*.5+.5)*SM,y=(dt(p,lu)/R*.5+.5)*SM,d=dt(p,l)+bias,s=0,c=0,a,b,K=scale<1?1:2;if(K<2)wide*=1.6;for(a=-K;a<=K;a++)for(b=-K;b<=K;b++){var X=Math.floor(x+a*wide),Y=Math.floor(y+b*wide);c++;if(X<0||Y<0||X>=SM||Y>=SM){s++;continue}if(sm[Y*SM+X]<d)s++}return s/c}
 var col=list.map(function(it){return lin(it.c)}),am=L.a==null?.5:L.a,ks=L.k==null?.95:L.k,wm=L.w==null?.4:L.w,LC=[1+.12*wm,1,1-.22*wm],fl=L.floor==null?.5:L.floor,x,y;
 for(y=0;y<H;y++)for(x=0;x<W;x++){var ix=y*W+x,e=ix*4,ob=O[ix],cx=(x+.5-W/2)/F,cy=(H/2-y-.5)/F,dx=f[0]+rt[0]*cx+up[0]*cy,dy=f[1]+rt[1]*cx+up[1]*cy,dz=f[2]+rt[2]*cx+up[2]*cy;
  if(!ob){D[e+3]=0;if(dy<-.001){var tt=-cam.at[1]/dy,gx=cam.at[0]+dx*tt,gz=cam.at[2]+dz*tt,s0=1-shad(gx,.002,gz,.01,2.2),mx=(( gx-mid[0])/R*.5+.5)*SM|0,my=((gz-mid[2])/R*.5+.5)*SM|0,ao=mx>=0&&my>=0&&mx<SM&&my<SM?tm[my*SM+mx]:0;var al=1-(1-s0*fl)*(1-Math.min(1,ao)*.62);D[e]=L.sh?L.sh[0]:26;D[e+1]=L.sh?L.sh[1]:14;D[e+2]=L.sh?L.sh[2]:12;D[e+3]=al*255}continue}
  var tz=1/Z[ix],wx=cam.at[0]+dx*tz,wy=cam.at[1]+dy*tz,wz=cam.at[2]+dz*tz,wo=world[ob-1],me=list[ob-1].m,ta=TI[ix],ia=me.T[ta]*3,ib=me.T[ta+1]*3,ic=me.T[ta+2]*3,SS=wo.S,NN=wo.N,PV=me.P,uu=UU[ix]*SS[ia+2]*tz,vv=VV[ix]*SS[ib+2]*tz,ww=1-uu-vv,nx=uu*NN[ia]+vv*NN[ib]+ww*NN[ic],ny=uu*NN[ia+1]+vv*NN[ib+1]+ww*NN[ic+1],nz=uu*NN[ia+2]+vv*NN[ib+2]+ww*NN[ic+2],ln=Math.hypot(nx,ny,nz)||1;nx/=ln;ny/=ln;nz/=ln;var qx=uu*PV[ia]+vv*PV[ib]+ww*PV[ic],qy=uu*PV[ia+1]+vv*PV[ib+1]+ww*PV[ic+1],qz=uu*PV[ia+2]+vv*PV[ib+2]+ww*PV[ic+2],it=list[ob-1],c0=col[ob-1],r=c0[0],gg=c0[1],b0=c0[2],kd=it.k||'cloth',sp=0,m1;
  if(kd==='cloth'){m1=.88+.16*n3(qx*260,qy*260,qz*260)+.10*n3(qx*9,qy*9,qz*9);r*=m1;gg*=m1;b0*=m1}
  else if(kd==='rug'){var rr=Math.hypot(qx,qz),an=Math.atan2(qz,qx);m1=.93+.07*Math.sin(rr*150)+.06*n3(qx*150,0,qz*150);if((rr>1.52&&rr<1.58)||(rr>1.42&&rr<1.44))m1*=.72;r*=m1;gg*=m1;b0*=m1}
  else if(kd==='wood'){var ax=it.g==null?0:it.g,A1=ax===0?qx:ax===1?qy:qz,A2=ax===0?qy:ax===1?qz:qx,A3=ax===0?qz:ax===1?qx:qy;m1=n3(A1*3,A2*70+n3(A1*4,A3*9,1)*5,A3*70);var m2=n3(A1*30,A2*420,A3*420);m1=.72+.42*m1+.14*m2;r*=m1;gg*=m1*(.96+.04*m1);b0*=m1*(.92+.05*m1);sp=.10}
  else if(kd==='lacquer')sp=.35;else if(kd==='metal')sp=.8;
  var nl=nx*l[0]+ny*l[1]+nz*l[2],di=nl>0?nl*shad(wx+nx*.012,wy+ny*.012,wz+nz*.012,.016,1.1):0,sk=am*(.62+.38*ny)*(.55+.45*Math.min(1,(wy+.05)/.35+.25)),dl=Math.hypot(dx,dy,dz),vx=-dx/dl,vy=-dy/dl,vz=-dz/dl,hx=l[0]+vx,hy=l[1]+vy,hz=l[2]+vz,hl=Math.hypot(hx,hy,hz),nh=Math.max(0,(nx*hx+ny*hy+nz*hz)/hl),spc=sp*Math.pow(nh,kd==='metal'?40:60)*(di>0?1:.2),fr=Math.pow(1-Math.max(0,nx*vx+ny*vy+nz*vz),4)*(kd==='cloth'?.16:.10+sp*.3);
  if(it.e){var ee=it.e;r=r*(sk+ee*1.3);gg=gg*(sk+ee*1.1);b0=b0*(sk+ee*.75);di=0}else{r=r*(di*ks*LC[0]+sk)+spc+fr*sk;gg=gg*(di*ks*LC[1]+sk)+spc+fr*sk;b0=b0*(di*ks*LC[2]+sk)+spc+fr*sk}
  D[e]=GAM[Math.min(4096,r*4096)|0];D[e+1]=GAM[Math.min(4096,gg*4096)|0];D[e+2]=GAM[Math.min(4096,b0*4096)|0];D[e+3]=255}
 // soften the stair-steps along edges
 for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){var i0=y*W+x,o0=O[i0];if(o0&&(O[i0-1]!==o0||O[i0+1]!==o0||O[i0-W]!==o0||O[i0+W]!==o0)){var q4=i0*4,z4=[q4-4,q4+4,q4-W*4,q4+W*4],c4;for(c4=0;c4<4;c4++){var s4=0,q5;for(q5=0;q5<4;q5++)s4+=D[z4[q5]+c4];D[q4+c4]=(D[q4+c4]*2+s4)/6}}}
 ctx.putImageData(B.im,0,0)}
return{box:box,turn:turn,draw:draw}}

(function(){var H=document.querySelector('[data-tricks]');if(!H)return;var P=JSON.parse(H.dataset.tricks).p,cv=H.querySelector('canvas'),S=RF2Solid(cv,{w:1100,h:760}),R=H.querySelector('input'),B=[].slice.call(H.querySelectorAll('[data-k]')),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var bx=S.box,k='sofa',M={};function e(a,b,t){t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)}function L(a,b,t){return a+(b-a)*t}
var rug=S.turn([[.0,1.72],[.022,1.72],[.03,1.70],[.03,.0]],64),post=S.turn([[0,.17],[.02,.17],[.03,.02],[1.3,.016]],18),shade=S.turn([[1.12,.21],[1.42,.14]],28),shin=S.turn([[1.42,.13],[1.12,.20]],28);
var sf={arm:bx(.2,.56,.92,.07,{puff:[.02,.02,.02]}),base:bx(1.76,.24,.74,.03),mat:bx(1.76,.2,.72,.08,{puff:[0,.03,.02]}),bk:bx(.87,.2,.62,.09,{puff:[.01,.045,.01]}),rear:bx(1.8,.6,.12,.04),pil:bx(.46,.12,.46,.05,{puff:[.0,.07,.0]}),cov:bx(1.08,.05,1.3,.024,{puff:[0,.03,0]}),sh:bx(.2,.056,1.31,.026,{puff:[0,.02,0]}),foot:S.turn([[0,.02],[.06,.03]],12)};
function sofa(t){var a=e(0,.45,t),b=e(.38,.75,t),c=e(.6,.9,t),v=e(.72,1,t),dz=.64*a,o=[];
 [-1,1].forEach(function(s){o.push({m:sf.arm,p:[s*.99,.35,-.02],c:P.sofa});[-.4,.36].forEach(function(z){o.push({m:sf.foot,p:[s*1.0,.01,z],c:P.wood,k:'wood'})})});
 o.push({m:sf.rear,p:[0,.4,-.44],c:P.sofa},{m:sf.base,p:[0,.2,.0+dz],c:P.sofa},{m:sf.mat,p:[0,.41,.01+dz],c:P.sofa});
 var an=L(-1.32,0,b),hy=L(.52,.41,b),hz=L(-.27,-.36,b);[-1,1].forEach(function(s){o.push({m:sf.bk,p:[s*.44,hy-Math.sin(an)*.31,hz+Math.cos(an)*.31*L(-.2,1,b)-(1-b)*.0],r:[an,0,0],c:P.sofa})});
 var up=Math.sin(c*3.14)*.35;o.push({m:sf.pil,p:[L(-.66,-.62,c),L(.74,.60,c)+up,L(-.1,-.06,c)+dz*0],r:[L(-1.15,-.05,c),L(0,.06,c),L(.15,0,c)],c:P.pillow},{m:sf.pil,p:[L(.62,-.60,c),L(.74,.60,c)+up*1.2,L(-.08,.44,c)],r:[L(-1.1,.04,c),L(0,-.05,c),L(-.2,0,c)],c:c>.0?P.linen2||P.pillow:P.pillow});
 if(v>.01){o.push({m:sf.cov,p:[.86-.54*v,.545,.17],s:[v,1,1],c:P.cover});o.push({m:sf.sh,p:[.86-1.08*v,.552,.17],c:P.linen})}
 var g=e(.55,1,t);o.push({m:post,p:[-1.42,.03,-.35],c:'#b98a4a',k:'metal'},{m:shade,p:[-1.42,.03,-.35],c:P.linen,e:.25+g*.9},{m:shin,p:[-1.42,.03,-.35],c:P.linen,e:.25+g*.9});
 return{o:o,n:e(.5,1,t),rug:[-.05,0,.12],rs:.86,cam:{at:[1.65,1.85,4.35],to:[-.12,.5,.12],f:1.36}}}
var tb={top:bx(1.2,.035,.62,.008),bar:bx(.05,.84,.05,.012),rail:bx(.05,.05,.62,.012),vase:S.turn([[0,.05],[.04,.08],[.1,.085],[.17,.05],[.22,.03],[.25,.04],[.25,.03],[.2,.0]],24),pl:S.turn([[0,.07],[.012,.12],[.016,.13],[.012,.115],[.008,0]],28),cup:S.turn([[0,.03],[.02,.035],[.08,.04],[.08,.034],[.02,.03],[.02,0]],20),book:bx(.24,.035,.17,.006),seat:bx(.44,.06,.44,.025,{puff:[0,.02,0]}),leg:S.turn([[0,.012],[.42,.02]],10),back:bx(.42,.3,.045,.02),st:bx(.03,.5,.03,.01)};
function chair(o,x,z,ry,s){if(s<.01)return;var c=Math.cos(ry),q=Math.sin(ry);function at(a,b,d){return[x+(a*c+d*q)*s,.03+b*s,z+(-a*q+d*c)*s]}o.push({m:tb.seat,p:at(0,.46,0),r:[0,ry,0],s:s,c:P.sofa});[-1,1].forEach(function(i){[-1,1].forEach(function(j){o.push({m:tb.leg,p:at(i*.18,0,j*.18),s:s,c:P.frame,k:'wood'})});o.push({m:tb.st,p:at(i*.18,.68,-.2),r:[0,ry,0],s:s,c:P.frame,k:'wood'})});o.push({m:tb.back,p:at(0,.8,-.2),r:[0,ry,0],s:s,c:P.sofa})}
function table(t){var a=e(0,.45,t),b=e(.4,.75,t),c=e(.7,1,t),h=L(.37,.7,a),th=Math.asin(h/.86),o=[],z0=-.31*b,y=.03+h+.045;
 [-1,1].forEach(function(s){var zz=s*.24;o.push({m:tb.bar,p:[0,.03+h/2+.02,zz],r:[0,0,1.5708-th],c:P.frame,k:'metal'},{m:tb.bar,p:[0,.03+h/2+.02,zz-s*.05],r:[0,0,th-1.5708],c:P.frame,k:'metal'})});
 var hw=Math.cos(th)*.42;[-1,1].forEach(function(s){o.push({m:tb.rail,p:[s*hw,.055,0],c:P.frame,k:'metal'},{m:tb.rail,p:[s*hw,.03+h,0],c:P.frame,k:'metal'})});
 o.push({m:tb.top,p:[0,y,z0],c:P.wood,k:'wood'});var an=3.1416*(1-b);o.push({m:tb.top,p:[0,y+Math.sin(an)*.31+(1-b)*.037,z0+.31+Math.cos(an)*.31],r:[-an,0,0],c:P.wood,k:'wood'});
 var ty=y+.0185+(1-b)*.037,lift=Math.sin(b*3.1416)*.5;o.push({m:tb.vase,p:[L(.34,0,b),ty+lift,L(-.05,0,b)],c:P.pillow,k:'lacquer'});if(b<.5){o.push({m:tb.book,p:[-.3,ty+.018+lift*.0,.02],r:[0,.35,0],s:1-b*2+.001,c:P.cover},{m:tb.cup,p:[-.02,ty,.14],s:1-b*2+.001,c:P.linen,k:'lacquer'})}
 if(c>.01)[[-.38,-.3],[.38,-.3],[-.38,.3],[.38,.3]].forEach(function(q){o.push({m:tb.pl,p:[q[0],ty,q[1]],s:c*1.05,c:P.linen,k:'lacquer'},{m:tb.cup,p:[q[0]+.17,ty,q[1]+(q[1]<0?.1:-.1)],s:c*.9,c:P.cover,k:'lacquer'})});
 chair(o,-.95,-.02,1.5708,c);chair(o,.98,.0,-1.5708,c);chair(o,-.05,-.98,0,c);
 return{o:o,n:0,rug:[0,0,-.1],rs:.84,cam:{at:[1.5,2.05,3.9],to:[-.0,.40,-.06],f:1.26}}}
var bd={sd:bx(.05,.32,1.9,.012),ft:bx(1.5,.32,.05,.012),flo:bx(1.42,.02,1.82,.004),hd:bx(1.66,1.02,.12,.05,{puff:[0,0,.03]}),pan:bx(1.44,.04,1.86,.01),mat:bx(1.42,.2,1.84,.07,{puff:[0,.02,0]}),duv:bx(1.5,.1,1.3,.045,{puff:[0,.045,.0]}),pil:bx(.6,.12,.38,.055,{puff:[0,.06,0]}),fold:bx(1.5,.11,.22,.05,{puff:[0,.03,0]}),box:bx(.42,.22,.34,.015),lid:bx(.44,.05,.36,.012),bl:bx(.44,.075,.34,.035,{puff:[0,.012,0]}),su:bx(.56,.2,.4,.05),ha:bx(.16,.03,.03,.012)};
function bed(t){var a=e(0,1,t)*.62,o=[],z=-.92,s=.96;function add(m,p,c,kk,r,sc){o.push({m:m,p:p,c:c,k:kk,r:r,s:sc})}
 add(bd.sd,[-.75,.2,.03],P.frame,'wood',null);o[o.length-1].g=2;add(bd.sd,[.75,.2,.03],P.frame,'wood');o[o.length-1].g=2;add(bd.ft,[0,.2,.97],P.frame,'wood');add(bd.ft,[0,.2,-.9],P.frame,'wood');add(bd.flo,[0,.06,.03],P.frame,'wood');add(bd.hd,[0,.54,-.98],P.sofa);
 add(bd.box,[-.42,.18,.55],P.linen,'lacquer');add(bd.lid,[-.42,.31,.55],P.pillow,'lacquer');add(bd.bl,[.05,.11,.6],P.cover);add(bd.bl,[.05,.19,.6],P.linen);add(bd.bl,[.05,.265,.6],P.pillow);add(bd.su,[.45,.17,.52],P.cover,'lacquer',[0,.12,0]);add(bd.box,[.35,.18,-.05],P.linen,'lacquer');add(bd.bl,[-.4,.11,.0],P.sofa);add(bd.bl,[-.4,.19,.0],P.linen);
 var c=Math.cos(a),q=Math.sin(a);function R(y,zz){return[.37+y*c+zz*q,z+zz*c-y*q]}function lf(m,x,y,zz,col,kk,rx){var r=R(y,zz);add(m,[x,r[0],r[1]],col,kk,[-a+(rx||0),0,0])}
 lf(bd.pan,0,.0,.95,P.wood,'wood');lf(bd.mat,0,.12,.95,P.linen);lf(bd.duv,0,.235,1.24,P.cover);lf(bd.fold,0,.25,.62,P.linen);lf(bd.pil,-.36,.29,.26,P.linen,null,-.25);lf(bd.pil,.36,.29,.26,P.linen,null,-.25);
 return{o:o,n:0,rug:[0,0,.1],rs:.86,cam:{at:[2.35,2.15,3.9],to:[.02,.55,.0],f:1.2}}}
var SC={sofa:sofa,table:table,bed:bed},busy=0,want=null,off;
function draw(sc){var t=R.value/100,w=SC[k](t),o=w.o;if(k!=='x')o.unshift({m:rug,p:w.rug,s:[w.rs,1,w.rs],c:P.rug,k:'rug',noshadow:true});H.style.setProperty('--n',w.n.toFixed(3));var n=w.n;S.draw(o,w.cam,{d:[-.55,1,.62],c:[0,.4,0],r:2.6,w:.4,a:.56-.27*n,k:1.0-.62*n,floor:.4,sh:[52,4,16]},sc)}
var raf=0;function ask(sc){want=sc;if(!raf)raf=requestAnimationFrame(function(){raf=0;draw(want);clearTimeout(off);if(want<1)off=setTimeout(function(){ask(1)},130)})}
R.addEventListener('input',function(){stop();ask(.42)});var pl=0;function stop(){pl=0}
function play(to,ms){if(still){R.value=to;ask(1);return}var from=+R.value,t0=null,id=pl=Math.random();requestAnimationFrame(function f(n){if(pl!==id)return;if(t0==null)t0=n;var u=Math.min(1,(n-t0)/ms);R.value=from+(to-from)*u;draw(u<1?.42:1);if(u<1)requestAnimationFrame(f)})}
B.forEach(function(b){b.addEventListener('click',function(){var same=b.dataset.k===k;k=b.dataset.k;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});H.querySelector('span[data-a]').textContent=b.dataset.a;H.querySelector('span[data-b]').textContent=b.dataset.b;H.querySelector('span[data-d]').textContent=b.dataset.d;var h=H.querySelector('a[data-h]');h.href=b.dataset.h;h.textContent=b.dataset.g;cv.setAttribute('aria-label',b.dataset.a+' that becomes '+b.dataset.b);if(same){play(R.value>50?0:100,1700)}else{R.value=0;draw(1);play(100,1900)}})});
draw(1);if(!still)setTimeout(function(){if(+R.value===0&&k==='sofa'&&scrollY<200&&!pl){play(100,2300);var id=pl;setTimeout(function(){if(pl===id&&+R.value===100)play(0,1900)},4200)}},1300);
var bk=document.querySelector('[data-bunk]');if(bk)setTimeout(function(){var T=RF2Solid(bk,{w:900,h:900}),b=T.box,o=[],W=P.wood;function a(m,p,c,kk,r,g){o.push({m:m,p:p,c:c,k:kk,r:r,g:g})}
var post=b(.08,1.62,.08,.012),rl=b(1.9,.14,.035,.01),er=b(.035,.14,.86,.01),mt=b(1.86,.15,.84,.06,{puff:[0,.02,0]}),pl=b(.36,.11,.52,.05,{puff:[0,.05,0]}),qu=b(1.2,.07,.94,.03,{puff:[0,.03,0]}),dr=b(.9,.2,.05,.012),dk=b(1.9,.04,.84,.008),st=b(.05,1.5,.05,.01),rg=b(.42,.045,.06,.012),kn=T.turn([[0,0],[0,.022],[.02,.026],[.03,0]],14),rugm=T.turn([[0,1.5],[.02,1.5],[.025,1.48],[.025,0]],60);
a(rugm,[.05,0,.1],P.rug,'rug');o[0].noshadow=true;o[0].s=[.92,1,.92];
[-1,1].forEach(function(x){[-1,1].forEach(function(z){a(post,[x*.97,.83,z*.45],W,'wood',null,1)});[.42,1.16,1.5].forEach(function(y){a(er,[x*.97,y,0],W,'wood',null,2)})});
[[.4,1],[1.16,1],[.4,-1],[1.16,-1],[1.5,-1]].forEach(function(q){a(rl,[0,q[0],q[1]*.45],W,'wood')});a(b(1.2,.14,.035,.01),[-.33,1.5,.45],W,'wood');
[.46,1.22].forEach(function(y,i){a(dk,[0,y-.06,0],W,'wood');a(mt,[0,y+.03,0],P.linen);a(pl,[-.68,y+.15,0],i?P.pillow:P.linen,null,[0,.05,.12]);a(qu,[.3,y+.10,0],i?P.wall:P.cover)});
[-1,1].forEach(function(s){a(dr,[s*.47,.17,.44],P.sofa,'lacquer');a(kn,[s*.47,.17,.465],P.frame,'metal',[1.5708,0,0])});
[.42,.82].forEach(function(x){a(st,[x,.8,.6],W,'wood',[-.13,0,0],1)});for(var i=0;i<5;i++)a(rg,[.62,.28+i*.27,.655-i*.035],W,'wood');
T.draw(o,{at:[2.1,1.75,3.9],to:[.02,.76,.05],f:1.36},{d:[-.22,1,.7],c:[0,.6,0],r:2.6,w:.4,a:.56,k:1,floor:.4,sh:[70,30,20]},1)},60)})();