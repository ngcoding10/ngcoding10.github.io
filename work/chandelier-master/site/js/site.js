window.HOURS = [[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]]];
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
(function(){var B=document.querySelector('[data-drops]');if(!B)return;var c=B.querySelector('canvas'),x=c.getContext('2d'),H=document.querySelector('.hero'),num=H.querySelector('.dc__n'),say=H.querySelector('.dc__s'),all=H.querySelector('.dc__b'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var W=680,HH=700,M=["#fff0c0","#c9973a","#5b3c0e"],dpr=Math.min(2,window.devicePixelRatio||1),S=1,C=[],n=0,L=.16,want=.16,tw=0,hot=0;
function R(i){var v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)}
function add(X,Y,k,s,z){C.push({x:X,y:Y,k:k,s:s,z:z||0,c:0,p:R(C.length)*6.28,r:(R(C.length+99)-.5)*.16})}
var A=[],i,j,a,cx=340,N=10;
for(i=0;i<N;i++){a=(i+.5)/N*Math.PI*2;A.push({x:cx+262*Math.cos(a),y:392+50*Math.sin(a),s:Math.sin(a),a:a})}
var back=[],front=[];
function swag(x0,y0,x1,y1,sag,m,z,s){for(var q=1;q<m;q++){var t=q/m;add(x0+(x1-x0)*t,y0+(y1-y0)*t+sag*4*t*(1-t),'b',s,z)}}
A.slice().sort(function(p,q){return p.s-q.s}).forEach(function(p){var z=p.s<0?0:2,f=.82+.18*(p.s+1)/2;swag(cx+70*Math.cos(p.a),138+15*Math.sin(p.a),p.x,p.y-2,62,17,z,6.6*f);var o=A[(A.indexOf(p)+1)%N];swag(p.x,p.y+6,o.x,o.y+6,44,10,z,6*f);for(j=0;j<5;j++){var b=(j-2)/2;add(p.x+b*21*f,p.y+9+(1-b*b)*5,'d',(21+(1-Math.abs(b))*10)*f,z)}});
[[132,470,22,30],[92,510,16,30],[50,544,9,28]].forEach(function(g){for(i=0;i<g[2];i++){a=(i+.5)/g[2]*Math.PI*2;add(cx+g[0]*Math.cos(a),g[1]+g[0]*.2*Math.sin(a),'d',g[3]+(Math.sin(a)>0?4:0),Math.sin(a)<0?0:3)}});
for(i=0;i<14;i++){a=(i+.5)/14*Math.PI*2;add(cx+70*Math.cos(a),142+15*Math.sin(a),'d',24,Math.sin(a)<0?0:3)}add(cx,606,'o',25,3);
var T=C.length;
function poly(g,p,f){g.beginPath();g.moveTo(p[0],p[1]);for(var q=2;q<p.length;q+=2)g.lineTo(p[q],p[q+1]);g.closePath();g.fillStyle=f;g.fill()}
// facets of a pendant, a bead and a ball, once dull and once clean
var CL=['#ffffff','#cfe9f2','#8fb6c6','#eaf7fb','#5d8798','#ffe6ae','#b9dbe8','#f7fdff','#ffd0c2','#a8c8ff'],DL=['#8f8a7c','#7b7669','#5f5b50','#868172','#4c493f','#7c725b','#6f6b5f','#979181','#726657','#67655c'];
function gem(g,o,P){var s=o.s,q=g.globalAlpha;if(o.k==='d'){var w=s*.36;g.fillStyle=P[3];g.beginPath();g.arc(0,-1,s*.13,0,7);g.fill();var t=s*.16,m=s*.72,e=s*1.18;poly(g,[0,t,-w*.62,t+s*.16,-w,m,0,m*.86],P[1]);poly(g,[0,t,w*.62,t+s*.16,w,m,0,m*.86],P[0]);poly(g,[-w,m,0,m*.86,0,e],P[2]);poly(g,[w,m,0,m*.86,0,e],P[5]);poly(g,[-w*.45,m*.9,0,m*.52,w*.45,m*.9,0,e*.92],P[7]);poly(g,[0,m*.52,w*.45,m*.9,0,m*.95],P[o.p>3?8:9])}
else if(o.k==='b'){var r=s,i,a,b;for(i=0;i<8;i++){a=i*.785+.39;b=a+.785;poly(g,[0,0,r*Math.cos(a),r*Math.sin(a),r*Math.cos(b),r*Math.sin(b)],P[[2,4,1,0,7,3,5,6][i]])}g.fillStyle=P[7];g.beginPath();g.arc(-r*.15,-r*.2,r*.42,0,7);g.fill()}
else{var R2=s,k,u,v;for(k=0;k<3;k++)for(i=0;i<12;i++){a=i*.5236;b=a+.5236;u=R2*(1-k*.31);v=R2*(.69-k*.31);if(v<0)v=0;poly(g,[u*Math.cos(a),u*Math.sin(a),u*Math.cos(b),u*Math.sin(b),v*Math.cos(b),v*Math.sin(b),v*Math.cos(a),v*Math.sin(a)],P[(i*3+k*5)%10])}}g.globalAlpha=q}
function met(x0,x1){var g=x.createLinearGradient(x0,0,x1,0),l=.52+.48*L;function m2(h,f){var r=parseInt(h.slice(1,3),16)*f|0,G=parseInt(h.slice(3,5),16)*f|0,b=parseInt(h.slice(5,7),16)*f|0;return 'rgb('+r+','+G+','+b+')'}g.addColorStop(0,m2(M[2],l));g.addColorStop(.28,m2(M[0],l));g.addColorStop(.55,m2(M[1],l));g.addColorStop(1,m2(M[2],l));return g}
function arm(p){x.lineCap='round';x.lineWidth=9;x.strokeStyle=met(p.x-40,p.x+40);x.beginPath();x.moveTo(cx+12*Math.cos(p.a),418);x.bezierCurveTo(cx+90*Math.cos(p.a),500+20*p.s,p.x-20*Math.cos(p.a),486+30*p.s,p.x,p.y+4);x.stroke();x.lineWidth=2;x.strokeStyle='rgba(255,244,210,'+(.15+.5*L)+')';x.stroke()}
function lamp(p){var f=.82+.18*(p.s+1)/2,y=p.y;x.fillStyle=met(p.x-24*f,p.x+24*f);x.beginPath();x.ellipse(p.x,y+3,25*f,7*f,0,0,7);x.fill();x.fillRect(p.x-7*f,y-9*f,14*f,12*f);x.fillStyle=L>.3?'#fff8e6':'#b9b19c';x.fillRect(p.x-5*f,y-44*f,10*f,37*f);var g=x.createRadialGradient(p.x,y-58*f,1,p.x,y-58*f,62*f);g.addColorStop(0,'rgba(255,236,176,'+(.95*L)+')');g.addColorStop(.2,'rgba(255,205,104,'+(.5*L)+')');g.addColorStop(1,'rgba(255,190,80,0)');x.fillStyle=g;x.fillRect(p.x-66*f,y-124*f,132*f,132*f);x.fillStyle=L>.6?'#fffdf2':L>.3?'#ffe9a8':'#c9a45c';x.beginPath();x.moveTo(p.x,y-74*f);x.quadraticCurveTo(p.x+12*f,y-54*f,p.x+4*f,y-44*f);x.lineTo(p.x-4*f,y-44*f);x.quadraticCurveTo(p.x-12*f,y-54*f,p.x,y-74*f);x.fill()}
function gems(z){for(var q=0;q<T;q++){var o=C[q];if(o.z!==z)continue;x.save();x.translate(o.x,o.y);x.rotate(o.r);x.globalAlpha=o.c?1:.92;gem(x,o,o.c?CL:DL);x.restore();if(o.c){var t=Math.sin(tw*1.7+o.p*7);if(t>.93){var k=(t-.93)/.07*(o.k==='b'?11:18),yy=o.y+(o.k==='d'?o.s*.55:0);x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=1.3;x.beginPath();x.moveTo(o.x-k,yy);x.lineTo(o.x+k,yy);x.moveTo(o.x,yy-k);x.lineTo(o.x,yy+k);x.stroke()}}}}
function draw(){x.setTransform(S,0,0,S,0,0);x.clearRect(0,0,W,HH);var q;
var g=x.createRadialGradient(cx,330,10,cx,330,340);g.addColorStop(0,'rgba(255,214,130,'+(.34*L)+')');g.addColorStop(1,'rgba(255,200,110,0)');x.fillStyle=g;x.fillRect(0,0,W,HH);
for(q=0;q<54;q++){var an=R(q+7)*6.28,rr=230+R(q+31)*150;x.save();x.translate(cx+rr*Math.cos(an),330+rr*.94*Math.sin(an));x.rotate(an);x.fillStyle='rgba(255,'+(226+R(q)*20|0)+',180,'+(.20*L*R(q+3)*(n/T))+')';x.beginPath();x.ellipse(0,0,13,4,0,0,7);x.fill();x.restore()}
x.strokeStyle=met(cx-8,cx+8);x.lineWidth=3;for(q=-6;q<92;q+=13){x.beginPath();x.ellipse(cx,q,q/13%2?2.2:5,8,0,0,7);x.stroke()}
var o=A.filter(function(p){return p.s<0}),f=A.filter(function(p){return p.s>=0}).sort(function(a,b){return a.s-b.s});gems(0);o.forEach(function(p){arm(p);lamp(p)});
x.fillStyle=met(cx-74,cx+74);x.beginPath();x.moveTo(cx-16,92);x.quadraticCurveTo(cx-30,122,cx-74,130);x.lineTo(cx-74,140);x.ellipse(cx,140,74,16,0,Math.PI,0,true);x.lineTo(cx+74,130);x.quadraticCurveTo(cx+30,122,cx+16,92);x.closePath();x.fill();
var v=[[146,10],[166,24],[186,9],[196,12],[236,42],[284,13],[294,22],[304,13],[340,32],[372,12],[380,20],[418,44],[458,14],[470,20],[486,9],[590,7]];x.fillStyle=met(cx-44,cx+44);x.beginPath();x.moveTo(cx-v[0][1],v[0][0]);var mm;for(q=1;q<v.length;q++){mm=(v[q-1][0]+v[q][0])/2;x.bezierCurveTo(cx-v[q-1][1],mm,cx-v[q][1],mm,cx-v[q][1],v[q][0])}x.lineTo(cx+v[q-1][1],v[q-1][0]);for(q=v.length-1;q>0;q--){mm=(v[q-1][0]+v[q][0])/2;x.bezierCurveTo(cx+v[q][1],mm,cx+v[q-1][1],mm,cx+v[q-1][1],v[q-1][0])}x.closePath();x.fill();x.save();x.clip();[[232,38],[340,30],[418,42]].forEach(function(k){x.fillStyle='rgba(255,250,230,'+(.12+.3*L)+')';x.beginPath();x.ellipse(cx-k[1]*.42,k[0],k[1]*.13,24,0,0,7);x.fill();x.strokeStyle='rgba(40,22,0,.22)';x.lineWidth=1.5;for(var z=-3;z<4;z++){x.beginPath();x.moveTo(cx+z*k[1]*.1,k[0]-34);x.quadraticCurveTo(cx+z*k[1]*.36,k[0],cx+z*k[1]*.1,k[0]+34);x.stroke()}});x.restore();
x.fillStyle='rgba(20,12,0,.28)';[[190,10],[290,16],[376,14],[462,14]].forEach(function(k){x.fillRect(cx-k[1]-3,k[0]-2,2*k[1]+6,3)});
[[134,468],[94,508],[52,542]].forEach(function(k){x.strokeStyle=met(cx-k[0],cx+k[0]);x.lineWidth=5;x.beginPath();x.ellipse(cx,k[1],k[0],k[0]*.2,0,0,7);x.stroke()});
f.forEach(arm);gems(2);f.forEach(lamp);gems(3)}
function size(){var w=c.clientWidth||340;S=w/W*dpr;c.width=Math.round(W*S);c.height=Math.round(HH*S);draw()}
function tell(){num.textContent=n+' of '+T;want=.16+.84*Math.pow(n/T,.8);say.textContent=n===T?H.dataset.done:hot?(n<T*.5?'Keep going.':'Nearly there.'):H.dataset.ask;all.textContent=n===T?'Let it get dusty':'Clean the rest';if(still){L=want;H.style.setProperty('--l',L);draw()}}
function wipe(X,Y,r){var h=0;C.forEach(function(o){if(!o.c){var y=o.y+(o.k==='d'?o.s*.5:0),a=o.x-X,b=y-Y;if(a*a+b*b<r*r){o.c=1;n++;h=1}}});if(h){hot=1;tell();draw()}}
function at(e){var b=c.getBoundingClientRect();wipe((e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*HH,b.width<460?48:34)}
c.addEventListener('pointerdown',at);c.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.pressure>0||e.buttons)at(e)});
var run=0;all.addEventListener('click',function(){hot=1;if(n===T){C.forEach(function(o){o.c=0});n=0;hot=0;tell();draw();return}if(still){C.forEach(function(o){o.c=1});n=T;tell();draw();return}clearInterval(run);var o=C.filter(function(q){return !q.c}).sort(function(a,b){return a.y-b.y||a.x-b.x});run=setInterval(function(){for(var q=0;q<5;q++){var g=o.shift();if(!g){clearInterval(run);break}if(!g.c){g.c=1;n++}}tell();draw()},34)});
var vis=1;if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);
if(!still)setInterval(function(){if(!vis||document.hidden)return;tw+=.075;L+=(want-L)*.18;H.style.setProperty('--l',L.toFixed(3));if(n||Math.abs(want-L)>.01)draw()},75);
C.forEach(function(o){if(o.x<cx-96&&o.y>150&&o.y<360&&!o.c){o.c=1;n++}});tell();L=want;H.style.setProperty('--l',L);size();addEventListener('resize',size)})();
(function(){document.querySelectorAll('[data-hoist]').forEach(function(h){var r=h.querySelector('input'),m=h.querySelector('.mc'),p=h.querySelector('p'),s=h.querySelector('.hs'),w=h.querySelectorAll('.spin');function go(){var v=+r.value/100,y=118+v*318;m.setAttribute('transform','translate(0 '+y+')');s.setAttribute('opacity',(.08+v*.34).toFixed(2));w.forEach(function(q){q.setAttribute('transform','rotate('+v*900+' 120 19)')});p.textContent=v>.8?p.dataset.b:p.dataset.a}r.addEventListener('input',go);go()})})();