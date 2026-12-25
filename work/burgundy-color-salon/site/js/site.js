window.HOURS = [[["10:00","18:00"]],[["9:00","19:00"]],[["9:00","19:00"]],[["9:00","19:00"]],[["9:00","19:00"]],[["9:00","19:00"]],[["10:00","18:00"]]];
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
var R=document.querySelector('[data-q1bc]'),O=JSON.parse(R.dataset.q1bc),si=O.on,wi=0,root=document.documentElement,bs=R.querySelectorAll('[data-s]'),cs=R.querySelectorAll('.q1bc__r canvas');
var G=[[[24,30],[16,190],[11,400],[20,600]],[[60,30],[60,190],[60,400],[60,604]],[[96,30],[104,190],[109,400],[100,600]]],brown=['#2e170e','#4a2817','#5b3420'];
function dye(i,w){var s=O.s[i],h=s[1],k=O.w[w][0];if(k==='pieces')return{base:s[4]?['#6d4422','#86582c','#966637']:brown,hi:h[2],hiP:.42,hiFrom:0,gloss:.85};if(k==='painted')return{base:s[4]?['#5a3519','#a87a42',h[2]]:['#2b160d','#3d1f13',h[2]],hi:Q1S.lift(h[2],.16),hiP:.45,hiFrom:.22,gloss:.95};if(k==='fade')return{base:[s[4]?'#3a2012':'#1d100b',s[4]?'#8a5a2c':h[0],h[2]],gloss:.85};if(k==='sheer')return{base:h,gloss:1.7};return{base:h,gloss:.9}}
function tress(c,i,w){var g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,120,600);Q1S.hair(g,{seed:'t'+i,guides:G,even:1,locks:30,per:20,seg:16,w:1.7,amp:3.5,wave:1.1,sp:.13,tip:.55,len:[.9,1],bands:[.2,.58],dye:dye(i,w)});
 var m=g.createLinearGradient(0,24,0,90);m.addColorStop(0,'rgba(10,5,4,.7)');m.addColorStop(1,'rgba(10,5,4,0)');g.globalCompositeOperation='source-atop';g.fillStyle=m;g.fillRect(0,24,120,70);g.globalCompositeOperation='source-over';
 var b=g.createLinearGradient(16,0,104,0);b.addColorStop(0,'#0d0908');b.addColorStop(.35,'#4d413b');b.addColorStop(1,'#0d0908');g.fillStyle=b;g.beginPath();if(g.roundRect)g.roundRect(17,16,86,34,6);else g.rect(17,16,86,34);g.fill();g.fillStyle='#d9b266';g.fillRect(17,40,86,4);g.strokeStyle='#b88a3a';g.lineWidth=7;g.beginPath();g.arc(60,13,9,0,7);g.stroke()}
bs.forEach(function(b,i){tress(cs[i],i,0);b.addEventListener('click',function(){pick(i,wi)})});
R.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){pick(si,+b.dataset.w)})});
function pick(i,w){if(i!==si)tress(cs[si],si,0);si=i;wi=w;var s=O.s[i],y=O.w[w],svc=y[2],line=y[3];if(y[0]==='all'&&s[4]===2){svc=O.dbl[0];line=O.dbl[1]}tress(cs[i],i,w);bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});R.querySelectorAll('[data-w]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.w===w)});root.style.setProperty('--wall',s[2]);root.style.setProperty('--wallink',s[3]);
 R.querySelector('[data-name]').textContent=s[0]+', '+y[1].toLowerCase();var p=R.querySelector('[data-say]');p.textContent='Ask for '+(/^(high|bal|omb)/i.test(svc)?'':'a ');var b=document.createElement('b');b.textContent=svc;p.appendChild(b);p.appendChild(document.createTextNode('. '+line));
 var f=document.querySelector('form.rq');if(f)Array.prototype.forEach.call(f.elements,function(e){if(e.name==='Service')Array.prototype.forEach.call(e.options,function(o,n){if(o.text.toLowerCase()===svc.toLowerCase())e.selectedIndex=n});if(e.name==='Color you want')e.value=s[0]})}
pick(si,0)
})();