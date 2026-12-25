window.HOURS = [null,[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["07:30","19:00"]],[["08:00","17:00"]]];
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

(function(){
var H=document.querySelector('[data-q1jc]'),cv=H.querySelector('canvas'),x=cv.getContext('2d'),lab=H.querySelector('.q1jc-l'),root=document.documentElement,D=Math.min(2,window.devicePixelRatio||1),W=0,Hh=0,cw,rh,cols,rows,pick=null,sp={};
function hsl(h,s,l){h/=360;s/=100;l/=100;var q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;function f(t){t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p}return[f(h+1/3)*255|0,f(h)*255|0,f(h-1/3)*255|0]}
function css(c,k){return'rgb('+c.map(function(v){return Math.max(0,Math.min(255,k==null?v:k>1?v+(255-v)*(k-1):v*k))|0}).join(',')+')'}
// the shelves run through the colors the way a tailor sorts them
var HU=[[44,62,88],[46,78,68],[40,86,56],[30,86,52],[20,80,48],[10,74,46],[352,68,44],[340,60,46],[326,48,46],[300,34,40],[276,36,42],[250,38,44],[226,52,42],[214,64,46],[200,60,46],[186,60,34],[168,48,32],[140,34,34],[96,34,36],[66,44,36],[34,38,40],[26,34,28],[220,8,58],[220,10,22]];
function color(c,r){var f=(c+r*.72)*HU.length/(W<700?13:cols+2.4),i=((f|0)+(W<700?14:11))%HU.length,b=HU[i],l=b[2]+[10,-2,-12,5,-8,14,-4,8,-14][(r*4+c*7)%9]*.8;return hsl(b[0],b[1],Math.max(13,Math.min(91,l)))}
function spool(c){var k=c.join();if(sp[k])return sp[k];var w=cw,h=rh,o=document.createElement('canvas');o.width=w*D;o.height=h*D;var g=o.getContext('2d');g.scale(D,D);
 var b=h-9,t=h*.2,bw=w*.385,tw=w*.262,m=w/2,i,y,gr;
 g.fillStyle='rgba(5,8,20,.4)';g.beginPath();g.ellipse(m+4,b+1,bw*1.05,4,0,0,7);g.fill();g.save();g.translate(7,3);g.fillStyle='rgba(6,9,22,.32)';g.beginPath();g.moveTo(m-bw,b);g.lineTo(m-tw,t);g.lineTo(m+tw,t);g.lineTo(m+bw,b);g.fill();g.restore();
 gr=g.createLinearGradient(m-tw,0,m+tw,0);gr.addColorStop(0,'#b9b2a0');gr.addColorStop(.35,'#fffaf0');gr.addColorStop(1,'#8f8875');g.fillStyle=gr;g.fillRect(m-tw*.62,t-h*.075,tw*1.24,h*.1);g.beginPath();g.ellipse(m,t-h*.075,tw*.62,2.6,0,0,7);g.fillStyle='#efe9da';g.fill();g.beginPath();g.ellipse(m,t-h*.075,tw*.3,1.4,0,0,7);g.fillStyle='#3a3426';g.fill();
 g.fillStyle=gr;g.beginPath();g.ellipse(m,b-1,bw*1.06,4.4,0,0,7);g.fill();
 g.save();g.beginPath();g.moveTo(m-bw,b-3);g.quadraticCurveTo(m,b+4,m+bw,b-3);g.lineTo(m+tw,t);g.quadraticCurveTo(m,t+3.5,m-tw,t);g.closePath();g.clip();
 gr=g.createLinearGradient(m-bw,0,m+bw,0);gr.addColorStop(0,css(c,.5));gr.addColorStop(.2,css(c,.92));gr.addColorStop(.36,css(c,1.34));gr.addColorStop(.52,css(c));gr.addColorStop(.82,css(c,.66));gr.addColorStop(1,css(c,.4));g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(y=t-4,i=0;y<b+6;y+=1.55,i++){g.strokeStyle=i%2?'rgba(0,0,0,.2)':'rgba(255,255,255,.17)';g.lineWidth=.7;g.beginPath();g.moveTo(m-bw,y+(i%4<2?2.4:-1));g.quadraticCurveTo(m,y+4.6,m+bw,y+(i%4<2?-1:2.4));g.stroke()}
 g.restore();return sp[k]=o}
function at(c,r){return{c:c,r:r,x:c*cw+ox,y:r*rh+oy}}var ox=0,oy=0;
function size(){var q=H.getBoundingClientRect();W=q.width;Hh=q.height;cv.width=W*D;cv.height=Hh*D;cw=W<700?W/6.5:W<1100?74:80;rh=cw*1.34;cols=Math.ceil(W/cw)+1;rows=Math.ceil(Hh/rh)+1;ox=-cw*.25;oy=W<700?-rh*.3:-rh*.42;sp={}}
function draw(){x.setTransform(D,0,0,D,0,0);var g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'#2b3b60');g.addColorStop(1,'#1a2542');x.fillStyle=g;x.fillRect(0,0,W,Hh);
 for(var r=0;r<rows;r++){var y=r*rh+oy+rh;x.fillStyle='rgba(6,10,24,.45)';x.fillRect(0,y+3,W,9);g=x.createLinearGradient(0,y-9,0,y+4);g.addColorStop(0,'#e3c08c');g.addColorStop(.42,'#c99a5e');g.addColorStop(.5,'#a87840');g.addColorStop(1,'#80562a');x.fillStyle=g;x.fillRect(0,y-9,W,13);for(var c=0;c<cols;c++){var p=at(c,r);if(pick&&pick.c===c&&pick.r===r)continue;x.drawImage(spool(color(c,r)),p.x,p.y-5,cw,rh)}}
 if(pick){var P=at(pick.c,pick.r),C=color(pick.c,pick.r),k=1.2;x.save();x.shadowColor='rgba(255,246,214,.9)';x.shadowBlur=26*D;x.drawImage(spool(C),P.x-cw*(k-1)/2,P.y-5-rh*(k-1),cw*k,rh*k);x.restore();
  var L=lab.getBoundingClientRect(),q=H.getBoundingClientRect(),l=L.left-q.left,ri=L.right-q.left,t=L.top-q.top,b=L.bottom-q.top,sx=P.x+cw*.32,sy=P.y+rh*.52,ex,ey,mx,my;
  if(W<960){var up=sy<t;ex=Math.max(l+40,Math.min(ri-40,W-sx));ey=up?t+6:b-6;mx=(sx+ex)/2;my=up?Math.max(sy,ey)+4:sy+rh*.9;}else{ex=ri-8;ey=Math.max(t+60,Math.min(b-60,Hh*.5+(sy-Hh*.5)*.4));mx=(sx+ex)/2;my=Math.max(sy,ey)+90}
  [['rgba(4,6,16,.5)',5,4],[css(C,.55),4.2,0],[css(C,1.12),2.4,-.4]].forEach(function(s){x.strokeStyle=s[0];x.lineWidth=s[1];x.lineCap='round';x.beginPath();x.moveTo(sx,sy+s[2]);x.bezierCurveTo(sx-20,my+s[2],mx-10,my+s[2],ex,ey+s[2]);x.stroke()})}}
function set(c,r,K){pick={c:c,r:r};var C=K||color(c,r);document.querySelectorAll('.q1jc-s button').forEach(function(b){b.setAttribute('aria-pressed',!!K&&b.dataset.c===K.join())});var lum=(C[0]*.3+C[1]*.59+C[2]*.11);root.style.setProperty('--th',css(C));root.style.setProperty('--thd',css(C,.6));root.style.setProperty('--thl',css(C,1.45));document.body.classList.toggle('lightth',lum>150);draw()}
function first(T){var A=T||[184,38,60],L=lab.getBoundingClientRect(),N=H.querySelector('.q1jc-h').getBoundingClientRect(),q=H.getBoundingClientRect(),best=null,bs=1e9;for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var p=at(c,r),mx=p.x+cw/2,my=p.y+rh/2;if(mx<cw*.6||mx>W-cw*.6||my<rh*.5||my>Hh-rh*.4)continue;if(mx>L.left-q.left-cw*.6&&mx<L.right-q.left+cw*.6&&my>L.top-q.top-rh*.6&&my<L.bottom-q.top+rh*.6)continue;if(mx>N.left-q.left-cw*.45&&mx<N.right-q.left+cw*.45&&my>N.top-q.top-rh*.3&&my<N.bottom-q.top+rh*.45)continue;var C=color(c,r),d=Math.abs(C[0]-A[0])+Math.abs(C[1]-A[1])+Math.abs(C[2]-A[2])*1.4+Math.abs(my-(W<960?Hh-rh*1.6:Hh*.42))*.22+Math.abs(mx-(W<960?W*.6:W*.72))*.12;if(d<bs){bs=d;best=[c,r]}}if(best)set(best[0],best[1],T);else draw()}
cv.addEventListener('click',function(e){var q=cv.getBoundingClientRect(),c=Math.floor((e.clientX-q.left-ox)/cw),r=Math.floor((e.clientY-q.top-oy)/rh);if(c>=0&&r>=0)set(c,r)});
document.querySelectorAll('.q1jc-s button').forEach(function(b){b.addEventListener('click',function(){first(b.dataset.c.split(',').map(Number))})});
size();first();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){size();first([184,38,60])});var lw=innerWidth,tm;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(tm);tm=setTimeout(function(){size();first()},150)});
var P=document.querySelector('[data-patches]');if(P){var I=JSON.parse(P.dataset.patches),a=P.querySelector('.q1jc-p__a');P.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){var i=I[+b.dataset.p];P.querySelectorAll('[data-p]').forEach(function(o){o.setAttribute('aria-pressed',o===b)});a.querySelector('h3').textContent=i.t;a.querySelector('b').textContent=i.m;a.querySelector('p').textContent=i.d;var l=a.querySelector('a');l.href=i.href;l.textContent=i.label;var s=document.querySelector('form.rq select[name="What is it?"]');if(s&&i.sel!=null)s.selectedIndex=i.sel})})}
var T=document.querySelector('[data-ticket]');if(T){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),w=n.getDay(),m=n.getHours()*60+n.getMinutes(),cut=+T.dataset.ticket,ds=T.dataset.days,N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],o=T.querySelector('span');if(ds.indexOf(w)>-1&&m<cut){var lf=cut-m,h=lf/60|0;o.textContent=(h?h+' hr ':'')+lf%60+' min left for today'}else{for(var j=1;j<8;j++)if(ds.indexOf((w+j)%7)>-1){o.textContent='Next chance: '+(j===1?'tomorrow, ':'')+N[(w+j)%7]+' morning';break}}}
})();