window.HOURS = [null,[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],null];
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
(function(){var c=document.querySelector('[data-wall]');if(!c)return;var x=c.getContext('2d'),V={off:10,gap:46,beam:42},M="brick",W,Hh,P,GX,GY,AL,key='',busy=0,F=9.5;
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function mat(){var dpr=Math.min(1.6,window.devicePixelRatio||1),r=c.getBoundingClientRect(),w=Math.max(300,Math.round(r.width*dpr)),h=Math.round(r.height*dpr);if(w>1500){h=Math.round(h*1500/w);w=1500}var k=M+w+'x'+h;if(k===key)return;key=k;c.width=W=w;c.height=Hh=h;var top=Math.round(h*.085),bot=Math.round(h*.9);P={top:top,bot:bot,ft:(bot-top)/F};
var n=w*h,H=new Float32Array(n);AL=new Float32Array(n*3);GX=new Float32Array(n);GY=new Float32Array(n);var R=rnd(77),ns=new Float32Array(66049),i,X,Y;for(i=0;i<66049;i++)ns[i]=R();
function nz(u,v){var a=u|0,b=v|0,f=u-a,g=v-b;f=f*f*(3-2*f);g=g*g*(3-2*g);var o=(b&255)*257+(a&255);return(ns[o]*(1-f)+ns[o+1]*f)*(1-g)+(ns[o+257]*(1-f)+ns[o+258]*f)*g}
var ft=P.ft,bw=ft*.667,bh=ft*.222,m=Math.max(1.6,ft*.034),ow=ft*.29;
for(Y=0;Y<h;Y++)for(X=0;X<w;X++){i=Y*w+X;var z=0,cr,cg,cb,y=Y-top;
if(M==='brick'){var rw=Math.floor(y/bh),xx=X+(rw&1?bw/2:0),cl=Math.floor(xx/bw),fx=xx-cl*bw,fy=y-rw*bh,e=Math.min(fx,bw-fx,fy,bh-fy),q=ns[((rw*31+cl*17)%4096+4096)%4096],t=Math.max(0,Math.min(1,(e-m*.5)/(m*.9)));var ro=nz(X/ft*9,Y/ft*9),fi=nz(X/ft*34,Y/ft*34);z=t*(ft*.05)+(q-.5)*ft*.03*t+ro*ft*.03+fi*ft*.014;var g=.62+q*.42+(fi-.5)*.16;cr=(t*.86+.0)*g+(1-t)*.62;cg=t*.5*g+(1-t)*.58;cb=t*.37*g+(1-t)*.52}
else if(M==='oak'){var sl=X/ow,k2=Math.floor(sl),fr=sl-k2,gp=fr<.24,q2=ns[(k2*37+4096)%4096],gr=nz(X/ft*30+q2*40,Y/ft*1.6+q2*9),g2=nz(X/ft*90,Y/ft*4+q2*30);var ed=Math.min(fr-.24,1-fr)*ow,rr=Math.min(1,Math.max(0,ed/(ft*.03)));z=gp?0:ft*.17*Math.sqrt(rr*(2-rr))+gr*ft*.007;var b2=gp?.1:(.62+q2*.2+gr*.3+(g2-.5)*.1);cr=b2*.88;cg=b2*.63;cb=b2*.4}
else{var a1=nz(X/ft*1.7,Y/ft*1.3),a2=nz(X/ft*7+a1*3,Y/ft*5),a3=nz(X/ft*26,Y/ft*22);z=a1*ft*.03+a2*ft*.007+a3*ft*.004;var b3=.78+.07*a2;cr=b3*1.25;cg=b3*1.2;cb=b3*1.12}
H[i]=z;AL[i*3]=cr;AL[i*3+1]=cg;AL[i*3+2]=cb}
for(Y=1;Y<h-1;Y++)for(X=1;X<w-1;X++){i=Y*w+X;GX[i]=(H[i-1]-H[i+1])*.5;GY[i]=(H[i-w]-H[i+w])*.5}}
function draw(){busy=0;mat();var wide=innerWidth>=900,fw=W/P.ft,o=V.off/12,g=V.gap/12,b=V.beam*Math.PI/360,x0=wide?Math.max(fw*.47,g*.2):0,xs=[],p;
if(wide){for(p=x0+g*.5;p<fw+g;p+=g)xs.push(p)}else{var cnt=Math.floor((fw+g*.9)/g),st=(fw-(cnt-1)*g)/2;for(p=0;p<cnt;p++)xs.push(st+p*g)}
var S=6,lw=Math.ceil(W/S)+2,lh=Math.ceil(Hh/S)+2,A=new Float32Array(lw*lh),B=new Float32Array(lw*lh),C=new Float32Array(lw*lh),u,v,j;
for(v=0;v<lh;v++)for(u=0;u<lw;u++){var px=u*S/P.ft,py=(v*S-P.top)/P.ft,ax=0,ay=0,az=0;if(py<.02)py=.02;for(j=0;j<xs.length;j++){var dx=xs[j]-px,r2=dx*dx+py*py+o*o,r=Math.sqrt(r2),th=Math.acos(py/r)/b,I=Math.exp(-.693*th*th)+.018*Math.max(0,py/r),k=I/(r2*r);ax+=dx*k;ay-=py*k;az+=o*k}j=v*lw+u;A[j]=ax;B[j]=ay;C[j]=az}
var im=x.createImageData(W,Hh),D=im.data,X,Y,i,q,ref=0;for(i=0;i<C.length;i++)if(C[i]>ref)ref=C[i];var ex=Math.min(22,2.5/Math.max(.02,ref*.62)),fl=.012;
for(Y=0;Y<Hh;Y++){var fy=Y/S,vy=fy|0,ty=fy-vy;for(X=0;X<W;X++){i=Y*W+X;q=i*4;var fx=X/S,ux=fx|0,tx=fx-ux,o1=vy*lw+ux,w1=(1-tx)*(1-ty),w2=tx*(1-ty),w3=(1-tx)*ty,w4=tx*ty,a=A[o1]*w1+A[o1+1]*w2+A[o1+lw]*w3+A[o1+lw+1]*w4,bb=B[o1]*w1+B[o1+1]*w2+B[o1+lw]*w3+B[o1+lw+1]*w4,cc=C[o1]*w1+C[o1+1]*w2+C[o1+lw]*w3+C[o1+lw+1]*w4;
if(Y<P.top){var e0=.05+.5*Math.min(1,cc*ex*.1);D[q]=30+e0*50;D[q+1]=29+e0*42;D[q+2]=29+e0*32;D[q+3]=255;continue}
if(Y>=P.bot){var dd=(Y-P.bot)/(Hh-P.bot),mr=P.bot*2-Y*1,mi=Math.max(P.top,P.bot-Math.round((Y-P.bot)*2.6)),oy=Math.floor(mi/S)*lw+ux,cf=C[oy]*ex*(.34-.2*dd);cf=cf/(1+cf);D[q]=16+cf*150;D[q+1]=15+cf*112;D[q+2]=15+cf*76;D[q+3]=255;continue}
var nx=GX[i],ny=GY[i],nl=1/Math.sqrt(nx*nx+ny*ny+1),E=Math.max(0,(nx*a+ny*bb+cc)*nl)*ex+fl,sp=E;var R0=AL[i*3]*sp*1.24,G0=AL[i*3+1]*sp*.92,B0=AL[i*3+2]*sp*.6;
D[q]=255*Math.pow(1-Math.exp(-R0*1.25),.62);D[q+1]=255*Math.pow(1-Math.exp(-G0*1.25),.65);D[q+2]=255*Math.pow(1-Math.exp(-B0*1.25),.7);D[q+3]=255}}
x.putImageData(im,0,0);var ry=P.ft*.055;xs.forEach(function(p){var X2=p*P.ft,Yc=P.top*.52,rx=P.ft*.2;x.fillStyle='#0b0b0c';x.beginPath();x.ellipse(X2,Yc,rx*1.22,ry*1.5,0,0,7);x.fill();var gr=x.createRadialGradient(X2,Yc,0,X2,Yc,rx);gr.addColorStop(0,'#fffaf0');gr.addColorStop(.6,'#ffe0ac');gr.addColorStop(1,'#8c6334');x.fillStyle=gr;x.beginPath();x.ellipse(X2,Yc,rx,ry,0,0,7);x.fill()});
x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,P.top-1.5,W,2);x.fillStyle='rgba(8,8,9,.92)';x.fillRect(0,P.bot-P.ft*.28,W,P.ft*.28);x.fillStyle='rgba(255,220,170,.16)';x.fillRect(0,P.bot-P.ft*.28,W,1.5);
var say,r3=V.off,ov=(V.gap/12)/(2*Math.tan(b)*5);if(r3<=10)say=M==='plaster'?'Close in, the light runs down the wall. Plaster has to be very flat for this.':M==='oak'?'Close in, the light rakes the slats and each one throws a shadow.':'Close in, the light rakes the wall and every brick stands up.';else if(ov>1.15)say='Spread out with this beam, each fixture draws its own arch on the wall.';else if(r3>=26&&V.beam>=40)say='Further out with a wide beam, the arches melt into an even wash.';else say='In between: soft arches near the ceiling that join up lower down.';
document.querySelector('[data-say]').textContent=say;var bt=document.querySelector('[data-send]'),nm=document.querySelector('[data-wm][aria-pressed=true]').textContent;bt.href='mailto:'+bt.dataset.to+'?subject='+encodeURIComponent(bt.dataset.s)+'&body='+encodeURIComponent('I tried a layout on your site and would like to talk about it.\n\nWall: '+nm+'\nDistance from the wall: '+V.off+' in\nSpacing: '+V.gap+' in\nBeam: '+V.beam+' degrees\n\nProject and address: \nWho is specifying: \nPhone: ')}
function ask(){if(!busy){busy=1;requestAnimationFrame(draw)}}
document.querySelectorAll('.ct [data-k]').forEach(function(r){r.addEventListener('input',function(){V[r.dataset.k]=+r.value;document.querySelector('[data-o='+r.dataset.k+']').textContent=r.value+(r.dataset.k==='beam'?'°':' in');ask()})});
document.querySelectorAll('[data-wm]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('[data-wm]').forEach(function(y){y.setAttribute('aria-pressed',y===b)});M=b.dataset.wm;ask()})});
draw();var lw0=innerWidth;addEventListener('resize',function(){if(innerWidth!==lw0){lw0=innerWidth;ask()}})})();
(function(){document.querySelectorAll('[data-ghost]').forEach(function(g){var b=g.querySelector('button');b.addEventListener('click',function(){var on=g.classList.toggle('on');b.setAttribute('aria-pressed',on);g.querySelector('[data-gt]').textContent=on?'On: one even sheet of light':'Off: clear as a window'})})})();