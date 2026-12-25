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

window.Q1S=(function(){
function rng(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return function(){h+=0x6D2B79F5;var t=h;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function hex(c){c=c.replace('#','');return[0,2,4].map(function(i){return parseInt(c.substr(i,2),16)})}
function mx(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function cr(a,b,c,d,t){var t2=t*t,t3=t2*t;return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3)}
function along(g,t){var n=g.length-1,x=Math.max(0,Math.min(.99999,t))*n,i=x|0,f=x-i,p=g[Math.max(0,i-1)],q=g[i],r=g[i+1],s=g[Math.min(n,i+2)];return[cr(p[0],q[0],r[0],s[0],f),cr(p[1],q[1],r[1],s[1],f)]}
function at(G,u,t){var n=G.length-1,x=Math.max(0,Math.min(.99999,u))*n,i=x|0,f=x-i,a=along(G[Math.max(0,i-1)],t),b=along(G[i],t),c=along(G[i+1],t),d=along(G[Math.min(n,i+2)],t);return[cr(a[0],b[0],c[0],d[0],f),cr(a[1],b[1],c[1],d[1],f)]}
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function ramp(D,t){return t<.5?mx(D[0],D[1],sm(.02,.5,t)):mx(D[1],D[2],sm(.5,.96,t))}
function hair(x,o){
 var r=rng(o.seed||'h'),G=o.guides,N=o.locks||120,per=o.per||18,seg=o.seg||22,L=o.len||[.86,1],dy=o.dye,B=dy.base.map(hex),H=dy.hi&&hex(dy.hi),LO=dy.lo&&hex(dy.lo),gl=dy.gloss==null?.8:dy.gloss,K=[],i,j,k;
 for(i=0;i<N;i++){var z=i/N;K.push({u:o.even?(i*0.61803399)%1:r(),z:z,ln:L[0]+(L[1]-L[0])*r(),ph:r()*6.28,am:(o.amp==null?6:o.amp)*(.5+r()),fr:(o.wave||2.4)*(.8+r()*.4),sp:(o.sp||.05)*(.6+r()*.9),h:r(),t:r(),g:.7+r()*.6,o:(r()-.5)*.05})}
 x.lineCap='round';x.lineJoin='round';
 K.forEach(function(c){
  var light=H&&c.h<(dy.hiP||0),low=LO&&!light&&c.t<(dy.loP||0),back=.52+.52*c.z;
  for(j=0;j<per;j++){var a=(j+r())/per*2-1,tone=back*(.74+r()*.5),ln=c.ln*(.93+r()*.09),px,py,w=(o.w||1.5)*(.6+r()*.7),t0=o.root?r()*o.root:0;
   for(k=0;k<=seg;k++){var q=k/seg,t=t0+(ln-t0)*q,tight=o.tip==null?.12:o.tip,sp=c.sp*a*(1-(1-tight)*Math.pow(q,2.6))*(.55+.45*sm(0,.25,q)),p=at(G,c.u+sp,t),n=at(G,c.u+sp,Math.min(1,t+.012)),dx=n[0]-p[0],dyy=n[1]-p[1],m=Math.sqrt(dx*dx+dyy*dyy)||1,wv=Math.sin(q*c.fr*6.28+c.ph+a*.5)*c.am*sm(.12,.6,q);
    var X=p[0]-dyy/m*wv,Y=p[1]+dx/m*wv;
    if(k&&q>=(o.from||0)&&q<=(o.to||1)){
     var col=ramp(B,t);if(light)col=mx(col,H,sm((dy.hiFrom||0),(dy.hiFrom||0)+.22,t)*(.75+.25*r()));if(low)col=mx(col,LO,sm(.05,.25,t)*.85);
     var s=tone,gb=0;(o.bands||[.22,.6]).forEach(function(b,ix){var e=(t-b-c.o)/(ix?.085:.07);gb+=Math.exp(-e*e)*(ix?.7:1)});
     s*=1+(.55*gb)*c.g*gl;col=[col[0]*s,col[1]*s,col[2]*s];var wh=Math.min(.62,gb*gl*.34*c.g*(.3+c.z*.7));col=mx(col,[255,244,226],wh*(r()*.5+.5));
     if(o.shade){var sh=o.shade(X,Y,t,c.u);col=[col[0]*sh,col[1]*sh,col[2]*sh]}
     x.strokeStyle='rgb('+(col[0]|0)+','+(col[1]|0)+','+(col[2]|0)+')';x.lineWidth=w*(1-.55*sm(.55,1,q));x.beginPath();x.moveTo(px,py);x.lineTo(X,Y);x.stroke()}
    px=X;py=Y}}
 })}
return{lift:function(h,t){var c=mx(hex(h),[255,246,230],t);return'#'+c.map(function(v){return(v|0).toString(16).padStart(2,'0')}).join('')},rng:rng,hex:hex,mx:mx,at:at,sm:sm,hair:hair}})();

(function(){
var R=document.querySelector('[data-q1al]'),cv=R.querySelector('.q1al__a canvas'),x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,S=Math.min(2,window.devicePixelRatio||1)*(innerWidth<700?.75:1.1);S=Math.max(1,Math.min(2,S));
var DY={single:{base:['#5b2413','#6d2d17','#74321a'],gloss:.85},glaze:{base:['#6d2412','#8a3015','#96391a'],gloss:1.55},highlights:{base:['#4a2616','#633319','#6f3c1f'],hi:'#efc682',hiP:.36,hiFrom:0,gloss:.9},balayage:{base:['#432213','#74401f','#c98a48'],hi:'#edbf78',hiP:.26,hiFrom:.28,gloss:.95},ombre:{base:['#22110b','#4d2714','#e0a55e'],gloss:.9},lowlights:{base:['#b98446','#cb9757','#d8aa6a'],lo:'#6b3a1c',loP:.36,gloss:.8}};
var G=[[[850,156],[812,94],[720,66],[612,98],[502,146],[380,138],[262,84],[128,58]],[[842,166],[794,112],[702,100],[602,150],[490,210],[370,212],[245,164],[92,140]],[[826,180],[772,152],[690,162],[590,226],[480,290],[360,302],[226,272],[74,262]],[[806,212],[752,212],[676,242],[580,312],[470,370],[350,386],[226,376],[96,388]],[[790,268],[738,304],[664,344],[570,402],[470,448],[366,466],[266,482],[170,532]]];
function face(c){
 var g=c.createLinearGradient(640,300,930,240);g.addColorStop(0,'#0f5058');g.addColorStop(.45,'#1c777d');g.addColorStop(1,'#39a0a2');
 var f=new Path2D('M836 128C862 146 882 174 887 206C889 219 883 229 885 239C890 258 903 272 911 286C915 294 909 301 899 303C893 304 892 309 894 315C900 319 906 325 904 331C902 336 896 338 890 339C897 341 902 347 899 353C896 359 888 361 886 367C885 374 892 381 890 391C887 406 873 414 854 413C832 412 812 404 797 408C789 430 792 462 804 494C818 526 868 548 906 566C954 592 974 650 984 790L490 790C510 660 576 588 634 556C672 530 688 494 688 430L706 180Z');
 c.fillStyle=g;c.fill(f);c.save();c.clip(f);var s=c.createRadialGradient(790,440,6,790,440,150);s.addColorStop(0,'rgba(6,44,50,.7)');s.addColorStop(.5,'rgba(6,44,50,.34)');s.addColorStop(1,'rgba(6,44,50,0)');c.save();var u=new Path2D('M868 417C820 402 792 406 752 352L600 300L560 760L990 760L900 480Z');c.clip(u);c.fillStyle=s;c.fillRect(560,260,420,420);c.restore();
 s=c.createRadialGradient(846,300,4,846,300,52);s.addColorStop(0,'rgba(240,140,110,.3)');s.addColorStop(1,'rgba(240,140,110,0)');c.fillStyle=s;c.fillRect(780,230,130,140);c.restore();
 c.fillStyle='#e0745b';c.beginPath();c.moveTo(893,317);c.bezierCurveTo(900,320,906,325,904,331);c.bezierCurveTo(902,336,896,338,890,339);c.bezierCurveTo(880,338,872,336,866,338);c.bezierCurveTo(874,328,882,321,893,317);c.fill();c.fillStyle='#ee8d72';c.beginPath();c.moveTo(866,338);c.bezierCurveTo(874,338,882,339,890,339.500);c.bezierCurveTo(897,341,902,347,899,353);c.bezierCurveTo(896,358,890,359,886,361);c.bezierCurveTo(878,356,872,348,866,338);c.fill();
 c.strokeStyle='#07333a';c.lineCap='round';c.lineWidth=3.4;c.beginPath();c.moveTo(838,240);c.quadraticCurveTo(853,254,874,250);c.stroke();c.lineWidth=2;[[846,246,842,256],[852,249.500,850,261],[859,251,860,263],[866,251.500,870,262],[872,250.500,880,259]].forEach(function(l){c.beginPath();c.moveTo(l[0],l[1]);c.quadraticCurveTo((l[0]+l[2])/2-1,(l[1]+l[3])/2+1,l[2],l[3]);c.stroke()});
 c.lineWidth=5;c.strokeStyle='rgba(7,51,58,.72)';c.beginPath();c.moveTo(832,214);c.quadraticCurveTo(852,200,876,208);c.stroke();
 c.lineWidth=2;c.strokeStyle='rgba(7,51,58,.5)';c.beginPath();c.moveTo(893,300);c.quadraticCurveTo(887,294,881,298);c.stroke();
}
function paint(key){var c=document.createElement('canvas');c.width=1000*S;c.height=770*S;var g=c.getContext('2d');g.scale(S,S);
 Q1S.hair(g,{seed:'under',guides:G,locks:26,per:16,seg:16,w:2.4,amp:10,wave:1.5,sp:.12,len:[.62,.86],dye:{base:DY[key].base.map(function(h){return h}),gloss:.1},shade:function(){return .5}});
 face(g);Q1S.hair(g,{seed:'lex',guides:G,locks:132,per:20,seg:21,w:1.75,amp:9,wave:1.6,sp:.07,len:[.8,1],dye:DY[key]});
 Q1S.hair(g,{seed:'fly',guides:G,locks:16,per:2,seg:20,w:.8,amp:26,wave:1.9,sp:.03,len:[.86,1.02],dye:DY[key]});return c}
var C={},on=R.dataset.on,run=0;function get(k){return C[k]||(C[k]=paint(k))}
cv.width=1000*S;cv.height=770*S;x.drawImage(get(on),0,0);
var tmp=document.createElement('canvas');tmp.width=cv.width;tmp.height=cv.height;var tx=tmp.getContext('2d');
function dye(k){if(k===on)return;var a=get(on),b=get(k),id=++run,t0=null;on=k;if(still){x.clearRect(0,0,cv.width,cv.height);x.drawImage(b,0,0);return}
 requestAnimationFrame(function f(t){if(id!==run)return;if(t0==null)t0=t;var q=Math.min(1,(t-t0)/800);q=1-Math.pow(1-q,2.2);var W=cv.width,e=W*(1.02-1.25*q);tx.globalCompositeOperation='source-over';tx.clearRect(0,0,W,tmp.height);tx.drawImage(b,0,0);tx.globalCompositeOperation='destination-in';var g=tx.createLinearGradient(e,0,e+W*.2,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');tx.fillStyle=g;tx.fillRect(0,0,W,tmp.height);x.globalCompositeOperation='source-over';x.drawImage(a,0,0);x.globalCompositeOperation='source-atop';x.drawImage(tmp,0,0);x.globalCompositeOperation='source-over';if(q<1)requestAnimationFrame(f);else{x.clearRect(0,0,W,cv.height);x.drawImage(b,0,0)}})}
var say=R.querySelector('[data-say]');R.querySelectorAll('[data-tone]').forEach(function(b){
 var c=b.querySelector('canvas'),g=c.getContext('2d'),W=c.width,H=c.height;Q1S.hair(g,{seed:'sw',guides:[[[W+30,-14],[W*.6,-8],[W*.3,-14],[-40,-10]],[[W+30,H*.5],[W*.6,H*.56],[W*.3,H*.48],[-40,H*.5]],[[W+30,H+12],[W*.6,H+16],[W*.3,H+8],[-40,H+14]]],even:1,locks:44,per:12,seg:12,w:2.2,amp:3,wave:1,sp:.06,tip:1,len:[1,1],dye:DY[b.dataset.tone]});
 b.addEventListener('click',function(){R.querySelectorAll('[data-tone]').forEach(function(o){o.setAttribute('aria-pressed',o===b)});say.innerHTML='';var n=document.createElement('b');n.textContent=b.textContent;say.appendChild(n);say.appendChild(document.createTextNode(b.dataset.line));dye(b.dataset.tone)})});
// make the other colors ready while nothing is happening
var rest=Object.keys(DY).filter(function(k){return k!==on});(function next(){if(!rest.length)return;(window.requestIdleCallback||function(f){setTimeout(f,400)})(function(){get(rest.shift());setTimeout(next,120)})})();

var L=document.querySelector('[data-locks]');if(L){var I=JSON.parse(L.dataset.locks),cs=L.querySelectorAll('canvas'),T=L.querySelector('.q1al-l__t');
 var V=function(sw){return[[[84-sw,-10],[70-sw,90],[62,200],[74,320]],[[160,-10],[160,90],[160,200],[160,322]],[[236+sw,-10],[250+sw,90],[258,200],[246,320]]]};
 var brown=['#4e2713','#6b371b','#7c4423'],LK={roots:{dye:{base:['#a39a90','#7a3a1c','#843f1f'],stop:.2,gloss:.7}},even:{dye:{base:['#6d3018','#7a381c','#843f1f'],gloss:1.05}},stripe:{locks:22,sp:.11,dye:{base:brown,hi:'#f3d9a0',hiP:.5,hiFrom:0,gloss:.6}},soft:{dye:{base:['#4e2713','#7f4a25','#d29a58'],hi:'#efc682',hiP:.22,hiFrom:.32,gloss:1}},puff:{sw:26,seg:60,amp:13,wave:7,sp:.13,tip:1.5,len:[.7,1],w:1.3,dye:{base:brown,gloss:.25}},flat:{amp:2,wave:1,dye:{base:brown,gloss:1.35}},plain:{amp:3,wave:1,dye:{base:['#5a3a26','#6b4730','#755038'],gloss:.35}},curl:{amp:27,wave:2.5,sync:1,sp:.1,tip:.3,dye:{base:['#4e2713','#7a4423','#a5682f'],gloss:1.2}},patch:{dye:{base:['#4a2413','#d9762a','#cdb26a'],lo:'#5d2c14',loP:.3,gloss:.45}},fixed:{dye:{base:['#5a3018','#8a5529','#a06a36'],gloss:1.05}}};
 var lock=function(c,k){var g=c.getContext('2d'),o=LK[k];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(c.width/320,0,0,c.width/320,0,0);Q1S.hair(g,{seed:'lk'+(o.sync?'c':''),guides:V(o.sw||0),locks:o.locks||54,per:18,seg:o.seg||26,w:1.5,amp:o.amp==null?4:o.amp,wave:o.wave||1.3,sync:o.sync,sp:o.sp||.09,tip:o.tip==null?.35:o.tip,len:o.len||[.9,1.02],dye:o.dye});var m=g.createLinearGradient(0,0,0,30);m.addColorStop(0,'rgba(7,33,38,.75)');m.addColorStop(1,'rgba(7,33,38,0)');g.globalCompositeOperation='source-atop';g.fillStyle=m;g.fillRect(0,0,320,30);g.globalCompositeOperation='source-over';g.fillStyle='#ffc98f';g.beginPath();if(g.roundRect)g.roundRect(66,0,188,17,3);else g.rect(66,0,188,17);g.fill();g.fillStyle='rgba(120,60,20,.35)';g.fillRect(66,11,188,6)};
 var show=function(k){var i=I[k];lock(cs[0],i.a);lock(cs[1],i.b);T.querySelector('h3').textContent=i.t;T.querySelector('p').textContent=i.d;L.querySelectorAll('[data-l]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.l===k)})};
 L.querySelectorAll('[data-l]').forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.l)})});show(0)}

var M=document.querySelector('[data-comb]');if(M){var s=JSON.parse(M.dataset.comb),r=M.querySelector('input'),o=M.querySelector('output'),y=M.querySelector('[data-you]'),nth=function(n){var t=n%100;return n+(t>10&&t<14?'th':(['th','st','nd','rd'][n%10]||'th'))};
 var walk=function(){var v=+r.value,X=84+(v-s.from)*(832/(s.to-s.from));y.setAttribute('transform','translate('+X+' 0)');var n=v>s.b?v-s.b:v<s.a?s.a-v:0;o.textContent=n?'From '+nth(v)+', walk '+n+(n>1?' blocks ':' block ')+(v>s.b?'down ':'up ')+s.ave+'. We’re just past '+nth(v>s.b?s.b:s.a)+'.':'You’re on our corner. We’re between '+nth(s.a)+' and '+nth(s.b)+'.'};r.addEventListener('input',walk);walk()}
})();