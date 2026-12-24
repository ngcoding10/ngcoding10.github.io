window.HOURS = [null,[["07:00","17:00"]],[["07:00","17:00"]],[["07:00","17:00"]],[["07:00","17:00"]],[["07:00","17:00"]],[["07:00","13:00"]]];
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

(function(){var TB=new Float32Array(65536),sd=9,i;for(i=0;i<65536;i++){sd=(sd*16807)%2147483647;TB[i]=sd/2147483647}
function n2(a,b){var X=Math.floor(a),Y=Math.floor(b),u=a-X,v=b-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);var p=TB[((Y&255)<<8)|(X&255)],q=TB[((Y&255)<<8)|((X+1)&255)],r=TB[(((Y+1)&255)<<8)|(X&255)],s=TB[(((Y+1)&255)<<8)|((X+1)&255)];return p+(q-p)*u+(r-p)*v+(p-q-r+s)*u*v}
function hs(a,b){return TB[((a*131+b*7919+917)&65535)]}function cl(v){return v<0?0:v>1?1:v}
var H=document.querySelector('[data-sand]');if(H){var O=JSON.parse(H.dataset.sand),R=H.querySelector('.sd__r'),cv=R.querySelector('canvas'),x=cv.getContext('2d'),mc=R.querySelector('[data-m]'),say=H.querySelector('[data-say]'),all=H.querySelector('[data-all]'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var bare=false,W,N,cw,ch,q,yb,hy,f,ZN=5,ZB=14,E=5,OLD,RAW,GR,UU,ZZ,LIT,RF=[],im,LW=2.1,MW=220,MH=60,mask=new Float32Array(MW*MH),UM=22,pos={u:0,z:7.4},st={s:0,f:-1,a:0},wide;
function hex(h){return[1,3,5].map(function(k){return parseInt(h.substr(k,2),16)})}
function setup(){cw=R.clientWidth;ch=R.clientHeight;wide=innerWidth>=900;q=Math.min(wide?1.15:2,(wide?1500:860)/cw);W=Math.round(cw*q);N=Math.round(ch*q);cv.width=W;cv.height=N;yb=Math.round(N*(wide?.62:.36));hy=yb-(N-yb)*ZN/(ZB-ZN);f=(N-hy)*ZN/E;wall();floor();draw()}
function ux(X,z){return(X-W*(wide?.56:.5))*z/f}function sx(u,z){return u*f/z+W*(wide?.56:.5)}function sy(z){return hy+f*E/z}
// wall, window, skirting: drawn once, also what the floor mirrors
var wl,win;function wall(){wl=document.createElement('canvas');wl.width=W;wl.height=N;var g=wl.getContext('2d'),c=hex(O.w),k=(N-yb)/400,ft=f/ZB,g1=g.createLinearGradient(0,0,W,0);function sh(m){return'rgb('+c.map(function(v){return Math.round(Math.min(255,v*m))})+')'}g1.addColorStop(0,sh(1));g1.addColorStop(.55,sh(1));g1.addColorStop(1,sh(.93));g.fillStyle=g1;g.fillRect(0,0,W,yb+2);
 var ww=(wide?5:4)*ft,x0=wide?W*.70:W*.5-ww/2+W*.12,wt=yb-(wide?8.7:6.4)*ft,wb=yb-1.9*ft;win=[ux(x0,ZB),ux(x0+ww,ZB),(yb-wb)/ft,(yb-wt)/ft];
 g.fillStyle='rgba(22,36,79,.10)';g.fillRect(x0-.35*ft+6*k,wt-.35*ft+8*k,ww+.7*ft,wb-wt+.7*ft);g.fillStyle='#fff';g.fillRect(x0-.38*ft,wt-.4*ft,ww+.76*ft,wb-wt+.5*ft);
 var s=g.createLinearGradient(0,wt,0,wb);s.addColorStop(0,'#bfe0f5');s.addColorStop(1,'#fdfaf0');g.fillStyle=s;g.fillRect(x0,wt,ww,wb-wt);g.save();g.beginPath();g.rect(x0,wt,ww,wb-wt);g.clip();
 // the houses across the street
 [[-.1,.42,.50,'#b9684e'],[.34,.36,.38,'#a4543f'],[.70,.5,.46,'#c98e6b']].forEach(function(b,n){var X=x0+b[0]*ww,w=b[1]*ww,y=wt+(wb-wt)*b[2];g.fillStyle=b[3];g.fillRect(X,y,w,wb-y);g.fillStyle='rgba(255,240,220,.75)';g.fillRect(X-2*k,y-5*k,w+4*k,7*k);for(var r=0;r<5;r++)for(var p=0;p<3;p++){g.fillStyle=(r+p+n)%4===0?'#ffe9ae':'rgba(28,40,62,.62)';g.fillRect(X+w*(.14+p*.29),y+(16+r*34)*k*.9,w*.15,20*k*.9)}});
 g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(x0+ww*.1,wb);g.lineTo(x0+ww*.42,wt);g.lineTo(x0+ww*.6,wt);g.lineTo(x0+ww*.28,wb);g.fill();g.restore();
 g.fillStyle='#fff';g.fillRect(x0,wt+(wb-wt)/2-.10*ft,ww,.2*ft);g.fillRect(x0+ww/2-.05*ft,wt,.1*ft,wb-wt);g.fillStyle='rgba(22,36,79,.18)';g.fillRect(x0,wt+(wb-wt)/2+.10*ft,ww,.05*ft);g.fillRect(x0,wt,ww,.07*ft);g.fillRect(x0,wt,.07*ft,wb-wt);g.fillStyle='#fff';g.fillRect(x0-.6*ft,wb,ww+1.2*ft,.22*ft);g.fillStyle='rgba(22,36,79,.20)';g.fillRect(x0-.6*ft,wb+.22*ft,ww+1.2*ft,.06*ft);
 // radiator
 var rx=x0+ww*.1,rw=ww*.8,ry=yb-1.5*ft,n=Math.round(rw/(.34*ft));g.fillStyle='rgba(22,36,79,.16)';g.fillRect(rx-.05*ft,ry+.1*ft,rw+.25*ft,1.4*ft);for(var a=0;a<n;a++){var X=rx+a*rw/n,v=g.createLinearGradient(X,0,X+rw/n,0);v.addColorStop(0,'#aeb8c4');v.addColorStop(.35,'#f7f9fb');v.addColorStop(1,'#98a3b2');g.fillStyle=v;var r=rw/n*.42;g.beginPath();g.moveTo(X+1,ry+r);g.arcTo(X+1,ry,X+r,ry,r);g.arcTo(X+rw/n-1,ry,X+rw/n-1,ry+r,r);g.lineTo(X+rw/n-1,yb-.12*ft);g.lineTo(X+1,yb-.12*ft);g.fill()}
 g.fillStyle='#fff';g.fillRect(0,yb-.55*ft,rx-.1*ft,.56*ft);g.fillRect(rx+rw+.15*ft,yb-.55*ft,W,.56*ft);g.fillStyle='rgba(22,36,79,.20)';g.fillRect(0,yb-.57*ft,rx-.1*ft,1.5*k);g.fillRect(rx+rw+.15*ft,yb-.57*ft,W,1.5*k);g.fillRect(0,yb-.14*ft,rx-.1*ft,1.2*k);g.fillRect(rx+rw+.15*ft,yb-.14*ft,W,1.2*k);
 // softer and softer copies for the shine
 RF=[g.getImageData(0,0,W,yb).data];[7,26].forEach(function(z){var a=document.createElement('canvas');a.width=Math.max(4,W/(z*.6)|0);a.height=Math.max(4,yb/z|0);var A=a.getContext('2d');A.imageSmoothingEnabled=true;A.drawImage(wl,0,0,W,yb,0,0,a.width,a.height);var b=document.createElement('canvas');b.width=W;b.height=yb;var B=b.getContext('2d');B.imageSmoothingEnabled=true;B.drawImage(a,0,0,W,yb);RF.push(B.getImageData(0,0,W,yb).data)})}
function floor(){var n=W*(N-yb),j=0,X,Y;OLD=new Uint8ClampedArray(n*3);RAW=new Uint8ClampedArray(n*3);GR=new Float32Array(n);UU=new Float32Array(n);ZZ=new Float32Array(N-yb);LIT=new Float32Array(n);im=x.createImageData(W,N-yb);var bw=.36;
 for(Y=yb;Y<N;Y++){var z=f*E/(Y+.5-hy);ZZ[Y-yb]=z;var px=z/f,far=cl((z-6)/9);for(X=0;X<W;X++,j++){var u=ux(X,z);UU[j]=u;var b=Math.floor(u/bw),fu=u/bw-b,len=3.2+hs(b,1)*3.4,v=z+hs(b,2)*9,e=Math.floor(v/len),fv=v/len-e,id=hs(b,e+20);
  var g1=n2(u*34+id*90,v*1.1+id*40),g2=n2(u*90+id*70,v*2.4),arc=.5+.5*Math.sin((n2(fu*2.2+id*30,v*.42+id*50)*9+Math.abs(fu-.5)*7)*2.1),gr=(g1*.45+g2*.25*(1-far)+arc*.38)*(1-far*.45)+far*.24;
  var gap=Math.min(fu,1-fu)*bw,gp=1-cl(gap/(.012+px*.9)),en=Math.min(fv,1-fv)*len;gp=Math.max(gp,1-cl(en/(.02+px*2.2)));var G=1-gp*.62*(1-far*.35);
  var t=.80+.24*id,a=[240,210,168];RAW[j*3]=a[0]*(t+.10-gr*.15)*G;RAW[j*3+1]=a[1]*(t+.09-gr*.20)*G;RAW[j*3+2]=a[2]*(t+.07-gr*.27)*G;GR[j]=gr*(.8+.5*id);
  // the old one: dark varnish, grey paths, scratches, a ring or two
  var p=n2(u*.34+5,z*.30+3),wear=cl((p-.44)*4.2)*(.5+.5*n2(u*3+9,v*.9)),o=(.62+.36*id)*(1.08-gr*.55)*(G*G),r0=98,g0=54,b0=28;r0+=(128-r0)*wear;g0+=(112-g0)*wear;b0+=(96-b0)*wear;var sc=n2(u*70+v*9,v*1.3+u*6);if(sc>.80)o*=1+(sc-.80)*2.6*(1-far);var bl=n2(u*1.1+40,z*.9+11);if(bl>.68)o*=1-(bl-.68)*1.7;
  var d=Math.hypot(u+1.9,(z-6.6)*1.02),ring=Math.exp(-Math.pow((d-.52)/.05,2))+.6*Math.exp(-Math.pow((Math.hypot(u-2.9,z-8.2)-.42)/.05,2));o*=1-.42*ring;OLD[j*3]=r0*o;OLD[j*3+1]=g0*o;OLD[j*3+2]=b0*o;
  // sun through the window
  var dz=ZB-z,hh=dz*.62,uu=u+dz*.46,L=0;if(hh>win[2]-.3&&hh<win[3]+.3&&uu>win[0]-.3&&uu<win[1]+.3){var S=.10+dz*.012,ss=function(t){return cl(t/S+.5)};L=ss(hh-win[2])*ss(win[3]-hh)*ss(uu-win[0])*ss(win[1]-uu)*(1-.8*(1-cl((Math.abs(uu-(win[0]+win[1])/2)-.05)/S)))*(1-.8*(1-cl((Math.abs(hh-(win[2]+win[3])/2)-.10)/S)))}LIT[j]=L}}}
function draw(){x.drawImage(wl,0,0);var D=im.data,j=0,k,X,Y,S=O.st[st.s],F=st.f<0?[0,0]:O.f[st.f],A=st.a,rA=RF[F[1]<.2?0:F[1]<.6?1:2];
 for(Y=0;Y<N-yb;Y++){var z=ZZ[Y],mz=(z-ZN+.6)/(ZB-ZN+.6)*MH,m0=Math.max(0,Math.min(MH-1,mz|0)),yw=Math.max(0,Math.min(yb-1,Math.round(hy+f*(E-E*(ZB-z)/z)/ZB))),fr=.16+.84*Math.pow(1-Math.sin(Math.atan2(E,z)),2.2)*2.1,dim=.86+.14*cl((z-ZN)/3);
  for(X=0;X<W;X++,j++){var mu=(UU[j]+UM)/(2*UM)*MW,mi=Math.max(0,Math.min(MW-2,mu|0)),t=cl(mu-mi),m=bare?1:mask[m0*MW+mi]*(1-t)+mask[m0*MW+mi+1]*t;m=cl(m);var a=j*3,r=RAW[a],g=RAW[a+1],b=RAW[a+2];
   if(A>0){var dk=GR[j]*.5,k0=1-A*(1-S[0]*(1-dk*(1-S[0]))),k1=1-A*(1-S[1]*(1-dk*(1-S[1]))),k2=1-A*(1-S[2]*(1-dk*(1-S[2])));r*=k0;g*=k1*(1-.03*A);b*=k2*(1-.12*A)}
   r=OLD[a]+(r-OLD[a])*m;g=OLD[a+1]+(g-OLD[a+1])*m;b=OLD[a+2]+(b-OLD[a+2])*m;var li=dim*(.90+.34*LIT[j]);r*=li*1.02;g*=li;b*=li*(1-.05*LIT[j]);
   if(A>0&&F[0]>0){var w=(yw*W+X)*4,s=Math.min(.78,F[0]*fr)*A*m;r+=(rA[w]*.96-r*.55)*s;g+=(rA[w+1]*.96-g*.55)*s;b+=(rA[w+2]*.96-b*.55)*s}else if(m<.5){var w2=(yw*W+X)*4,rr=RF[2],s2=.10*fr*(1-m);r+=(rr[w2]-r)*s2;g+=(rr[w2+1]-g)*s2;b+=(rr[w2+2]-b)*s2}
   k=j*4;D[k]=r;D[k+1]=g;D[k+2]=b;D[k+3]=255}}
 x.putImageData(im,0,yb);var g=x.createLinearGradient(0,yb,0,yb+14*q);g.addColorStop(0,'rgba(30,16,8,.42)');g.addColorStop(1,'rgba(30,16,8,0)');x.fillStyle=g;x.fillRect(0,yb,W,14*q)}
function put(tilt){var s=f/pos.z/q*1.95/260,X=sx(pos.u,pos.z)/q,Y=sy(pos.z)/q;mc.style.transform='translate('+(X-130*s)+'px,'+(Y-378*s)+'px) scale('+s+') rotate('+(tilt||0)+'deg)'}
function sand(u,z){var a=Math.floor((u-LW/2+UM)/(2*UM)*MW),b=Math.ceil((u+LW/2+UM)/(2*UM)*MW),c=Math.floor((z-.55-ZN+.6)/(ZB-ZN+.6)*MH),e=Math.ceil((z+.35-ZN+.6)/(ZB-ZN+.6)*MH);for(var y=Math.max(0,c);y<=Math.min(MH-1,e);y++)for(var X=Math.max(0,a);X<=Math.min(MW-1,b);X++){var d=Math.min(X-a,b-X);mask[y*MW+X]=Math.max(mask[y*MW+X],d<1?.55:1)}}
function edge(z){return[ux(0,z),ux(W,z)]}
function done(){var t=0,n=0;for(var y=0;y<MH;y+=3){var z=ZN-.6+(y+.5)/MH*(ZB-ZN+.6);if(z<ZN)continue;var e=edge(z);for(var X=0;X<MW;X+=2){var u=(X+.5)/MW*2*UM-UM;if(u>e[0]&&u<e[1]){n++;if(mask[y*MW+X]>.4)t++}}}return t/n}
var raf=0;function word(){var p=done();if(p>.93)bare=true;var w=st.f>=0?O.s.done.replace('{stain}',O.n[0][st.s].toLowerCase()).replace('{finish}',O.n[1][st.f].toLowerCase()):bare?O.s.bare:p>.42?O.s.going:O.s.start;say.textContent=w.charAt(0).toUpperCase()+w.slice(1);all.textContent=bare?all.dataset.b:all.dataset.a}
function goTo(u,z){var du=u-pos.u,dz=z-pos.z,n=Math.max(1,Math.ceil(Math.max(Math.abs(du)/.5,Math.abs(dz)/.3)));for(var k=1;k<=n;k++)sand(pos.u+du*k/n,pos.z+dz*k/n);pos.u=u;pos.z=z;put(cl(Math.abs(du)*4)*(du>0?2:-2))}
var ask=0;function later(){if(!ask)ask=requestAnimationFrame(function(){ask=0;draw()})}
function auto(cb){cancelAnimationFrame(raf);var e=edge(ZB),a=e[0]+LW*.4,b=e[1]-LW*.4,L=Math.ceil((b-a)/(LW*.86))+1,T=still?0:Math.min(4200,900+L*230),t0=0;function at(p){var k=p*L,l=Math.min(L-1,k|0),u=a+(b-a)*l/Math.max(1,L-1),v=k-l,z=l%2?ZN+.4+(ZB-ZN-1)*v:ZB-.6-(ZB-ZN-1)*v;return[u,z]}
 if(!T){mask.fill(1);pos.u=wide?4.4:1.1;pos.z=wide?9:9.2;put();word();draw();cb&&cb();return}var first=at(0);pos.u=first[0];pos.z=first[1];raf=requestAnimationFrame(function go(t){t0=t0||t;var p=Math.min(1,(t-t0)/T),c=at(p);if(Math.abs(c[0]-pos.u)>.1){pos.u=c[0]}goTo(c[0],c[1]);draw();if(p<1)raf=requestAnimationFrame(go);else{mask.fill(1);bare=true;park();word();draw();cb&&cb()}})}
function park(){pos.u=wide?4.4:1.1;pos.z=wide?9:9.2;put()}
function begin(){mask.fill(0);bare=false;st.f=-1;st.a=0;var e=edge(ZB),u;[].forEach.call(H.querySelectorAll('[data-fi]'),function(b){b.setAttribute('aria-pressed',false)});if(wide){for(u=e[1];u>1.7;u-=1.5)for(var z=ZN-.5;z<ZB;z+=.4)sand(u,z);pos.u=.7;pos.z=ZB-.7;goTo(.7,7.3)}else{for(var z2=ZN-.5;z2<ZB;z2+=.4){sand(3.9,z2);sand(2.2,z2)}pos.u=.35;pos.z=ZB-.7;goTo(.35,7.6)}put();word();draw()}
function coat(){var t0=0;cancelAnimationFrame(raf);if(still){st.a=1;draw();word();return}var a0=st.a>.5?.6:0;raf=requestAnimationFrame(function go(t){t0=t0||t;var p=Math.min(1,(t-t0)/650);st.a=a0+(1-a0)*p;draw();if(p<1)raf=requestAnimationFrame(go)});word()}
var SB=[].slice.call(H.querySelectorAll('[data-st]')),FB=[].slice.call(H.querySelectorAll('[data-fi]'));function mark(){SB.forEach(function(b,i){b.setAttribute('aria-pressed',i===st.s)});FB.forEach(function(b,i){b.setAttribute('aria-pressed',i===st.f)})}
function want(){mark();if(bare)coat();else auto(function(){coat()})}
SB.forEach(function(b,i){b.addEventListener('click',function(){st.s=i;if(st.f<0)st.f=1;want()})});FB.forEach(function(b,i){b.addEventListener('click',function(){st.f=i;want()})});
all.addEventListener('click',function(){if(bare){cancelAnimationFrame(raf);begin();mark()}else auto()});
var drag=null;mc.addEventListener('pointerdown',function(e){cancelAnimationFrame(raf);drag=e.pointerId;mc.setPointerCapture(drag);e.preventDefault()});mc.addEventListener('pointermove',function(e){if(drag===null)return;var r=R.getBoundingClientRect(),X=(e.clientX-r.left)*q,Y=(e.clientY-r.top)*q+f/pos.z*1.0,z=Math.max(ZN+.3,Math.min(ZB-.5,f*E/Math.max(1,Y-hy)));goTo(ux(Math.max(0,Math.min(W,X)),z),z);later()});function up(){if(drag!==null){drag=null;put();word()}}mc.addEventListener('pointerup',up);mc.addEventListener('pointercancel',up);
setup();begin();var ow=innerWidth,rt;addEventListener('resize',function(){if(innerWidth===ow)return;ow=innerWidth;clearTimeout(rt);rt=setTimeout(function(){setup();if(bare)park();else begin()},160)})}
// rentals
var Q=document.querySelector('[data-rent]');if(Q){var C=[].slice.call(Q.querySelectorAll('input'));function sum(){var t=0;C.forEach(function(c){if(c.checked)t+=+c.dataset.p});Q.querySelector('[data-t]').textContent='$'+t}C.forEach(function(c){c.addEventListener('change',function(){if(c.checked&&c.dataset.x)C.forEach(function(z){if(z!==c&&z.dataset.x===c.dataset.x)z.checked=false});sum()})});var DB=[].slice.call(Q.querySelectorAll('[data-day]'));DB.forEach(function(b){b.addEventListener('click',function(){DB.forEach(function(z){z.setAttribute('aria-pressed',z===b)});Q.querySelector('p[data-due]').textContent=b.dataset.due})});sum()}
// sandpaper, grain by grain
var P=document.querySelector('[data-grit]');if(P){var J=JSON.parse(P.dataset.grit),pc=P.querySelector('canvas'),p2=pc.getContext('2d'),GB=[].slice.call(P.querySelectorAll('[data-g]'));function paper(k){var w=pc.width,h=pc.height,g=J.g[k],n=g[0],r=Math.max(1.5,115/Math.pow(n,.86)),HM=new Float32Array(w*h),a,CX=r*1.62;for(var cy=-1;cy<h/CX+1;cy++)for(var cx=-1;cx<w/CX+1;cx++){var X=(cx+.5+(hs(cx+9,cy+3)-.5)*.9)*CX,Y=(cy+.5+(hs(cx+77,cy+31)-.5)*.9)*CX,R0=r*(.62+.6*hs(cx+5,cy+99)),t=hs(cx+31,cy+7)*6.28,t2=(hs(cx+2,cy+57)-.5)*.9,H0=.5+.5*hs(cx,cy+11);for(var y=Math.max(0,Math.ceil(Y-R0));y<Math.min(h,Y+R0);y++)for(var q1=Math.max(0,Math.ceil(X-R0));q1<Math.min(w,X+R0);q1++){var dx=q1-X,dy=y-Y,l=0;for(a=0;a<5;a++){var an=t+a*1.257;l=Math.max(l,(dx*Math.cos(an)+dy*Math.sin(an))/(R0*(.74+.2*((a*3)%2))))}if(l<1){var v=Math.min(1-l,.55)*R0*1.25*H0+(dx*Math.cos(t)+dy*Math.sin(t))*t2*.5+R0*.2;if(v>HM[y*w+q1])HM[y*w+q1]=v}}}
 var I=p2.createImageData(w,h),D=I.data,j=0,B=n>=100?[176,72,40]:n>=50?[168,62,40]:[150,52,38];for(y=0;y<h;y++)for(X=0;X<w;X++,j++){var h0=HM[j],ax=X?h0-HM[j-1]:0,by=y?h0-HM[j-w]:0;ax=Math.max(-3,Math.min(3,ax));by=Math.max(-3,Math.min(3,by));var li=(ax*.55+by*.6+.6)/Math.sqrt(ax*ax+by*by+1),s=h0>0?.42+.95*Math.max(0,li):.30,sp=h0>0&&li>.93?70:0;s*=.93+.14*TB[(j*7)&65535];D[j*4]=B[0]*s+sp;D[j*4+1]=B[1]*s+sp*.8;D[j*4+2]=B[2]*s+sp*.7;D[j*4+3]=255}p2.putImageData(I,0,0);
 GB.forEach(function(b,i){b.setAttribute('aria-pressed',i===k)});P.querySelector('[data-u]').textContent=g[1];P.querySelector('[data-h]').textContent='In '+n+' grit: '+J.b.filter(function(b){return n>=b[1]&&n<=b[2]}).map(function(b){return b[0]}).join(', ')+'.'}
GB.forEach(function(b,i){b.addEventListener('click',function(){paper(i)})});paper(2)}
// parquet blocks
var K=document.querySelector('[data-blocks]');if(K){var T=JSON.parse(K.dataset.blocks),kc=K.querySelector('canvas'),k2=kc.getContext('2d'),kw=0,kn=6,iw=K.querySelector('#bw'),ih=K.querySelector('#bh');function lay(){var w=kc.width,h=kc.height,B=173.4,I=k2.createImageData(w,h),D=I.data,c=T.w[kw],a=hex2(c[1][0]),b=hex2(c[1][1]);for(var y=0,j=0;y<h;y++)for(var X=0;X<w;X++,j+=4){var px=X+B*.0,py=y+B*.0,i=Math.floor(px/B),m=Math.floor(py/B),u=px-i*B,v=py-m*B;if((i+m)&1){var t=u;u=v;v=t}var S=B/kn,s=Math.floor(u/S),fu=u-s*S,id=hs(i*13+s,m*17+kw*5),g=n2(u*.42+id*99,v*.018+id*50)*.5+n2(u*1.1+id*31,v*.05)*.25+(.5+.5*Math.sin(n2(u*.035+id*20,v*.012+id*9)*26))*.32,e=Math.min(fu,S-fu),eo=Math.min(u,B-u,v,B-v),sh=(.86+.2*id)*(1-.5*Math.max(0,1-e/1.6))*(1-.72*Math.max(0,1-eo/2.2))*(e<3&&fu<S/2?1.05:1);t=Math.min(1,g*1.05);D[j]=(a[0]+(b[0]-a[0])*t)*sh;D[j+1]=(a[1]+(b[1]-a[1])*t)*sh;D[j+2]=(a[2]+(b[2]-a[2])*t)*sh;D[j+3]=255}k2.putImageData(I,0,0)}
function hex2(h){return[1,3,5].map(function(k){return parseInt(h.substr(k,2),16)})}
function count(){var w=+iw.value,h=+ih.value,n=Math.ceil(w*h*144/(T.z*T.z)*1.1);K.querySelector('[data-bw]').textContent=w+' ft';K.querySelector('[data-bh]').textContent=h+' ft';K.querySelector('[data-k]').textContent=n.toLocaleString('en-US')+' blocks';K.querySelector('[data-ks]').textContent='for '+w*h+' square feet, with a tenth extra for cuts. '+T.w[kw][0]+', '+kn+' slats to a block.';K.querySelectorAll('[data-w]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.w===kw)});K.querySelectorAll('[data-n]').forEach(function(b){var ok=T.w[kw][2].indexOf(+b.dataset.n)>-1;b.disabled=!ok;b.style.opacity=ok?1:.55;b.style.textDecoration=ok?'':'line-through';b.setAttribute('aria-pressed',+b.dataset.n===kn)})}
K.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){kw=+b.dataset.w;if(T.w[kw][2].indexOf(kn)<0)kn=T.w[kw][2][0];lay();count()})});K.querySelectorAll('[data-n]').forEach(function(b){b.addEventListener('click',function(){kn=+b.dataset.n;lay();count()})});iw.addEventListener('input',count);ih.addEventListener('input',count);lay();count()}
})();