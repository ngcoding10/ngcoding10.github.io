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

(function(){var H=document.querySelector('[data-day]');if(!H)return;var D=JSON.parse(H.dataset.day),R=H.querySelector('[data-room]'),q=function(s){return H.querySelector(s)},iw=q('[data-w]'),ih=q('[data-h]'),is=q('[data-sun]'),L=0,W=0,sent=q('[data-send]');
H.querySelectorAll('[data-l]').forEach(function(b){if(b.getAttribute('aria-pressed')==='true')L=+b.dataset.l;b.addEventListener('click',function(){L=+b.dataset.l;sel('[data-l]',b)})});H.querySelectorAll('[data-wd]').forEach(function(b){if(b.getAttribute('aria-pressed')==='true')W=+b.dataset.wd;b.addEventListener('click',function(){W=+b.dataset.wd;sel('[data-wd]',b)})});
function sel(s,b){H.querySelectorAll(s).forEach(function(x){x.setAttribute('aria-pressed',x===b)});go()}
function mx(a,b,t){function h(c,i){return parseInt(c.substr(1+i*2,2),16)}var o='#';for(var i=0;i<3;i++)o+=('0'+Math.round(h(a,i)+(h(b,i)-h(a,i))*t).toString(16)).slice(-2);return o}
function ft(n){return Math.floor(n/12)+' ft'+(n%12?' '+n%12+' in':'')}function f1(n){return n.toFixed(1)}
function go(){var w=+iw.value,h=+ih.value,u=is.value/100,vw=R.clientWidth||1280,vh=R.clientHeight||420,big=vw>=900,by=vh*(big?.79:.77),s=big?Math.min(vw*.55/(w*.8+40),(by-24)/(h*.75+34)):Math.min((vw-36)/(w+10),(by-16)/(h*.7+38)),x0=big?vw*.975-Math.max(w*s,Math.min(vw*.46,w*s+80))/1-4*s:(vw-w*s)/2,wd=D.w[W],lt=D.l[L][0],n=Math.max(2,Math.min(6,Math.round(w/34))),pw=w/n,
 up=Math.sin(u*3.1416),sx=x0+w*s*(.02+.96*u),sy=by-(24+up*70)*s,hot=u<.5?mx('#ffe2a6','#fffdf2',u*2):mx('#fffdf2','#ffc075',u*2-1),far=u<.5?mx('#d99e58','#dcd8c4',u*2):mx('#dcd8c4','#bb5626',u*2-1),o='',top=by-h*s,i,j,
 fr=mx(wd[2],'#000000',.18),fa=wd[1],hi=wd[0];
 o+='<defs><radialGradient id="dg" gradientUnits="userSpaceOnUse" cx="'+f1(sx)+'" cy="'+f1(sy)+'" r="'+f1(Math.max(w*s*.8,h*s*1.1))+'"><stop offset="0" stop-color="'+hot+'"/><stop offset=".3" stop-color="'+mx(hot,far,.35)+'"/><stop offset="1" stop-color="'+far+'"/></radialGradient><linearGradient id="dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c100f"/><stop offset="1" stop-color="#28302c"/></linearGradient><radialGradient id="dh" gradientUnits="userSpaceOnUse" cx="'+f1(x0+w*s/2)+'" cy="'+f1(by-h*s*.4)+'" r="'+f1(w*s*.75+60)+'"><stop offset=".45" stop-color="'+hot+'" stop-opacity=".22"/><stop offset="1" stop-color="'+hot+'" stop-opacity="0"/></radialGradient><linearGradient id="df" gradientUnits="userSpaceOnUse" x1="0" y1="'+f1(by)+'" x2="0" y2="'+vh+'"><stop offset="0" stop-color="'+hot+'" stop-opacity=".78"/><stop offset="1" stop-color="'+hot+'" stop-opacity="'+(.16+.1*(1-up))+'"/></linearGradient><linearGradient id="dt" gradientUnits="userSpaceOnUse" x1="0" y1="'+f1(by)+'" x2="0" y2="'+vh+'"><stop offset="0" stop-color="#5a5a3a"/><stop offset="1" stop-color="#26281c"/></linearGradient><filter id="db" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="'+f1(1.5*s)+'"/></filter><clipPath id="dc"><rect x="'+f1(x0)+'" y="'+f1(top)+'" width="'+f1(w*s)+'" height="'+f1(h*s)+'"/></clipPath><clipPath id="dk"><rect x="0" y="'+f1(by)+'" width="'+vw+'" height="'+f1(vh-by)+'"/></clipPath></defs>';
 o+='<rect width="'+vw+'" height="'+vh+'" fill="url(#dw)"/><rect width="'+vw+'" height="'+f1(by)+'" fill="url(#dh)"/>';
 // floor: mats in perspective, then the light on them
 var cx=big?x0+w*s/2:vw/2,Dp=190,E=58*s;function P(x,z){var p=1/(1-Math.min(.86,z/Dp));return[cx+(x-cx)*p,by+E*(p-1)]}function pg(a){return a.map(function(k){return f1(k[0])+' '+f1(k[1])}).join('L')}
 o+='<rect y="'+f1(by)+'" width="'+vw+'" height="'+f1(vh-by)+'" fill="url(#dt)"/><g clip-path="url(#dk)">';var ml='',mb='',mw=72*s;for(i=-11;i<=9;i++){var a=P(cx+i*mw-1.1*s,0),b=P(cx+i*mw+1.1*s,0),c=P(cx+i*mw+1.1*s,150),e=P(cx+i*mw-1.1*s,150);mb+='M'+pg([a,b,c,e])+'z'}[0,36,72,108].forEach(function(z){var a=P(0,z);mb+='M-10 '+f1(a[1])+'H'+(vw+10)+'v'+f1(1.2*s*(1+z/60))+'H-10z'});for(z=2;z<120;z+=2.4)ml+='M0 '+f1(P(0,z)[1])+'H'+vw;
 var k=.34+(1-up)*.55,az=(u-.5)*-1.5,px=1.5,z;function F(x,hh){var zz=hh*k;return P(x+zz*s*az,zz)}
 for(i=0;i<n;i++){var A=x0+i*pw*s+px*s,Bx=x0+(i+1)*pw*s-px*s;o+='<path d="M'+pg([F(A,2.4),F(Bx,2.4),F(Bx,h-2),F(A,h-2)])+'z" fill="url(#df)"/>'}
 o+='<path d="'+ml+'" stroke="#14160d" stroke-opacity=".20" stroke-width="1" fill="none"/>';
 function bars(cb){for(var i=0;i<n;i++){var A=px,B=pw-px,lo=2.6,hh=h-1.8,w0=B-A,H0=hh-lo,c,r,j;function V(x,a,b,t){cb(i,'v',i*pw+x,a==null?lo:a,b==null?hh:b,t||.55)}function Z(y,a,b,t){cb(i,'h',y,i*pw+(a==null?A:a),i*pw+(b==null?B:b),t||.55)}
  if(lt==='even'){c=Math.max(3,Math.round(w0/9));r=Math.round(H0/12);for(j=1;j<c;j++)V(A+w0*j/c);for(j=1;j<r;j++)Z(lo+H0*j/r)}
  else if(lt==='tall'){c=Math.max(5,Math.round(w0/4.4));for(j=1;j<c;j++)V(A+w0*j/c,null,null,.45);[.14,.17,.5,.53,.83,.86].forEach(function(t){Z(lo+H0*t)})}
  else if(lt==='wide'){r=Math.round(H0/6);for(j=1;j<r;j++)Z(lo+H0*j/r,null,null,.45);V(A+w0/2)}
  else{var bh=w0*.78,yb=hh-bh-8;Z(yb,null,null,.8);Z(hh-8,null,null,.8);c=3;for(j=1;j<c;j++){V(A+w0*j/c,lo,yb);V(A+w0*j/c,hh-8,hh)}r=Math.max(3,Math.round((yb-lo)/16));for(j=1;j<r;j++)Z(lo+(yb-lo)*j/r);cb(i,'leaf',i*pw+A,yb,w0,bh)}}}
 // bars as shadows on the mats
 var sh='';bars(function(i,t,a,b,c,d){if(t==='v'){var X=x0+a*s,g=d*s*.9;sh+='M'+pg([F(X-g,b),F(X+g,b),F(X+g,c),F(X-g,c)])+'z'}else if(t==='h'){sh+='M'+pg([F(x0+b*s,a-d),F(x0+c*s,a-d),F(x0+c*s,a+d),F(x0+b*s,a+d)])+'z'}else sh+=leaf(a,b,c,d,function(x,y){return F(x0+x*s,y)},.8)});
 o+='<path d="'+sh+'" fill="#1b1d13" fill-opacity=".62"/><path d="'+mb+'" fill="#10201b" fill-opacity=".82"/></g>';
 function leaf(x,y,w,h,f,t){ // six-pointed leaves in a band, as thin strips
  var out='',nc=2,cw=w/nc,nr=Math.max(1,Math.round(h/(cw*1.1547))),ch=h/nr,a,b;function ln(p,q){var dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),nx=-dy/l*t*.42,ny=dx/l*t*.42;out+='M'+pg([f(p[0]+nx,p[1]+ny),f(q[0]+nx,q[1]+ny),f(q[0]-nx,q[1]-ny),f(p[0]-nx,p[1]-ny)])+'z'}
  for(a=0;a<nc;a++)for(b=0;b<nr;b++){var X=x+a*cw,Y=y+b*ch,C=[X+cw/2,Y+ch/2],c=[[X,Y],[X+cw,Y],[X+cw,Y+ch],[X,Y+ch]],m=[[X+cw/2,Y],[X+cw,Y+ch/2],[X+cw/2,Y+ch],[X,Y+ch/2]],j;for(j=0;j<4;j++){ln(C,c[j]);ln(c[j],c[(j+1)%4]);ln(C,m[j]);var g=[(C[0]+c[j][0]+c[(j+1)%4][0])/3,(C[1]+c[j][1]+c[(j+1)%4][1])/3];ln(c[j],g);ln(c[(j+1)%4],g)}}return out}
 // paper, with what is on the other side
 o+='<rect x="'+f1(x0)+'" y="'+f1(top)+'" width="'+f1(w*s)+'" height="'+f1(h*s)+'" fill="url(#dg)"/><g clip-path="url(#dc)"><g filter="url(#db)" fill="'+mx(far,'#1d1208',.62)+'" fill-opacity=".72">';
 var sk=(.5-u)*46,ln=1+(1-up)*.22;function thing(px,p){return '<g transform="translate('+f1(x0+px*s)+' '+f1(by)+') scale('+s.toFixed(3)+' '+(s*ln).toFixed(3)+') skewX('+sk.toFixed(1)+')">'+p+'</g>'}
 if(w>=76)o+=thing(w*.64,'<path d="M-24 0v-13h48v13h-3v-10h-42v10z"/><path d="M-13 -13q-3 -5 0 -8q3 -3 8 -3q0 -2 2 -2t2 2q6 0 8 3l5 -4l2 1l-6 7q1 3 -2 4z"/><path d="M-9 -23q0 -10 6 -10t6 10h-1.300q0 -8.500 -4.700 -8.500t-4.700 8.500z"/><path d="M12 -13l-1 -5h7l-1 5z"/>');
 o+=thing(w<76?w*.42:w*.24,'<path d="M-9 0q-4 -9 2 -16q1 -8 4 -9l-1 -6l4 3h4l4 -3l0 7q2 4 -1 7q5 7 4 17z"/><path d="M8 -1q12 2 13 -7q0 -4 3 -3q2 2 0 6q-4 8 -16 7z"/>')+'</g>';
 var fb='';for(i=0;i<70;i++){var a1=(Math.sin(i*91.7)*43758.5)%1,b1=(Math.sin(i*37.3)*15731.7)%1,c1=(Math.sin(i*11.9)*9631.3)%1;a1=Math.abs(a1);b1=Math.abs(b1);fb+='M'+f1(x0+a1*w*s)+' '+f1(top+b1*h*s)+'q'+f1(9*c1)+' '+f1(5)+' '+f1(22*c1)+' '+f1(8*c1)}o+='<path d="'+fb+'" fill="none" stroke="#fff" stroke-opacity=".17" stroke-width="1"/>';
 // lattice: the far face first, then the near one
 var bk='',fg='',ed='',side=function(x){return x0+x*s<sx?1:-1};bars(function(i,t,a,b,c,d){var f=function(x,y){return[x0+x*s,by-y*s]};if(t==='leaf'){fg+=leaf(a,b,c,d,f,.8);bk+=leaf(a+.5,b,c,d,f,.8);return}var x=t==='v'?a-d*.8:b,y=t==='v'?c:a+d*.8,ww=t==='v'?d*1.6:c-b,hh=t==='v'?c-b:d*1.6,of=t==='v'?(x0+a*s-sx)*.012:0;bk+='M'+f1(x0+x*s+of)+' '+f1(by-y*s+(t==='h'?1.2:0))+'h'+f1(ww*s)+'v'+f1(hh*s)+'h'+f1(-ww*s)+'z';fg+='M'+f1(x0+x*s)+' '+f1(by-y*s)+'h'+f1(ww*s)+'v'+f1(hh*s)+'h'+f1(-ww*s)+'z';if(t==='v'){var ex=side(a)>0?x+ww:x;ed+='M'+f1(x0+ex*s)+' '+f1(by-y*s)+'v'+f1(hh*s)}else ed+='M'+f1(x0+x*s)+' '+f1(by-y*s)+'h'+f1(ww*s)});
 o+='<path d="'+bk+'" fill="'+mx(far,'#3a2210',.5)+'" fill-opacity=".42"/><path d="'+fg+'" fill="'+mx(fa,'#1a0f06',.42)+'"/><path d="'+ed+'" stroke="'+mx(hi,hot,.4)+'" stroke-opacity=".8" stroke-width="'+f1(Math.max(.7,.22*s))+'" fill="none"/></g>';
 // frames
 for(i=0;i<n;i++){var X=x0+i*pw*s,Wd=pw*s,ff=i%2;function rc(x,y,ww,hh,c,op){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(ww)+'" height="'+f1(hh)+'" fill="'+c+'"'+(op?' fill-opacity="'+op+'"':'')+'/>'}var m1=mx(fa,'#160d05',ff?.36:.24),t1=1.5*s;
  if(ff)o+=rc(X-3*s,top,3*s,h*s,'#1a0f06',.16)+rc(X+Wd,top,3*s,h*s,'#1a0f06',i<n-1?.16:.01);
  o+=rc(X,top,t1,h*s,m1)+rc(X+Wd-t1,top,t1,h*s,m1)+rc(X,top,Wd,1.8*s,m1)+rc(X,by-2.6*s,Wd,2.6*s,m1)+rc(X+t1-.8,top+1.8*s,.9,h*s-4.4*s,hi,.75)+rc(X+Wd-t1,top+1.8*s,.9,h*s-4.4*s,hi,.55)+rc(X+t1,by-2.6*s,Wd-2*t1,1,hi,.8)}
 // posts and beams
 var bx=big?x0-4.4*s:0;o+='<rect x="'+f1(bx)+'" y="'+f1(top-5*s)+'" width="'+vw+'" height="'+f1(5*s)+'" fill="'+mx(fa,'#120a04',.45)+'"/><rect x="'+f1(bx)+'" y="'+f1(top-5*s)+'" width="'+vw+'" height="1.200" fill="'+hi+'" fill-opacity=".35"/><rect x="'+f1(bx)+'" y="'+f1(top-1)+'" width="'+vw+'" height="1.400" fill="#000" fill-opacity=".5"/>';
 [x0-4.4*s,x0+w*s].forEach(function(X){o+='<rect x="'+f1(X)+'" y="0" width="'+f1(4.4*s)+'" height="'+f1(by)+'" fill="'+mx(fa,'#120a04',.4)+'"/><rect x="'+f1(X)+'" y="0" width="1" height="'+f1(by)+'" fill="'+hi+'" fill-opacity=".3"/>'});
 o+='<rect x="0" y="'+f1(by-.6*s)+'" width="'+vw+'" height="'+f1(1.8*s)+'" fill="'+mx(fa,'#120a04',.3)+'"/><rect x="0" y="'+f1(by-.6*s)+'" width="'+vw+'" height="1" fill="'+hi+'" fill-opacity=".5"/>';
 R.innerHTML='<svg viewBox="0 0 '+vw+' '+vh+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+o+'</svg>';
 q('[data-ow]').textContent=ft(w);q('[data-oh]').textContent=ft(h);q('[data-os]').textContent=u<.28?'Morning':u<.45?'Late morning':u<.6?'Noon':u<.78?'Afternoon':'Evening';
 var each=Math.round(pw*2)/2,line=n+' panels, each about '+each+' in wide and '+h+' in tall, '+D.l[L][1].toLowerCase()+' lattice, '+D.w[W][0].toLowerCase()+'.';q('[data-sum]').textContent=line;
 if(H.dataset.mail)sent.href='mailto:'+H.dataset.mail+'?subject='+encodeURIComponent('Shoji for an opening '+ft(w)+' by '+ft(h))+'&body='+encodeURIComponent('Hello,\n\nMy opening is '+ft(w)+' wide and '+ft(h)+' tall.\nI was picturing '+line+'\n\nPhotos of the space are attached.\n\nMy name and phone: ')}
var rf=0;function ask(){if(!rf)rf=requestAnimationFrame(function(){rf=0;go()})}[iw,ih,is].forEach(function(x){x.addEventListener('input',ask)});var lw=0;addEventListener('resize',function(){if(R.clientWidth!==lw){lw=R.clientWidth;ask()}});lw=R.clientWidth;go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go)})();