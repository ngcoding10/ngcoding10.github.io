window.HOURS = [null,[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["9:00","18:00"]],[["10:00","17:00"]]];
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

function Q1V(){
var V={a:function(p,q,s){s=s==null?1:s;return[p[0]+q[0]*s,p[1]+q[1]*s,p[2]+q[2]*s]},s:function(p,q){return[p[0]-q[0],p[1]-q[1],p[2]-q[2]]},m:function(p,k){return[p[0]*k,p[1]*k,p[2]*k]},d:function(p,q){return p[0]*q[0]+p[1]*q[1]+p[2]*q[2]},c:function(p,q){return[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]},l:function(p){return Math.sqrt(p[0]*p[0]+p[1]*p[1]+p[2]*p[2])},n:function(p){var l=V.l(p)||1;return[p[0]/l,p[1]/l,p[2]/l]},x:function(p,q,t){return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t]},
 // a turned frame [right, up, front] from degrees: yaw (about up), pitch (nod forward), roll (lean to the right)
 f:function(y,p,r){y*=.0174533;p*=.0174533;r*=.0174533;var cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p),cr=Math.cos(r),sr=Math.sin(r);
  function R(v){var x=v[0],Y=v[1]*cp-v[2]*sp,z=v[1]*sp+v[2]*cp,X=x*cy+z*sy,Z=-x*sy+z*cy;return[X*cr+Y*sr,-X*sr+Y*cr,Z]}return[R([1,0,0]),R([0,1,0]),R([0,0,1])]},
 at:function(o,F,x,y,z){return[o[0]+F[0][0]*x+F[1][0]*y+F[2][0]*z,o[1]+F[0][1]*x+F[1][1]*y+F[2][1]*z,o[2]+F[0][2]*x+F[1][2]*y+F[2][2]*z]}};
/** bend a limb of lengths p and q from a toward t; h says which way the joint points */
function ik(a,t,p,q,h){var d=V.s(t,a),L=Math.min(V.l(d),(p+q)*.9995),n=V.n(d);var k=(p*p-q*q+L*L)/(2*L),e=Math.sqrt(Math.max(0,p*p-k*k));var s=V.n(V.s(h,V.m(n,V.d(h,n))));return[V.a(V.a(a,n,k),s,e),V.a(a,n,L)]}
function rc(a,b,r,s,k){return{t:0,a:a,b:b,r:r,s:s,k:k}}
function el(c,F,x,y,z,k){return{t:1,c:c,F:F,q:[x,y,z],k:k}}
function bx(c,F,x,y,z,r,k){return{t:2,c:c,F:F,q:[x,y,z],r:r,k:k}}
/** a limb: [[point, radius], ..] drawn as one smooth tube with no beads where the pieces meet */
function ch(P,k,n){n=n||5;var q=[],i,j,t;function c(a,b,c1,d,t){return .5*(2*b+(c1-a)*t+(2*a-5*b+4*c1-d)*t*t+(3*b-a-3*c1+d)*t*t*t)}
 for(i=0;i<P.length-1;i++){var A=P[i?i-1:0],B=P[i],C=P[i+1],D=P[i+2<P.length?i+2:i+1];for(j=0;j<n;j++){t=j/n;q.push(c(A[0][0],B[0][0],C[0][0],D[0][0],t),c(A[0][1],B[0][1],C[0][1],D[0][1],t),c(A[0][2],B[0][2],C[0][2],D[0][2],t),c(A[1],B[1],C[1],D[1],t))}}
 var e=P[P.length-1];q.push(e[0][0],e[0][1],e[0][2],e[1]);return{t:3,q:q,k:k}}
function one(o,x,y,z){var a=o.a,px,py,pz;
 if(o.t===3){var Q=o.q,m=9;for(var i=0;i<Q.length-4;i+=4){var ux=Q[i+4]-Q[i],uy=Q[i+5]-Q[i+1],uz=Q[i+6]-Q[i+2];px=x-Q[i];py=y-Q[i+1];pz=z-Q[i+2];var T=(px*ux+py*uy+pz*uz)/(ux*ux+uy*uy+uz*uz+1e-9);T=T<0?0:T>1?1:T;px-=ux*T;py-=uy*T;pz-=uz*T;var w=Math.sqrt(px*px+py*py+pz*pz)-(Q[i+3]+(Q[i+7]-Q[i+3])*T);if(w<m)m=w}return m}
 if(o.t===0){var bx=o.b[0]-a[0],by=o.b[1]-a[1],bz=o.b[2]-a[2];px=x-a[0];py=y-a[1];pz=z-a[2];var t=(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz+1e-9);t=t<0?0:t>1?1:t;px-=bx*t;py-=by*t;pz-=bz*t;return Math.sqrt(px*px+py*py+pz*pz)-(o.r+(o.s-o.r)*t)}
 var c=o.c,F=o.F,X=x-c[0],Y=y-c[1],Z=z-c[2];px=X*F[0][0]+Y*F[0][1]+Z*F[0][2];py=X*F[1][0]+Y*F[1][1]+Z*F[1][2];pz=X*F[2][0]+Y*F[2][1]+Z*F[2][2];var q=o.q;
 if(o.t===1){var A=px/q[0],B=py/q[1],C=pz/q[2],k0=Math.sqrt(A*A+B*B+C*C),A2=A/q[0],B2=B/q[1],C2=C/q[2],k1=Math.sqrt(A2*A2+B2*B2+C2*C2);return k1<1e-6?-Math.min(q[0],q[1],q[2]):k0*(k0-1)/k1}
 px=Math.abs(px)-q[0]+o.r;py=Math.abs(py)-q[1]+o.r;pz=Math.abs(pz)-q[2]+o.r;var u=px>0?px:0,v=py>0?py:0,w=pz>0?pz:0;return Math.sqrt(u*u+v*v+w*w)+Math.min(Math.max(px,py,pz),0)-o.r}
/** groups: [{ m: material, k: melt, p: [shapes], f: extra(p, d) }]  ->  distance and material */
function box(g){g.bb=g.p.map(function(o){if(o.t===3){var b=[9,9,9,-9,-9,-9],Q=o.q;for(var i=0;i<Q.length;i+=4)for(var j=0;j<3;j++){b[j]=Math.min(b[j],Q[i+j]-Q[i+3]);b[j+3]=Math.max(b[j+3],Q[i+j]+Q[i+3])}return b}if(o.t===0){return[Math.min(o.a[0]-o.r,o.b[0]-o.s),Math.min(o.a[1]-o.r,o.b[1]-o.s),Math.min(o.a[2]-o.r,o.b[2]-o.s),Math.max(o.a[0]+o.r,o.b[0]+o.s),Math.max(o.a[1]+o.r,o.b[1]+o.s),Math.max(o.a[2]+o.r,o.b[2]+o.s)]}var r=Math.max(o.q[0],o.q[1],o.q[2])*(o.t===2?1.75:1);return[o.c[0]-r,o.c[1]-r,o.c[2]-r,o.c[0]+r,o.c[1]+r,o.c[2]+r]})}
function grp(g,x,y,z){if(!g.bb)box(g);var d=9,i,n=g.p.length,far=9;for(i=0;i<n;i++){var b=g.bb[i],ax=Math.max(b[0]-x,x-b[3],0),ay=Math.max(b[1]-y,y-b[4],0),az=Math.max(b[2]-z,z-b[5],0),lo=Math.sqrt(ax*ax+ay*ay+az*az);if(lo>.12){if(lo<far)far=lo;continue}var o=g.p[i],e=one(o,x,y,z),k=o.k==null?g.k:o.k,h=k-Math.abs(d-e);d=Math.min(d,e)-(h>0?h*h/(4*k):0)}if(far<d)d=far;return g.f&&d<.1?g.f(x,y,z,d):d}
function field(G){var hit={d:9,m:0,g:0};return function(x,y,z){hit.d=9;for(var i=0;i<G.length;i++){var d=grp(G[i],x,y,z);if(d<hit.d){hit.d=d;hit.m=G[i].m;hit.g=i}}return hit}}
function grad(g,x,y,z,e){e=e||.006;var a=grp(g,x+e,y,z)-grp(g,x-e,y,z),b=grp(g,x,y+e,z)-grp(g,x,y-e,z),c=grp(g,x,y,z+e)-grp(g,x,y,z-e),l=Math.sqrt(a*a+b*b+c*c)||1;return[a/l,b/l,c/l]}
/** surface nets, one group at a time */
function mesh(G,cell){var P=[],N=[],M=[],I=[];G.forEach(function(g){box(g);var lo=[9,9,9],hi=[-9,-9,-9];g.bb.forEach(function(b){for(var i=0;i<3;i++){lo[i]=Math.min(lo[i],b[i]);hi[i]=Math.max(hi[i],b[i+3])}});var c=g.c||cell,pad=c*2.2,nx=Math.ceil((hi[0]-lo[0]+2*pad)/c)+1,ny=Math.ceil((hi[1]-lo[1]+2*pad)/c)+1,nz=Math.ceil((hi[2]-lo[2]+2*pad)/c)+1,D=new Float32Array(nx*ny*nz),ix=new Int32Array(nx*ny*nz).fill(-1),x,y,z,X0=lo[0]-pad,Y0=lo[1]-pad,Z0=lo[2]-pad,B=4;D.fill(9);
 for(z=0;z<nz;z+=B)for(y=0;y<ny;y+=B)for(x=0;x<nx;x+=B){var h=B*c*.5;if(Math.abs(grp(g,X0+x*c+h,Y0+y*c+h,Z0+z*c+h))>c*B*1.35)continue;for(var k=z;k<Math.min(nz,z+B);k++)for(var j=y;j<Math.min(ny,y+B);j++)for(var i=x;i<Math.min(nx,x+B);i++)D[i+nx*(j+ny*k)]=grp(g,X0+i*c,Y0+j*c,Z0+k*c)}
 var S=[1,nx,nx*ny],q=[0,1,nx,nx+1,nx*ny,nx*ny+1,nx*ny+nx,nx*ny+nx+1],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(z=0;z<nz-1;z++)for(y=0;y<ny-1;y++)for(x=0;x<nx-1;x++){var o=x+nx*(y+ny*z),n=0,sx=0,sy=0,sz=0;for(var e=0;e<12;e++){var u=E[e][0],v=E[e][1],a=D[o+q[u]],b=D[o+q[v]];if(a===9||b===9||(a<0)===(b<0))continue;var t=a/(a-b);sx+=(u&1)+((v&1)-(u&1))*t;sy+=(u>>1&1)+((v>>1&1)-(u>>1&1))*t;sz+=(u>>2)+((v>>2)-(u>>2))*t;n++}
  if(n){var px=X0+(x+sx/n)*c,py=Y0+(y+sy/n)*c,pz=Z0+(z+sz/n)*c,w=grad(g,px,py,pz),dd=grp(g,px,py,pz);ix[o]=P.length/3;P.push(px-w[0]*dd,py-w[1]*dd,pz-w[2]*dd);N.push(w[0],w[1],w[2]);M.push(g.m)}}
 for(z=1;z<nz-1;z++)for(y=1;y<ny-1;y++)for(x=1;x<nx-1;x++){var o2=x+nx*(y+ny*z),a0=D[o2];if(a0===9)continue;for(var ax=0;ax<3;ax++){var b0=D[o2+S[ax]];if(b0===9||(a0<0)===(b0<0))continue;var u1=S[(ax+1)%3],v1=S[(ax+2)%3],A=ix[o2],B1=ix[o2-u1],C1=ix[o2-u1-v1],D1=ix[o2-v1];if(A<0||B1<0||C1<0||D1<0)continue;if(a0<0)I.push(A,B1,C1,A,C1,D1);else I.push(A,C1,B1,A,D1,C1)}}
 });return{p:P,n:N,m:M,i:I}}
return{V:V,ik:ik,rc:rc,ch:ch,el:el,bx:bx,grp:grp,field:field,grad:grad,mesh:mesh}}
function Q1VB(K,p){var V=K.V,S=p.s||{},h=S.h||1,u=function(v){return v*h};
var z={hipW:.088,shW:.158,waist:.16,chest:.24,neck:.092,ua:.27,fa:.245,th:.425,sh:.415,ft:.15,head:1,limb:1,tor:1};for(var q in S)if(q!=='h')z[q]=S[q];
var J={z:z,h:h,HF:p.hipF,CF:p.chestF,KF:p.headF},o=p.hip;
J.hip=o;J.w=V.at(o,p.hipF,0,u(z.waist),0);J.c=V.at(J.w,p.chestF,0,u(z.chest*.42),0);J.top=V.at(J.w,p.chestF,0,u(z.chest),0);J.neck=V.at(J.top,p.chestF,0,u(z.neck*.35),u(-.004));J.hd=V.at(J.neck,p.headF,0,u(z.neck+.09*z.head),u(.018));
['a','b'].forEach(function(s){var g=s==='a'?1:-1,sl=(p.shrug&&p.shrug[s])||0;
 J['H'+s]=V.at(o,p.hipF,u(z.hipW*g),u(-.03),0);J['S'+s]=V.at(J.w,p.chestF,u(z.shW*g*(1-sl*.12)),u(z.chest*.9+sl*.05),u((p.fwd&&p.fwd[s]||0)*.05));
 var A=K.ik(J['S'+s],p.hand[s],u(z.ua),u(z.fa),p.elbow[s]);J['E'+s]=A[0];J['W'+s]=A[1];
 var L=K.ik(J['H'+s],p.foot[s],u(z.th),u(z.sh),p.knee[s]);J['N'+s]=L[0];J['A'+s]=L[1];
 J['T'+s]=V.a(J['A'+s],V.n(p.toe[s]),u(z.ft))});
return J}
function Q1VL(cv,o){var gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return null;
var K=Q1V(),V=K.V,rc=K.rc,el=K.el,ch=K.ch;
var J=Q1VB(K,{s:{h:1,th:.45,sh:.44,ft:.17,neck:.12,shW:.15},hip:[0,0,0],hipF:V.f(-62,2,3),chestF:V.f(-46,-18,6),headF:V.f(-50,-16,2),hand:{a:[.58,.76,.14],b:[-.50,.86,-.06]},elbow:{a:[.5,.2,.3],b:[-.6,.4,-.2]},foot:{a:[-.86,-.04,.14],b:[.86,.03,-.18]},knee:{a:[-.4,.5,.2],b:[.3,-.6,-.3]},toe:{a:[-1,-.10,0],b:[1,.10,-.05]}});
var su=[],sk=[],H=J.HF,C=J.CF,F=J.KF,h=J.hd,G=[];
su.push(el(V.at(J.hip,H,0,.005,-.004),H,.132,.095,.092,.05),el(V.at(J.hip,H,.058,-.045,-.052),H,.074,.084,.070,.05),el(V.at(J.hip,H,-.058,-.045,-.052),H,.074,.084,.070,.05),el(V.x(J.hip,J.w,.8),H,.098,.12,.070,.07),el(V.at(J.w,C,0,.115,-.004),C,.118,.145,.086,.06),el(V.at(J.w,C,.05,.122,.054),C,.050,.054,.040,.05),el(V.at(J.w,C,-.05,.122,.054),C,.050,.054,.040,.05),ch([[J.w,.05],[J.top,.05],[J.neck,.041],[V.x(J.neck,h,.2),.039]],.045));
['a','b'].forEach(function(s){var S=J['S'+s],E=J['E'+s],W=J['W'+s],P=J['H'+s],N=J['N'+s],A=J['A'+s],T=J['T'+s],g=s==='a'?1:-1,d=V.n(V.s(W,E)),b=[0,-1,0];
su.push(ch([[V.at(J.top,C,.035*g,-.03,-.012),.045],[S,.050],[V.x(S,E,.35),.045],[V.x(S,E,.75),.037],[E,.034],[V.x(E,W,.25),.036],[V.x(E,W,.7),.027],[W,.0215]],.045));
su.push(ch([[P,.088],[V.x(P,N,.3),.087],[V.x(P,N,.62),.070],[V.x(P,N,.9),.054],[V.a(V.x(N,A,.1),b,.004),.050],[V.a(V.x(N,A,.3),b,.015),.056],[V.a(V.x(N,A,.55),b,.006),.043],[V.x(N,A,.85),.030],[A,.029],[V.a(V.x(A,T,.35),[0,1,0],.004),.031],[V.x(A,T,.7),.022],[T,.011]],.05));
G.push({m:1,k:.012,c:.011,p:[ch([[V.a(W,d,-.012),.0175],[V.a(W,d,.035),.022],[V.a(W,d,.075),.019]]),ch([[V.a(W,d,.06),.013],[V.a(V.a(W,d,.12),[0,.01,.01]),.009],[V.a(V.a(W,d,.165),[-.02*g,.025,.012]),.0055]]),ch([[V.a(W,d,.06),.012],[V.a(V.a(W,d,.11),[0,-.012,.012]),.009],[V.a(V.a(W,d,.145),[-.03*g,-.02,.02]),.0055]]),ch([[V.a(W,d,.02),.011],[V.a(V.a(W,d,.055),[-.01,-.012,.030]),.0075],[V.a(V.a(W,d,.09),[-.012,.0,.038]),.005]])]})});
sk.push(el(V.at(h,F,0,.026,-.010),F,.070,.088,.092,.03),el(V.at(h,F,0,-.042,.024),F,.048,.058,.054,.045),rc(J.neck,V.at(h,F,0,-.05,-.016),.037,.040,.03),ch([[V.at(h,F,0,.028,.076),.006],[V.at(h,F,0,.004,.088),.007],[V.at(h,F,0,-.014,.094),.009]],.014),el(V.at(h,F,0,-.038,.077),F,.018,.007,.011,.007),el(V.at(h,F,0,-.052,.074),F,.016,.007,.010,.007),el(V.at(h,F,0,-.082,.066),F,.018,.014,.016,.02));
G.unshift({m:0,k:.035,c:.019,p:su},{m:1,k:.02,c:.010,p:sk},{m:2,k:.012,c:.014,p:[el(V.at(h,F,0,.038,-.022),F,.077,.087,.092),el(V.at(h,F,0,.094,-.098),F,.042,.042,.042)]});
var M=K.mesh(G,.02);
var VS='attribute vec3 p,n,q;attribute float m;uniform mat3 R;uniform vec4 C;uniform vec2 S;varying vec3 vn,vp,vq;varying float vm;void main(){vec3 w=R*p;vn=R*n;vp=w;vq=q;vm=m;float d=1.-(w.z)*C.w;gl_Position=vec4((w.x-C.x)*C.z*S.x/d,(w.y-C.y)*C.z*S.y/d,-w.z*.28,1.);}';
var FS='precision highp float;varying vec3 vn,vp,vq;varying float vm;uniform float F,T,O,Z;uniform vec3 st,B;uniform vec3 fa,fb,fc;'
+'float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}vec3 h3(vec3 p){return vec3(h1(p),h1(p+7.7),h1(p+19.1));}'
+'float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}'
+'float bo(float a,float b,float c,float e){return smoothstep(b+e,b-e,abs(a-c));}'
// a studio round the dancer: a big soft light upper left, two tall strips, a warm strip behind, the violet stage below
+'vec3 env(vec3 r,float s){vec3 c=mix(vec3(.10,.05,.26),vec3(.20,.13,.42),smoothstep(-.7,.9,r.y));float a=atan(r.x,r.z);'
+'c+=vec3(1.,.97,.93)*2.1*bo(a,.34,-.72,.10+s)*bo(r.y,.34,.52,.10+s);c+=vec3(.85,.92,1.)*1.5*bo(a,.10,.55,.04+s)*bo(r.y,.62,.1,.14+s);c+=vec3(1.,.96,.92)*1.7*bo(a,.12,1.75,.08+s)*bo(r.y,.7,.12,.2+s);c+=vec3(1.,.45,.62)*1.1*bo(a,.2,-1.9,.1+s)*bo(r.y,.7,.05,.2+s);c+=vec3(.55,.25,1.)*.55*smoothstep(-.1,-.9,r.y);return c;}'
+'vec3 pal(float t){return .5+.5*cos(6.2831*(t+vec3(0.,.36,.68)));}'
+'vec2 uv(vec3 n,vec3 q){vec3 a=abs(n);return a.z>a.x&&a.z>a.y?q.xy:a.x>a.y?q.zy:q.xz;}'
+'void main(){vec3 n=normalize(vn);if(!gl_FrontFacing&&vm>2.5)n=-n;vec3 v=normalize(vec3(-vp.x*.12,-(vp.y-.3)*.12,1.));float nv=clamp(dot(n,v),0.,1.);vec3 r=reflect(-v,n);vec3 l=normalize(vec3(-.55,.75,.62));float df=clamp(dot(n,l)*.62+.38,0.,1.);float rim=pow(1.-nv,3.);vec3 c;float A=1.;'
+'if(vm>.5&&vm<1.5){c=st*(.28+.85*df)+vec3(1.,.8,.7)*rim*.35;c*=mix(vec3(1.),vec3(1.1,.9,.86),1.-df);float lp=length((vq-fa)*vec3(1.,1.75,1.));c=mix(c,vec3(.78,.10,.20)*(.45+.75*df),smoothstep(.0215,.0175,lp));vec3 e1=vq-fb;float ey=length(e1*vec3(1.,2.4,1.));c=mix(c,vec3(.10,.05,.06),smoothstep(.0185,.0150,ey)*smoothstep(.0036,.0012,abs(e1.y-e1.x*e1.x*0.-e1.z*e1.z*9.+.004)));c=mix(c,c*vec3(.80,.60,.66),smoothstep(.026,.008,ey)*.6);vec3 e2=vq-fc;c=mix(c,vec3(.13,.07,.07),smoothstep(.024,.020,length(e2*vec3(1.,1.6,1.)))*smoothstep(.0030,.0012,abs(e2.y+dot(e2.xz,e2.xz)*9.-.003)));}'
+'else if(vm>1.5&&vm<2.5){float g=no(vec3(vq.x*30.,vq.y*160.,vq.z*30.));c=vec3(.085,.05,.055)*(.5+df)+vec3(.55,.42,.40)*pow(max(dot(r,l),0.),7.)*(.35+.65*g)+vec3(.30,.2,.45)*rim*.7;}'
+'else{vec2 u=vm>2.5?vq.xy:uv(n,vq);'
+'if(F<.5){vec3 b=B;c=b*(.17+.80*df)+env(r,.16)*b*(.10+.50*O)+env(r,.05)*(.02+.15*O*O)+mix(b,vec3(1.),.4)*rim*.35;c*=1.-.05*step(.5,fract(u.x*260.))*(1.-O);}'
+'else if(F<1.5){vec3 b=vec3(.95,.62,.24);vec3 p=(vm>2.5?vec3(vq.xy,0.):vq)*22.*Z;vec3 i=floor(p);float d1=9.,d2=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(float(x),float(y),float(z));vec3 o=g+h3(i+g)*.9-fract(p);float d=dot(o,o);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}d1=sqrt(d1)+(no(vq*70.)-.5)*.16;float an=no(vq*48.);float ring=smoothstep(.56,.50,d1)*smoothstep(.27,.33,d1)*step(.30,an);float cor=smoothstep(.33,.27,d1);b=mix(b,vec3(.70,.34,.09),cor);b=mix(b,vec3(.07,.035,.02),ring);c=b*(.22+.86*df)+env(r,.2)*(.05+.10*b)+vec3(1.,.8,.5)*rim*.3;}'
+'else if(F<2.5){float s=26.*Z;vec2 g=u*vec2(s,s*1.35);float row=floor(g.y);vec2 f=vec2(fract(g.x+mod(row,2.)*.5)-.5,fract(g.y));float d=length(vec2(f.x*1.02,(f.y-1.)*.86));float sc=smoothstep(.78,.52,d);float hh=pow(1.-nv,1.)*.9+vq.x*.55+vq.y*.75+dot(n,l)*.45+d*.20;vec3 ir=pal(hh+.05);ir=mix(ir,vec3(.10,.85,.80),.28);c=ir*(.22+.62*df)+ir*env(r,.12)*.62+env(r,.04)*.16;c*=mix(.42,1.08,sc);c+=vec3(.9,1.,1.)*smoothstep(.10,.0,abs(d-.50))*.10;}'
+'else if(F<3.5){float s=40.*Z;vec2 g=u*s;g.x+=mod(floor(g.y),2.)*.5;vec2 i=floor(g),f=fract(g)-.5;vec3 rr=h3(vec3(i,floor(dot(abs(n),vec3(1.,2.,3.))*2.)))-.5;vec3 m=normalize(n+rr*.62);vec3 r2=reflect(-v,m);float d=length(f);vec3 b=B*mix(.92,1.08,rr.x+.5);float tw=pow(max(0.,dot(m,normalize(l+v))),18.);c=b*(.12+.45*df)+b*env(r2,.02)*.62+vec3(1.,.97,.9)*tw*1.3;c*=mix(.20,1.,smoothstep(.52,.44,d));c*=mix(.25,1.,smoothstep(.05,.09,d));}'
+'else if(F<4.5){float s=(vm>2.5?30.:34.)*Z;vec2 g=vec2(u.x+u.y*.62,u.x-u.y*.62)*s;vec2 f=abs(fract(g)-.5);float e=min(f.x,f.y);float w=.10+.05*(1.-nv);float ln=smoothstep(w+.03,w-.02,e);vec3 blk=B*(.25+.80*df)+env(r,.15)*(.06+.12*B);if(vm>2.5){A=max(ln,O);c=blk;}else{vec3 b=vec3(.075,.03,.16)*(.5+.9*df)+env(r,.14)*.16+vec3(.4,.25,.8)*rim*.3;c=mix(b,blk,ln);c=mix(c,blk,pow(1.-nv,2.2)*.6);}}'
+'else if(F<5.5){float cr=no(vq*vec3(9.,14.,9.))+.5*no(vq*31.)-.6;vec3 m=normalize(n+vec3(cr,no(vq*12.+5.)-.5,0.)*.95*O);float nm=clamp(dot(m,v),0.,1.);vec3 b=B;c=b*(.05+.34*clamp(dot(m,l)*.6+.4,0.,1.));c+=(b*1.5+.06)*pow(1.-nm,1.9)*.95*(.35+df);c+=(b*1.3+.12)*pow(max(dot(m,normalize(l+v)),0.),5.)*.26;}'
+'else if(F<6.5){vec3 b=B;vec3 m=normalize(n+vec3(no(vec3(u*150.,1.))-.5,no(vec3(u*150.,9.))-.5,0.)*.07*Z);vec3 e=env(reflect(-v,m),.03);c=b*e*1.02+b*.05+mix(b,vec3(1.),.5)*pow(max(dot(r,l),0.),30.)*.8+b*rim*.4;}'
+'else if(F<7.5){vec3 e=env(r,.0);c=B*(.3+.7*df)+e*mix(.55,1.,rim)*mix(vec3(1.),B*1.6+.4,.3)+vec3(1.)*pow(max(dot(r,l),0.),60.)*.9;}'
+'else if(F<8.5){vec2 p=u*Z-vec2(.0,.0);float a=atan(p.y,p.x),q=length(p);float t=a/6.2831*2.+q*4.6+no(vec3(p*22.,1.))*.16;float w=.5+.5*sin((a*7.+q*26.+no(vec3(p*30.,2.))*4.));vec3 b=pal(t*.5)*1.1;b=mix(b,vec3(1.,.97,.92),smoothstep(.80,.98,w)*.75);c=b*(.24+.82*df)+env(r,.2)*(.05+.16*b);}'
+'else if(F<9.5){vec2 p=u*22.*Z;vec2 i=floor(p),f=fract(p)-.5;float a=atan(f.y,f.x),d=length(f);float pt=.30+.09*cos(a*6.);float k=smoothstep(.035,.0,abs(d-pt)-.035)+smoothstep(.03,.0,abs(d-.14)-.02)+smoothstep(.07,.04,d);vec2 f2=fract(p+.5)-.5;float d3=length(f2);k+=smoothstep(.03,.0,abs(d3-.17)-.025)+smoothstep(.06,.03,d3);vec2 hx=abs(fract(p*5.)-.5);k=max(clamp(k,0.,1.),.42*step(.36,max(hx.x,hx.y)));vec3 b=B*(.35+.8*df);A=max(k,.0);c=b;}'
+'else if(F<10.5){float tw=.5+.5*sin((u.x+u.y*1.8)*620.*Z);float nn=no(vec3(u*vec2(40.,200.),1.));vec3 b=mix(B,B*1.9+.05,tw*.45*nn+.12);c=b*(.24+.86*df)+vec3(.5,.6,.8)*rim*.15;}'
+'else{vec2 g=u*52.*Z;g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-.5;float d=length(f*vec2(1.,1.25));vec3 b=B*(.24+.85*df);c=b*mix(.22,1.,smoothstep(.20,.30,d));c+=B*.25*smoothstep(.10,.0,abs(d-.36));}}'
+'if(vm>2.5&&!gl_FrontFacing)c*=.72;c=c/(1.+max(max(c.r,c.g),c.b)*.16);gl_FragColor=vec4(pow(c,vec3(.80)),1.)*A;}';
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)&&window.console)console.warn(gl.getShaderInfoLog(x));return x}
var P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return null;gl.useProgram(P);
var L={};['p','n','q','m'].forEach(function(a){L[a]=gl.getAttribLocation(P,a)});var U={};['R','C','S','F','T','O','Z','B','st','fa','fb','fc'].forEach(function(a){U[a]=gl.getUniformLocation(P,a)});
function pack(p,n,q,m){var N=p.length/3,f=new Float32Array(N*10);for(var i=0;i<N;i++){for(var k=0;k<3;k++){f[i*10+k]=p[i*3+k];f[i*10+3+k]=n[i*3+k];f[i*10+6+k]=q[i*3+k]}f[i*10+9]=m.length?m[i]:m}return f}
var bV=gl.createBuffer(),bI=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bV);gl.bufferData(gl.ARRAY_BUFFER,pack(M.p,M.n,M.p,M.m),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bI);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(M.i),gl.STATIC_DRAW);
// the sheet
var NU=110,NV=16,cP=new Float32Array(NU*NV*3),cN=new Float32Array(NU*NV*3),cQ=new Float32Array(NU*NV*3),cI=[],cV=gl.createBuffer(),cB=gl.createBuffer(),ha=V.a(J.Wa,V.n(V.s(J.Wa,J.Ea)),.10),hb=V.a(J.Wb,V.n(V.s(J.Wb,J.Eb)),.10);
var KP=[[hb[0]-.10,hb[1]-.10,hb[2]-.02],[hb[0],hb[1],hb[2]],[hb[0]+.24,hb[1]+.045,hb[2]-.12],[.06,hb[1]+.07,-.24],[ha[0]-.22,ha[1]+.09,ha[2]-.18],[ha[0],ha[1],ha[2]],[ha[0]+.34,ha[1]+.10,ha[2]-.10],[ha[0]+.74,ha[1]-.10,ha[2]-.16],[ha[0]+1.18,ha[1]+.08,ha[2]-.12],[ha[0]+1.66,ha[1]-.05,ha[2]-.2],[ha[0]+2.2,ha[1]+.08,ha[2]-.2]];
function cr(a,b,c,d,t){return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)}
for(var i=0;i<NU-1;i++)for(var j=0;j<NV-1;j++){var a=i*NV+j;cI.push(a,a+NV,a+1,a+1,a+NV,a+NV+1)}
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,cB);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(cI),gl.STATIC_DRAW);
function sheet(t){var i,j,k,n=KP.length-1;for(i=0;i<NU;i++){var u=i/(NU-1)*n,s=Math.min(n-1,Math.floor(u)),f=u-s,p=[];for(k=0;k<3;k++)p[k]=cr(KP[Math.max(0,s-1)][k],KP[s][k],KP[s+1][k],KP[Math.min(n,s+2)][k],f);
 var fr=Math.min(1,Math.max(0,(u-5)/3)),ln=u*.33,hold=Math.min(Math.abs(u-1),Math.abs(u-5));hold=Math.min(1,hold/1.1);p[1]+=fr*.05*Math.sin(ln*4.2-t*2.1);p[2]+=fr*.05*Math.cos(ln*3.6-t*1.8);
 for(j=0;j<NV;j++){var v=j/(NV-1),W=.60*(.42+.58*hold),an=.62+.42*Math.sin(ln*3.4-t*1.7)*(.25+.75*fr)-v*.35,o=(i*NV+j)*3,wv=(.014+.050*v)*(.45+.55*hold)*Math.sin(ln*11.5+v*2.6-t*2.6)+(.040*v)*Math.sin(ln*5.3-v*3.4-t*1.9+1.)+.010*Math.sin(ln*24.+v*7.-t*3.1)*(1.-.4*hold);
  cP[o]=p[0]+v*.06+wv*.5;cP[o+1]=p[1]-Math.cos(an)*W*v+wv*.35;cP[o+2]=p[2]-Math.sin(an)*W*v*(u<5.4?1:.75)+wv*1.6;cQ[o]=ln;cQ[o+1]=v*.60;cQ[o+2]=0}}
 for(i=0;i<NU;i++)for(j=0;j<NV;j++){var A=(Math.min(NU-1,i+1)*NV+j)*3,B=(Math.max(0,i-1)*NV+j)*3,D=(i*NV+Math.min(NV-1,j+1))*3,E=(i*NV+Math.max(0,j-1))*3,x1=cP[A]-cP[B],y1=cP[A+1]-cP[B+1],z1=cP[A+2]-cP[B+2],x2=cP[D]-cP[E],y2=cP[D+1]-cP[E+1],z2=cP[D+2]-cP[E+2],nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2,l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1,q=(i*NV+j)*3;cN[q]=-nx/l;cN[q+1]=-ny/l;cN[q+2]=-nz/l}}
function at(){gl.vertexAttribPointer(L.p,3,gl.FLOAT,false,40,0);gl.vertexAttribPointer(L.n,3,gl.FLOAT,false,40,12);gl.vertexAttribPointer(L.q,3,gl.FLOAT,false,40,24);gl.vertexAttribPointer(L.m,1,gl.FLOAT,false,40,36);for(var a in L)gl.enableVertexAttribArray(L[a])}
var NA=['solid','leopard','hologram','sequin','mesh','velvet','foil','vinyl','tiedye','lace','denim','spacer'],st={c:o.cloth,y:0};
function hx(c){return[1,3,5].map(function(i){return Math.pow(parseInt(c.slice(i,i+2),16)/255,1.25)})}
function cl(c){var b=hx(c[1]||'#ffffff');gl.uniform1f(U.F,NA.indexOf(c[0]));gl.uniform3f(U.B,b[0],b[1],b[2]);gl.uniform1f(U.O,c[2]==null?.6:c[2]);gl.uniform1f(U.Z,c[3]||1)}
function pt(u,x,y,z){var q=V.at(h,F,x,y,z);gl.uniform3f(u,q[0],q[1],q[2])}pt(U.fa,0,-.045,.082);pt(U.fb,.040,.006,.066);pt(U.fc,.040,.030,.068);
gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);gl.uniform3f(U.st,.84,.56,.42);
function draw(t){var r=Math.min(2,window.devicePixelRatio||1),w=Math.round(cv.clientWidth*r),hh=Math.round(cv.clientHeight*r);if(!w||!hh)return;if(w!==cv.width||hh!==cv.height){cv.width=w;cv.height=hh}gl.viewport(0,0,w,hh);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 var fit=o.fit(cv.clientWidth,cv.clientHeight),y=st.y+Math.sin(t*.5)*.05,c=Math.cos(y),s=Math.sin(y),px=.012*Math.sin(t*.9),pc=Math.cos(px),ps=Math.sin(px);
 gl.uniformMatrix3fv(U.R,false,[c*pc,ps,-s*pc,-c*ps,pc,s*ps,s,0,c]);gl.uniform4f(U.C,fit[0],fit[1]-.02*Math.sin(t*1.1),1,.10);gl.uniform2f(U.S,2/(fit[2]*w/hh),2/fit[2]);cl(st.c);
 gl.bindBuffer(gl.ARRAY_BUFFER,bV);at();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bI);gl.drawElements(gl.TRIANGLES,M.i.length,gl.UNSIGNED_SHORT,0);
 sheet(t);gl.bindBuffer(gl.ARRAY_BUFFER,cV);gl.bufferData(gl.ARRAY_BUFFER,pack(cP,cN,cQ,3),gl.DYNAMIC_DRAW);at();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,cB);gl.drawElements(gl.TRIANGLES,cI.length,gl.UNSIGNED_SHORT,0)}
/** a folded piece of cloth, 0.42 m across, copied into an ordinary canvas */
function swatch(to,c,sd,sp){sp=sp||.42;var n=to.width,m=to.height,i,j,E=sp>1?150:46,Y=46,p=[],nn=[],q=[],ix=[];cv.width=n;cv.height=m;sd=sd||0;function z(x,y){var a=x*.8+y*.6+.25*Math.sin(y*3.+sd),b=x*.7-y*.7;return .034*Math.sin(a*9.+sd*1.7+.8*Math.sin(b*4.+sd))+.012*Math.sin(b*13.+sd*2.3+a*3.)}
 for(i=0;i<=E;i++)for(j=0;j<=Y;j++){var x=(i/E-.5)*sp*1.19,y=(j/Y-.5)*sp*1.19*m/n,e=.004;p.push(x,y,z(x*2.4,y*2.4));var a=(z((x-e)*2.4,y*2.4)-z((x+e)*2.4,y*2.4))/(2*e),b=(z(x*2.4,(y-e)*2.4)-z(x*2.4,(y+e)*2.4))/(2*e),l=Math.sqrt(a*a+b*b+1);nn.push(a/l,b/l,1/l);q.push(x+(c[0]==='tiedye'?.03:0),y,0);if(i<E&&j<Y){var k=i*(Y+1)+j;ix.push(k,k+Y+1,k+1,k+1,k+Y+1,k+Y+2)}}
 gl.viewport(0,0,n,m);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix3fv(U.R,false,[1,0,0,0,1,0,0,0,1]);gl.uniform4f(U.C,0,0,1,0);gl.uniform2f(U.S,2/sp,2/(sp*m/n));cl(c);
 gl.bindBuffer(gl.ARRAY_BUFFER,cV);gl.bufferData(gl.ARRAY_BUFFER,pack(p,nn,q,3),gl.DYNAMIC_DRAW);at();var tb=swatch.b||(swatch.b=gl.createBuffer());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,tb);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);var g=to.getContext('2d');g.fillStyle=c[4]||'#1c0b4a';g.fillRect(0,0,n,m);g.drawImage(cv,0,0)}
return{draw:draw,swatch:swatch,set:function(c){st.c=c},st:st,tris:M.i.length/3}}
(function(){var cv=document.querySelector('[data-leap]');if(!cv)return;var still=matchMedia('(prefers-reduced-motion:reduce)').matches,bs=[].slice.call(document.querySelectorAll('[data-g]')),say=document.querySelector('[data-say]'),go=document.querySelector('[data-go]'),G=bs.map(function(b){return JSON.parse(b.dataset.g)}),L=null,box=cv.parentNode;
// keep the dancer clear of the words on wide screens, whole on phones
function fit(w,h){if(w<880){var k=Math.min(w/2.13,h/1.52);return[.02-(w/2/k-1.065)*0,.545,h/k]}var l=(w-Math.min(1180,w-40))/2,x0=l+452,q=Math.min(h/1.62,(w-x0-8)/2.10);var px=Math.max(x0+1.05*q,Math.min(w-1.12*q,l+452+(Math.min(1180,w-40)-440)/2));return[-(px-w/2)/q,.475,h/q]}
try{L=window.WebGLRenderingContext?Q1VL(cv,{cloth:G[0].c,fit:fit}):null}catch(e){L=null}
function pick(i){bs.forEach(function(b,j){b.setAttribute('aria-pressed',i===j)});say.textContent=G[i].d;go.textContent=G[i].l;go.href=G[i].href;if(L){L.set(G[i].c);tell(i);L.draw(t0)}}
// the roll further down is the same cloth
function tell(i){var c=document.createElement('canvas');c.width=1500;c.height=250;L.swatch(c,G[i].c,i,2.5);window.Q1CLOTH=c;dispatchEvent(new Event('q1cloth'))}
bs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});
var run=0,t0=1.2,last=0;if(!L){box.style.display='none';return}
bs.forEach(function(b,i){L.swatch(b.querySelector('canvas'),G[i].c,i)});var ss=[].slice.call(document.querySelectorAll('.q1sm canvas')),paint=function(){ss.forEach(function(c,i){L.swatch(c,JSON.parse(c.dataset.c),i+3)});ss=[];L.draw(t0)};tell(0);if('IntersectionObserver'in window&&!still){var ob=new IntersectionObserver(function(e){if(e[0].isIntersecting){ob.disconnect();paint()}},{rootMargin:'900px'});ob.observe(document.querySelector('.q1sm'))}else paint();
function loop(t){run=0;if(!on)return;var dt=Math.min(.05,(t-last)/1000||0);last=t;t0+=dt;if(!held){vy*=.94;L.st.y+=vy;L.st.y-=L.st.y*.02}L.draw(t0);run=requestAnimationFrame(loop)}
var on=!still,held=0,vy=0,px=0;function start(){if(on&&!run){last=performance.now();run=requestAnimationFrame(loop)}}
L.draw(t0);if(!still){if('IntersectionObserver'in window)new IntersectionObserver(function(e){on=e[0].isIntersecting;start()}).observe(cv);else start();document.addEventListener('visibilitychange',function(){on=!document.hidden;start()})}
addEventListener('resize',function(){if(!run)L.draw(t0)});
cv.addEventListener('pointerdown',function(e){held=1;px=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',function(e){if(!held)return;vy=(e.clientX-px)*.008;px=e.clientX;L.st.y+=vy;if(!run)L.draw(t0)});['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){held=0})})})();
(function(){var u=document.querySelector('.q1sm');if(!u)return;var fs=[].slice.call(document.querySelectorAll('[data-f]')),bs=[].slice.call(u.querySelectorAll('button')),box=document.querySelector('.q1sm__c'),c=box.querySelector('[data-count]'),l=box.querySelector('[data-list]'),a=box.querySelector('[data-send]'),e0=[c.textContent,l.textContent],free=+u.dataset.free,max=+u.dataset.max;
fs.forEach(function(f){f.addEventListener('click',function(){fs.forEach(function(o){o.setAttribute('aria-pressed',o===f)});u.querySelectorAll('li').forEach(function(x){x.hidden=f.dataset.f!=='all'&&x.dataset.k.split(' ').indexOf(f.dataset.f)<0})})});
bs.forEach(function(b){b.addEventListener('click',function(){var was=b.getAttribute('aria-pressed')==='true',L=bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'});if(!was&&L.length>=max)return;b.setAttribute('aria-pressed',!was);L=bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.dataset.n});var n=L.length;box.dataset.n=n;if(!n){c.textContent=e0[0];l.textContent=e0[1];return}
c.textContent=n+(n===1?' sample, free':n<=free?' samples, free':' samples, '+free+' free and $'+(n-free)+' for the rest');l.textContent=L.join(', ')+(n===max?'. That is the most in one request.':'');a.href='mailto:'+u.dataset.mail+'?subject='+encodeURIComponent('Fabric samples')+'&body='+encodeURIComponent('Hello,\n\nPlease send me samples of:\n'+L.map(function(x){return'- '+x}).join('\n')+'\n\nColors or style numbers I have in mind:\n\nMy name and mailing address:\n')})})})();
(function(){var r=document.querySelector('[data-yards]');if(!r)return;var O=JSON.parse(r.dataset.yards),i=r.querySelector('input'),box=document.querySelector('[data-roll]'),cv=box.querySelector('canvas'),x=cv.getContext('2d'),Q=function(q){return r.querySelector('['+q+']')},max=+i.max;
function tile(X,Y,w,h){var c=window.Q1CLOTH;x.save();x.clip();if(c)x.drawImage(c,X,Y,h*6,h);else{x.fillStyle='#f2591a';x.fillRect(X,Y,w,h)}x.restore()}
function draw(){var y=+i.value,W=box.clientWidth+(document.documentElement.clientWidth-box.clientWidth)/2,h=box.clientHeight,d=Math.min(2,window.devicePixelRatio||1);cv.width=W*d;cv.height=h*d;cv.style.width=W+'px';x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,h);var S=h/250,rad=(46-20*(y-1)/(max-1))*Math.max(.75,S),cx=8+rad,x0=cx+rad*.86,full=(W-x0-26)*(.12+.88*Math.pow((y-1)/(max-1),.62)),top=16,bot=h-36,g,k;
 function edge(){x.beginPath();x.moveTo(cx,top+3);for(k=0;k<=60;k++)x.lineTo(cx+(full+x0-cx)*k/60,top+4+2.4*Math.sin(k*.55+1));for(k=60;k>=0;k--)x.lineTo(cx+(full+x0-cx)*k/60,bot-4+2.4*Math.sin(k*.62));x.closePath()}
 x.save();x.shadowColor='rgba(23,11,61,.34)';x.shadowBlur=16;x.shadowOffsetY=9;edge();x.fillStyle='#fff';x.fill();x.restore();edge();tile(cx,top-2,full+x0-cx,bot-top+4);edge();g=x.createLinearGradient(x0,0,x0+60*S,0);g.addColorStop(0,'rgba(10,2,40,.55)');g.addColorStop(1,'rgba(10,2,40,0)');x.fillStyle=g;x.fill();
 // a mark for every yard
 x.fillStyle='#170b3d';x.font='600 15px Figtree,sans-serif';x.textAlign='center';for(k=1;k<=y;k++){var X=x0+full*k/y,st=full/y>24?1:full/y>11?5:10,b=k===y||(k%st===0&&full/y*(y-k)>28);if(!b&&full/y<5)continue;x.fillRect(X-1,bot+2,2,b?10:5);if(b)x.fillText(k,X,h-7)}
 // the roll on its tube
 g=x.createLinearGradient(cx-10,0,cx+10,0);g.addColorStop(0,'#8a6d42');g.addColorStop(.4,'#dcc094');g.addColorStop(1,'#77592f');x.fillStyle=g;x.fillRect(cx-9*S-2,0,18*S+4,h-18);
 function roll(){x.beginPath();x.moveTo(cx-rad,top);x.quadraticCurveTo(cx,top-9,cx+rad,top);x.lineTo(cx+rad,bot);x.quadraticCurveTo(cx,bot+9,cx-rad,bot);x.closePath()}
 x.save();x.shadowColor='rgba(23,11,61,.45)';x.shadowBlur=18;x.shadowOffsetX=7;x.shadowOffsetY=6;roll();x.fillStyle='#444';x.fill();x.restore();roll();tile(cx-rad,top-8,rad*2,bot-top+16);roll();g=x.createLinearGradient(cx-rad,0,cx+rad,0);[[0,'rgba(8,0,30,.72)'],[.22,'rgba(8,0,30,.08)'],[.36,'rgba(255,255,255,.42)'],[.5,'rgba(255,255,255,.04)'],[.72,'rgba(8,0,30,.22)'],[1,'rgba(8,0,30,.78)']].forEach(function(q){g.addColorStop(q[0],q[1])});x.fillStyle=g;x.fill();
 var big=y>=O.bulk,o=big?O.big:O.small;Q('data-y').textContent=y+(y===1?' yard':' yards');Q('data-ft').textContent=(y*3)+' feet of cloth, about '+(Math.round(y*.9144*10)/10)+' meters.';Q('data-h').textContent=o[0];Q('data-t').textContent=o[1];r.classList.toggle('is-big',big)}
i.addEventListener('input',draw);addEventListener('q1cloth',draw);addEventListener('resize',draw);draw();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw)})();