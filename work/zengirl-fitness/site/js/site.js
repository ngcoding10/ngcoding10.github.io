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

(function(){var h=document.querySelector('[data-raked]');if(!h)return;var cv=h.querySelector('canvas'),x=cv.getContext('2d'),pen=h.querySelector('[data-pen]'),K=[].slice.call(h.querySelectorAll('.kb')),B=[["One",1,"for a private session","$143"],["Two",2,"each, for a duet","$93"],["Three",3,"for a semi-private","$82"],["Four",4,"for a semi-private","$82"]],P=[[.5,.62],[.26,.36],[.78,.30],[.74,.86]],one=[.52,.60],two=[[.30,.42],[.70,.78]],W,H,sc,ax,ay,wide,H0,N0,im,raf=0,T=.5,bw;
function lay(n){P=n===1?[one.slice(),[.3,.4],[.8,.3],[.7,.8]]:n===2?[two[0].slice(),two[1].slice(),[.8,.3],[.2,.8]]:n===3?[[.24,.44],[.72,.34],[.52,.90],[.2,.8]]:[[.24,.38],[.70,.32],[.34,.92],[.82,.86]]}
function size(){var r=h.getBoundingClientRect(),q=pen.getBoundingClientRect();W=r.width;H=r.height;ax=q.left-r.left;ay=q.top-r.top;pen.w=q.width;pen.h=q.height;wide=W>=940;bw=wide?132:96;sc=Math.min(devicePixelRatio||1,wide?1:1.500);cv.width=Math.round(W*sc);cv.height=Math.round(H*sc);im=x.createImageData(cv.width,cv.height);H0=new Float32Array(cv.width*cv.height);N0=new Float32Array(cv.width*cv.height);var s=11;for(var i=0;i<N0.length;i++){s=(s*16807)%2147483647;N0[i]=(s/2147483647-.5)}}
function place(){K.forEach(function(k,i){if(k.hidden)return;var px=P[i][0]*pen.w,py=P[i][1]*pen.h;px=Math.max(bw*.5,Math.min(pen.w-bw*.5,px));py=Math.max(bw*1.060,Math.min(pen.h-10,py));k.style.transform='translate('+(px-bw/2)+'px,'+(py-bw*1.080)+'px)';k.px=px;k.py=py})}
function draw(){raf=0;var w=cv.width,hh=cv.height,D=im.data,O=[],i,X,Y,s=(wide?25:19)*sc,R=bw*.44*sc,G=(wide?5:4)*s,TP=2*Math.PI;K.forEach(function(k){if(!k.hidden)O.push([(k.px+ax)*sc,(k.py+ay-bw*.1)*sc])});var n=O.length,x0=wide?Math.max(0,((ax-70)*sc)|0):0,x1=wide?(ax+40)*sc:0,y0=wide?0:Math.max(0,((ay-26)*sc)|0),y1=wide?0:(ay+16)*sc;
for(Y=y0;Y<hh;Y++)for(X=x0;X<w;X++){var m=1e9,j;for(j=0;j<n;j++){var dx=X-O[j][0],dy=(Y-O[j][1])/T,q=dx*dx+dy*dy;if(q<m)m=q}var a=1,ph,dd=Math.sqrt(m)-R;if(dd<G){ph=dd/s;if(dd<0)a=Math.max(0,1+dd/s*2)}else ph=(Y/T+Math.sin(X/w*3.300)*s*1.300)/s;var ed=Math.abs(dd-G)/(s*.42);if(ed<1)a*=ed*ed;if(wide){if(X<x1)a*=(X-x0)/(x1-x0)}else if(Y<y1)a*=(Y-y0)/(y1-y0);var c=Math.cos(ph*TP);H0[Y*w+X]=a*(c>0?c*.8:c*1.100)*s*.13}
for(Y=0;Y<hh;Y++)for(X=0;X<w;X++){i=Y*w+X;var l=0;if(Y>y0&&X>=x0)l=(H0[X>x0?i-1:i]-H0[X<w-1?i+1:i])*.55+(H0[i-w]-H0[Y<hh-1?i+w:i])*.46;var g=N0[i]*15,v=l*-46,o=i*4;if(v>0){D[o]=239+v*.35+g;D[o+1]=226+v*.55+g;D[o+2]=205+v*.8+g}else{D[o]=239+v*.95+g;D[o+1]=226+v*1.060+g;D[o+2]=205+v*1.180+g}D[o+3]=255}x.putImageData(im,0,0)}
function go(){place();if(!raf)raf=requestAnimationFrame(draw)}
h.querySelectorAll('input[name=bells]').forEach(function(r,i){r.addEventListener('change',function(){var n=B[i][1];K.forEach(function(k,j){k.hidden=j>=n});lay(n);h.querySelector('[data-bp]').textContent=B[i][3];h.querySelector('[data-bl]').textContent=B[i][2];go()})});
K.forEach(function(k,i){var s;k.addEventListener('pointerdown',function(e){s=[e.clientX,e.clientY,k.px,k.py];k.setPointerCapture(e.pointerId)});k.addEventListener('pointermove',function(e){if(!s)return;P[i]=[(s[2]+e.clientX-s[0])/pen.w,(s[3]+e.clientY-s[1])/pen.h];go()});['pointerup','pointercancel'].forEach(function(t){k.addEventListener(t,function(){s=0;P[i]=[k.px/pen.w,k.py/pen.h]})});k.addEventListener('keydown',function(e){var d={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key];if(!d)return;e.preventDefault();P[i]=[k.px/pen.w+d[0],k.py/pen.h+d[1]];go()})});
lay(B[0][1]);var lw=0,lh=0;function fit(){var r=h.getBoundingClientRect();if(Math.abs(r.width-lw)<1&&Math.abs(r.height-lh)<1)return;lw=r.width;lh=r.height;size();place();draw()}fit();addEventListener('resize',fit);addEventListener('load',fit);document.fonts&&document.fonts.ready.then(fit)})();
document.querySelectorAll('[data-fare]').forEach(function(w){var d=JSON.parse(w.dataset.fare),a=0,b=0,c=0,p=w.querySelector('[data-fp]'),e=w.querySelector('[data-fe]'),u=w.querySelector('[data-fu]'),wh=w.querySelector('[data-who]>fieldset>div');
function out(){var x=d.s[a].who[b],v=x.p[c],k=c;if(!v){k=0;v=x.p[0]}p.textContent='$'+v.toLocaleString('en-US');var t=k?d.n[k]+' sessions, '+x.each+'. That is $'+(Math.round(v/d.n[k]*100)/100).toFixed(v%d.n[k]?2:0)+' each time.':'One session, '+x.each+'.';if(k!==c)t+=' Sold one at a time.';e.textContent=t;var l=x.u&&x.u[k];u.href=l||d.c.href;u.textContent=l?'Buy it online':d.c.label}
function who(){wh.innerHTML=d.s[a].who.map(function(x,i){return'<label><input type="radio" name="fh" value="'+i+'"'+(i===b?' checked':'')+'><span></span></label>'}).join('');wh.querySelectorAll('span').forEach(function(s,i){s.textContent=d.s[a].who[i].l})}
w.addEventListener('change',function(ev){var i=[].indexOf.call(w.querySelectorAll('input[name='+ev.target.name+']'),ev.target);if(ev.target.name==='fw'){a=i;b=0;who()}else if(ev.target.name==='fh')b=i;else c=i;out()});out()});