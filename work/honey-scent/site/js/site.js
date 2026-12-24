window.HOURS = [[["8:00","20:00"]],[["8:00","20:00"]],[["8:00","20:00"]],[["8:00","20:00"]],[["8:00","20:00"]],[["8:00","20:00"]],[["8:00","20:00"]]];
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
;(function(){document.querySelectorAll('[data-menu]').forEach(function(m){
  var gs=[].slice.call(m.querySelectorAll('details')),wide=matchMedia('(min-width:860px)'),sec=m.closest('section');
  function open(){if(wide.matches)gs.forEach(function(g){g.open=true;});}open();wide.addEventListener('change',open);
  var tabs=sec.querySelectorAll('.mn-tabs button');tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});m.classList.toggle('one',!!b.dataset.g);gs.forEach(function(g){var on=!b.dataset.g||g.dataset.k===b.dataset.g;g.hidden=!on;if(on&&b.dataset.g)g.open=true;});});});
  var q=sec.querySelector('.mn-find input'),none=sec.querySelector('.mn-none');if(q)q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),any=false;gs.forEach(function(g,i){var hit=0,t=g.querySelector('h3').textContent.toLowerCase().indexOf(v)>-1;g.querySelectorAll('li').forEach(function(l){var on=!v||t||l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!on;if(on)hit++;});g.hidden=!hit;if(hit)any=true;g.open=wide.matches||(v?hit>0:i===0);});none.hidden=any;});
});})();
(function(){var c=document.querySelector('[data-br]');if(!c)return;var KS=["fix","tint","lift-up","light","organic","lash","both","lip"],cur=0,g=c.getContext('2d'),D=Math.min(2,window.devicePixelRatio||1),W,H,still=matchMedia('(prefers-reduced-motion:reduce)').matches,after=true;
function rs(s){return function(){s=(s*16807)%2147483647;return (s&0xfffff)/1048576}}
// one state is: brow, lash, lip opacity; stray hairs; density; lift 0-1; tone rgb; length; curl
var NAT={br:1,la:0,li:0,st:1,de:.6,up:0,r:122,g:88,b:60,le:.84,cu:0,no:1},T={fix:{st:0,de:1,r:74,g:46,b:28,le:.9,no:.35},tint:{de:.95,r:52,g:32,b:20,no:.8},'lift-up':{st:0,de:1,up:1,r:74,g:46,b:28,le:1.14,no:.25},light:{st:0,de:1,r:190,g:138,b:78,le:.9,no:.35},organic:{st:0,de:1,r:98,g:62,b:36,le:1,no:.3,up:.35},lash:{br:0,la:1,cu:1,r:26,g:18,b:14},lip:{br:0,li:1,cu:1},both:{la:1,st:0,de:1,r:74,g:46,b:28,le:.9,no:.35,cu:1}};
function st(k,a){var o={},n;for(n in NAT)o[n]=NAT[n];if(k==='lash'){o.br=0;o.la=1}if(k==='lip'){o.br=0;o.li=1}if(k==='both')o.la=1;if(a)for(n in T[k])o[n]=T[k][n];return o}
var HR=[],SR=[],DT=[],r=rs(77);for(var i=0;i<470;i++){var u=Math.pow(r(),.93),v=r();HR.push([u,v,r(),r(),r()])}for(i=0;i<46;i++)SR.push([r(),r(),r(),r()]);for(i=0;i<1500;i++)DT.push([r(),r(),r(),r()]);
HR.sort(function(a,b){return a[1]-b[1]});
function mid(u){var x=.14+u*.73,y=.5-.17*Math.sin(Math.PI*Math.pow(u,.92)*.80+.10)+.055*u;return[x,y]}
function thick(u){return u<.1?.052+u*.28:u<.45?.08:.08*(1-Math.pow((u-.45)/.55,1.25)*.93)}
function paint(s){g.setTransform(1,0,0,1,0,0);var w=c.width,h=c.height;g.clearRect(0,0,w,h);var bg=g.createRadialGradient(w*.4,h*.3,0,w*.5,h*.5,h*.75);bg.addColorStop(0,'#fff8e6');bg.addColorStop(1,'#f8dfab');g.fillStyle=bg;g.fillRect(0,0,w,h);var both=s.la>.01&&s.br>.01,oy=both?-.115:.03,U=w;
 g.lineCap='round';if(s.br>.01){g.globalAlpha=s.br;var col='rgb('+(s.r|0)+','+(s.g|0)+','+(s.b|0)+')';HR.forEach(function(q,i){if(i/HR.length>s.de*1.0&&q[4]>s.de)return;var u=q[0],m=mid(u),n=mid(Math.min(1,u+.02)),t=Math.atan2((n[1]-m[1]),(n[0]-m[0])),th=thick(u),px=m[0]+(0)*Math.sin(t),py=m[1]+(q[1]-.42)*th;var low=q[1],na=t-(1.15*(1-u*.75))*(low*.9+.15)+(q[2]-.5)*(.25+s.no*.75);var up=t-1.25+u*.62+(q[2]-.5)*.22;var a=na+(up-na)*s.up,l=(.062+.03*q[3])*s.le*(u<.08?.8:1)*(1-.25*u);if(u>.86)l*=.8;var x0=px*U,y0=(py+oy)*h,x2=x0+Math.cos(a)*l*U*1.05,y2=y0+Math.sin(a)*l*U,bx=(x0+x2)/2-Math.sin(a)*l*U*.13*(low>.5?-1:1),by=(y0+y2)/2+Math.cos(a)*l*U*.13*(low>.5?-1:1);var e=.0052*U,sx=-Math.sin(a)*e*.5,sy=Math.cos(a)*e*.5;g.fillStyle=col;g.globalAlpha=s.br*(.62+.38*q[4]);g.beginPath();g.moveTo(x0-sx,y0-sy);g.quadraticCurveTo(bx-sx*.6,by-sy*.6,x2,y2);g.quadraticCurveTo(bx+sx*.6,by+sy*.6,x0+sx,y0+sy);g.fill()});
  if(s.st>.02)SR.forEach(function(q){var u=.08+q[0]*.9,m=mid(u),side=q[1]<.72?1:-1,off=thick(u)*.62+.012+q[2]*.075;var x=m[0]*U,y=(m[1]+oy+side*off)*h,a=-.5+(q[3]-.5)*1.5-u*.2,l=.04*U*(.6+q[2]*.6);g.globalAlpha=s.br*s.st*.8;g.strokeStyle=col;g.lineWidth=.0034*U;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.6,y+Math.sin(a)*l*.6-l*.1,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()});g.globalAlpha=1}
 if(s.la>.01){var q0=rs(31),n=58,cy=both?.56:.47,dark=.35+.65*s.cu;for(var i=0;i<n;i++){var t=i/(n-1),x=(.13+t*.74)*U,y=(cy+.085*Math.sin(Math.PI*t))*h,m=t*2-1,L=(.10+.075*Math.sin(Math.PI*(.12+.8*t))+.02*q0())*U*(.92+.1*s.cu),a0=Math.PI/2-m*.62;var dx=Math.cos(a0),dy=Math.sin(a0),cu=s.cu;var x1=x+dx*L*.55,y1=y+dy*L*(.62),x2=x+dx*L*(1+cu*.12)+m*L*.24*cu,y2=y+dy*L-L*.86*cu*.62;var e=.0062*U;g.globalAlpha=s.la;g.fillStyle='rgba('+(110-84*s.cu|0)+','+(78-60*s.cu|0)+','+(52-38*s.cu|0)+','+(.75+.25*dark)+')';g.beginPath();g.moveTo(x-e*.5,y);g.quadraticCurveTo(x1-e*.3,y1+L*.1*cu,x2,y2);g.quadraticCurveTo(x1+e*.7,y1+L*.17*cu,x+e*.5,y);g.fill()}g.globalAlpha=s.la;g.strokeStyle='#8a5b36';g.lineWidth=.007*U;g.beginPath();for(i=0;i<=30;i++){t=i/30;g[i?'lineTo':'moveTo']((.12+t*.76)*U,(cy-.003+.085*Math.sin(Math.PI*t))*h)}g.stroke();g.globalAlpha=1}
 if(s.li>.01){DT.forEach(function(q){var a=q[0]*6.283,rr=Math.pow(q[1],.62)*(1+.10*Math.sin(a*5+1)),x=(.5+Math.cos(a)*rr*.37)*U,y=.46*h+Math.sin(a)*rr*.17*U-Math.cos(a)*rr*.07*U,on=q[2]<.16+.84*s.cu;if(!on)return;var f=Math.max(.05,1-rr*.92);g.globalAlpha=s.li*(.10+.42*f)*(.45+.55*s.cu);g.fillStyle=q[3]<.5?'#d3566a':q[3]<.8?'#e27a80':'#bb3f57';g.beginPath();g.arc(x,y,U*(.010+.020*q[3]),0,7);g.fill()});g.globalAlpha=1}}
var now=st(KS[cur],true),run=0;function go(to,from){var id=++run,a=from||now,t0=null;if(still){now=to;paint(now);return}function f(t){if(id!==run)return;if(!t0)t0=t;var k=Math.min(1,(t-t0)/850),e=k*k*(3-2*k),o={},n;for(n in to)o[n]=a[n]+(to[n]-a[n])*e;now=o;paint(o);if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function size(){W=c.clientWidth;H=c.clientHeight;if(!W)return;c.width=W*D;c.height=H*D;paint(now)}size();addEventListener('resize',size);
var B=document.querySelectorAll('[data-c]'),ba=document.querySelector('[data-ba]');B.forEach(function(b,i){b.addEventListener('click',function(){cur=i;after=true;ba.textContent='See before';B.forEach(function(y){y.setAttribute('aria-pressed',y===b)});document.querySelectorAll('[data-cy]').forEach(function(p){p.hidden=+p.dataset.cy!==i});go(st(KS[i],true),st(KS[i],false))})});
ba.addEventListener('click',function(){after=!after;ba.textContent=after?'See before':'See after';go(st(KS[cur],after))})})();