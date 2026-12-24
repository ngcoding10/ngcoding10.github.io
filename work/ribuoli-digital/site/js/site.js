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

(function(){var cv=document.querySelector('[data-st]');if(!cv||!cv.getContext)return;var c=cv.getContext('2d'),W=800,H=1000,D=[["Photogravure","A photograph turned into a polymer plate, inked and printed. The grain holds soft, deep tone."],["Intaglio","Lines cut into metal hold the ink. Damp paper pulls it out under pressure."],["Silkscreen","Flat color through a mesh, one screen for every ink. Dots do the shading."],["Relief","Whatever is carved away stays white. What is left standing prints."],["Embroidery","The drawing becomes a path of stitches, sewn by machine into fabric."],["Pen plotter","A machine holds a real pen, or a graphite pencil, and draws every line."],["Oil paint","The studio has a printer that lays down oil paint."],["CNC milling","A spinning bit carves the image into copper or another metal, step by step."]];
/* the scene, once: tone (0 paper, 1 black), height, slope and what each point belongs to (0 wall, 1 table, 2 pear, 3 stem, 4 leaf) */
var N=W*H,T=new Float32Array(N),Z=new Float32Array(N),NX=new Float32Array(N),NY=new Float32Array(N),M=new Uint8Array(N),SH=new Float32Array(N);
function cl(v){return v<0?0:v>1?1:v}function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}
function pear(u,v){var a=Math.hypot(u-.475,v-.805)-.225,b=Math.hypot(u-.500,v-.480)-.108,k=.23,h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25+.012*Math.sin(u*9+v*4)}
function ph(u,v){var q=cl(-pear(u,v)/.215);return Math.sqrt(1-(1-q)*(1-q))}
var LX=.69,LY=.255,LA=-.30,LC=Math.cos(LA),LS=Math.sin(LA);
function leaf(u,v){var x=(u-LX)*LC+(v-LY)*LS,y=-(u-LX)*LS+(v-LY)*LC;y-=.55*x*x-.012;var s=x/.175;if(Math.abs(s)>1)return null;var w=.078*Math.pow(1-s*s,.8)*(1-.22*s);return Math.abs(y)<w?{x:x,y:y/w,s:s,a:y}:null}
function stem(u,v){var t=cl((.375-v)/.165);var x=.503+.055*t*t-.012*t,w=.0085+.006*t*t;return v<.40&&v>.205&&Math.abs(u-x)<w?(u-x)/w:null}
(function(){for(var j=0;j<H;j++)for(var i=0;i<W;i++){var u=i/W,v=j/W,k=j*W+i,m,t,z=0,nx=0,ny=0,l=null,s=null;var sd=1-ss(.0,.12,Math.hypot((u-.66)/1.9,(v-1.000)/.42)-.10);
if(pear(u,v)<0){m=2;z=ph(u,v);var e=.004;nx=(ph(u-e,v)-ph(u+e,v))*20;ny=(ph(u,v-e)-ph(u,v+e))*20;var g=Math.hypot(nx,ny,1.150);var df=(-nx*-.5+0)*0+(nx*-.52+ny*-.50+.70*1.150)/g;t=.90-.92*Math.max(0,df);t-=.20*ss(.55,1,nx/g)*ss(.2,.9,z*0+.6);var dim=1-ss(0,.07,Math.hypot((u-.503)/1.5,v-.392));t+=.42*dim;t-=.55*ss(.955,1,df);SH[k]=ss(.93,.995,df)}
else if((s=stem(u,v))!==null){m=3;t=.72+.22*s;nx=s*.8;z=.5}
else if((l=leaf(u,v))){m=4;var vn=Math.abs(((l.s*6.5-Math.abs(l.y)*1.5)%1+1)%1-.5)*2;t=.50+.17*l.y-.12*l.s+.17*ss(.80,1,vn);if(Math.abs(l.y)<.06)t=.20;ny=l.y*.7;nx=.2-.4*vn*.5;z=.35*(1-l.y*l.y)}
else if(v>.905+.0*u){m=1;t=.20+.10*(v-.905)*3+.62*sd}else{m=0;t=.09+.16*u*0+.15*ss(.2,1,u*.6+v*.5)}
T[k]=cl(t);Z[k]=z;NX[k]=nx;NY[k]=ny;M[k]=m}})();
var sd=7;function R(){sd=(sd*16807)%2147483647;return sd/2147483647}
function px(fn){var im=c.createImageData(W,H),a=im.data,o=[0,0,0];for(var j=0,k=0;j<H;j++)for(var i=0;i<W;i++,k++){fn(i,j,k,o);a[k*4]=o[0];a[k*4+1]=o[1];a[k*4+2]=o[2];a[k*4+3]=255}c.putImageData(im,0,0)}
function mix(o,a,b,t){o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t}
function frac(x){return x-Math.floor(x)}function tri(x){return Math.abs(frac(x)-.5)*2}
var P=[244,239,228];
var DRAW={
gravure:function(){var I=[30,21,17];px(function(i,j,k,o){var t=T[k],g=(R()+R()+R())/3-.5;t=cl(.05+t*.98+g*(.18+.55*Math.sqrt(t*(1-t))));mix(o,P,I,t*.97)})},
line:function(){var I=[24,28,38];px(function(i,j,k,o){var t=T[k],u=i/W,v=j/W,m=M[k],bow=m===2?-Z[k]*.075+(u-.48)*(u-.48)*.5:m===4?-u*.55:0;var w=cl(t*1.05-.02),a=ss(1-w-.13,1-w+.13,tri((v+bow)*88)),b=0;if(t>.42){var q=cl((t-.42)*1.5);b=ss(1-q-.16,1-q+.16,tri((u*.82+v*.58+(m===2?Z[k]*.05:0))*84))}if(m===0&&t<.13)a*=.75;mix(o,P,I,cl(Math.max(a,b))*.95)})},
screen:function(){var C={0:[247,190,176],1:[242,199,52],2:[88,160,92],3:[24,46,96],4:[88,160,92]};px(function(i,j,k,o){var q=k-4<0?k:Math.max(0,k-4-3*W),m=M[q],b=C[m],r=[b[0],b[1],b[2]];if(m===2&&T[q]<.20){r=[236,214,120]}var s=5.6*1.42,x=(i*.707+j*.707)/s/1.25,y=(-i*.707+j*.707)/s/1.25,cx=Math.floor(x)+.5,cy=Math.floor(y)+.5,d=Math.hypot(x-cx,y-cy);var t=T[k];t=M[k]===0?0:cl((t-(M[k]===1?.30:.34))*1.35);var a=t>.02?ss(.05,-.05,d-Math.sqrt(t)*.76):0;if(M[k]===3)a=1;mix(o,r,[24,46,96],a)})},
relief:function(){var I=[20,20,22];px(function(i,j,k,o){var u=i/W,v=j/W,m=M[k],t=T[k],wob=.10*Math.sin(j*.031+i*.012)+.07*Math.sin(i*.053),l;if(m===2){l=tri((u-.475)*38/(.42+.75*Math.sqrt(Math.max(.02,1-Math.pow(Math.min(1,Math.abs(v-.76)/.46),2))))+wob);l=l>1-cl((1-t)*1.22-.16)?1:0}else if(m===4){l=tri(v*62+u*36+wob)>1-cl(1.05-t*1.15)?1:0}else if(m===3)l=0;else if(m===1){l=tri(v*46+.30*Math.sin(u*7)+wob)>.30+t*1.0?1:0}else{var g=tri(v*30+.9*Math.sin(u*3.1+.4)+wob*.8);l=g>.80-.16*Math.sin(u*41+Math.floor(v*30+.9*Math.sin(u*3.1+.4)+wob*.8)*2.4)?1:0}var n=R();mix(o,I,P,l?1:(n>.985?.5:.03*n))})},
mill:function(){px(function(i,j,k,o){var L=13,m=M[k],h=function(q){var mm=M[q];return mm===2?.10+Z[q]*.9:mm===4?.24+Z[q]*.5:mm===3?.42:0};var a=h(k),q=Math.floor(a*L),e=k+3+3*W<N?Math.floor(h(k+3+3*W)*L):q,f=k-3-3*W>=0?Math.floor(h(k-3-3*W)*L):q;var s=.50+.050*q*.8+(q-f)*.0;if(f<q)s+=.34;if(e<q)s-=.30;var u=i/W,v=j/W;var tp=q>0?tri(a*L*3.0):tri((u+v)*62);s+=(tp-.5)*.09+(R()-.5)*.05;s+=.10*(1-(u+v)/2.2);s=cl(s);if(s<.6)mix(o,[58,22,10],[206,112,66],s/.6);else mix(o,[206,112,66],[255,224,196],(s-.6)/.4)})},
plotter:function(){c.fillStyle='rgb(250,247,240)';c.fillRect(0,0,W,H);c.strokeStyle='#17409a';c.lineWidth=1.5;c.lineJoin='round';for(var y=12;y<H;y+=10.4){c.beginPath();var p=0,st=0;for(var x=14;x<W-14;x+=1.2){var yy=Math.min(H-1,Math.max(0,Math.round(y))),k=yy*W+Math.round(x),t=T[k];p+=.10+t*1.55;var b=M[k]===2?Z[k]*15:M[k]===4?5:0,A=.4+t*7.2;st?c.lineTo(x,y-b+Math.sin(p)*A):c.moveTo(x,y-b+Math.sin(p)*A);st=1}c.stroke()}},
thread:function(){px(function(i,j,k,o){var a=(i>>2)%2,b=(j>>2)%2,s=(a^b?.10:.02)+((i&3)===3||(j&3)===3?.14:0)+R()*.06;mix(o,[238,230,212],[150,134,108],s)});c.lineCap='round';
var col=function(m,t){if(m===2)return t<.16?[250,232,150]:t<.30?[226,200,84]:t<.44?[190,178,66]:t<.60?[142,150,58]:t<.76?[96,116,52]:[58,78,44];if(m===4)return t<.24?[196,210,140]:t<.50?[78,136,78]:[40,92,62];if(m===3)return[96,62,38];return null};
for(var pass=0;pass<2;pass++)for(var y=4;y<H;y+=4.4)for(var x=4+((y/4.4|0)%4)*5;x<W;x+=19){var X=x+R()*7,Y=y+R()*2.4+pass*2,k=Math.min(H-1,Y|0)*W+Math.min(W-1,X|0),m=M[k],q=col(m,cl(T[k]+(R()-.5)*.13));if(m===1&&T[k]>.40)q=T[k]>.6?[92,96,128]:[140,142,166];if(!q)continue;var an=m===2?Math.atan2(NY[k],NX[k])+1.5708:m===4?(Y/W<LY+.02?-.95:.45):m===3?1.35:0,L=m===3?8:12;if(m===2&&Z[k]>.96)an=1.4;var dx=Math.cos(an)*L,dy=Math.sin(an)*L;c.lineWidth=4.8;c.strokeStyle='rgba('+(q[0]*.55|0)+','+(q[1]*.55|0)+','+(q[2]*.5|0)+',.75)';c.beginPath();c.moveTo(X-dx+.8,Y-dy+1.4);c.lineTo(X+dx+.8,Y+dy+1.4);c.stroke();c.lineWidth=3.7;c.strokeStyle='rgb('+q+')';c.beginPath();c.moveTo(X-dx,Y-dy);c.lineTo(X+dx,Y+dy);c.stroke();c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.42)';c.beginPath();c.moveTo(X-dx*.7-.6,Y-dy*.7-.9);c.lineTo(X+dx*.7-.6,Y+dy*.7-.9);c.stroke()}},
paint:function(){c.fillStyle='#2c6070';c.fillRect(0,0,W,H*.8);c.fillStyle='#b8644a';c.fillRect(0,H*.8,W,H*.2);c.lineCap='round';var col=function(m,t){var a,b,s;if(m===2){if(t<.16){a=[255,246,196];b=[246,214,92];s=t/.16}else if(t<.42){a=[246,214,92];b=[206,164,44];s=(t-.16)/.26}else if(t<.70){a=[206,164,44];b=[150,92,36];s=(t-.42)/.28}else{a=[150,92,36];b=[72,38,44];s=(t-.7)/.3}}else if(m===4){a=[160,196,96];b=[22,70,58];s=t*1.3}else if(m===3){a=[120,78,50];b=[44,26,24];s=t}else if(m===1){a=[214,120,84];b=[70,30,58];s=(t-.2)*1.35}else{a=[72,128,140];b=[24,62,86];s=t*2.6}s=cl(s);return[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,a[2]+(b[2]-a[2])*s]};
[[2600,30,56],[5200,15,30],[4200,8,18]].forEach(function(p,n){for(var i=0;i<p[0];i++){var x=R()*W,y=R()*H,k=(y|0)*W+(x|0),m=M[k];if(n===2&&m<2&&R()<.72)continue;var q=col(m,T[k]),j=(R()-.5)*26,an=m===2?Math.atan2(NY[k],NX[k])+1.57+(R()-.5)*.6:m===4?-.35+(R()-.5)*.5:m===1?(R()-.5)*.25:.9+Math.sin(x*.008+y*.006)*.9+(R()-.5)*.5;if(m===3)an=1.5;var L=p[2]*(.35+R()*.3)*(m===3?.5:1),w=p[1]*(.5+R()*.5)*(m===3?.45:1);var dx=Math.cos(an)*L,dy=Math.sin(an)*L,rg=function(f,a){return'rgba('+cl((q[0]+j)*f/255)*255+','+cl((q[1]+j)*f/255)*255+','+cl((q[2]+j)*f/255)*255+','+a+')'};c.lineWidth=w;c.strokeStyle=rg(.62,.55);c.beginPath();c.moveTo(x-dx+1.6,y-dy+2.4);c.lineTo(x+dx+1.6,y+dy+2.4);c.stroke();c.strokeStyle=rg(1,1);c.beginPath();c.moveTo(x-dx,y-dy);c.lineTo(x+dx,y+dy);c.stroke();c.lineWidth=Math.max(1,w*.12);c.strokeStyle=rg(1.22,.7);c.beginPath();c.moveTo(x-dx-w*.12,y-dy-w*.26);c.lineTo(x+dx-w*.12,y+dy-w*.26);c.stroke()}})}
};
var B=document.querySelectorAll('[data-k]'),nm=document.querySelector('[data-sn]'),ds=document.querySelector('[data-sd]');function go(i){sd=7;c.globalAlpha=1;(DRAW[B[i].dataset.k]||DRAW.gravure)();B.forEach(function(x,k){x.setAttribute('aria-pressed',k===i)});nm.textContent=D[i][0];ds.textContent=D[i][1];cv.setAttribute('aria-label','A pear on a table, '+D[i][0])}B.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});go(0);window.__states=go})();