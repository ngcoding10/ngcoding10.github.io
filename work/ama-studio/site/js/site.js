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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
window.OH={cloth:function(c,S,b,fn){var x0=Math.floor(b[0]*S),y0=Math.floor(b[1]*S),w=Math.max(1,Math.ceil(b[2]*S)-x0),h=Math.max(1,Math.ceil(b[3]*S)-y0),k=document.createElement('canvas');k.width=w;k.height=h;var g=k.getContext('2d'),im=g.createImageData(w,h),d=im.data,i=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++,i+=4){var p=fn((x+x0+.5)/S,(y+y0+.5)/S);if(p&&p[3]>0){d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=p[3]*255}}g.putImageData(im,0,0);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k,x0,y0);c.restore()},
fit:function(cv,W,H,draw){var last=0,c=cv.getContext('2d');function go(force){var w=cv.clientWidth||W,S=Math.max(.7,Math.min(1.7,w*Math.min(2,window.devicePixelRatio||1)/W));S=Math.round(S*20)/20;if(!force&&S===last)return;if(S!==last){last=S;cv.width=Math.round(W*S);cv.height=Math.round(H*S)}c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);draw(c,S)}go(true);window.addEventListener('resize',function(){go(false)});return function(){go(true)}},
picks:function(root,fn){var B=[].slice.call(root.querySelectorAll('[data-p]'));function hit(b){B.forEach(function(x){if(x.dataset.p===b.dataset.p)x.setAttribute('aria-pressed',x===b)});var s=root.querySelector('[data-say="'+b.dataset.p+'"]');if(s)s.textContent=b.getAttribute('aria-label')||b.textContent}B.forEach(function(b){b.addEventListener('click',function(){hit(b);fn(b.dataset.p,b.dataset.v,b)})});return function(n,v){B.forEach(function(b){if(b.dataset.p===n&&b.dataset.v===String(v))hit(b)})}},
soft:function(c,S,blur,col,fn){c.save();c.shadowColor=col;c.shadowBlur=blur*S*2;c.shadowOffsetX=6000;c.fillStyle=c.strokeStyle='#000';c.translate(-6000/S,0);fn();c.restore()},
sat:function(a){return a<0?0:a>1?1:a},g:function(a){return Math.exp(-a*a)},rgb:function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}};

(function(){var h=document.querySelector('.hero--rd');if(!h)return;var cv=h.querySelector('canvas'),g=OH.g,sat=OH.sat,B=OH.rgb('#e9c7bd'),WAS={"neck":"high","sleeve":"long","skirt":"full","hem":"floor"},V={"neck":"v","sleeve":"none","skirt":"full","hem":"knee"},CX=400;
function num(o){return{nh:o.neck==='high'?1:0,nv:o.neck==='v'?1:0,ns:o.neck==='square'?1:0,sl:{long:1,short:.3,none:0}[o.sleeve],pf:o.sleeve==='long'?1:.12,hw:o.skirt==='full'?(o.hem==='knee'?212:268):(o.hem==='knee'?92:122),hy:o.hem==='floor'?884:640,fl:o.skirt==='full'?1:0}}
var T=num(V);
function tone(t,sp){var r=B,a;t=sat(t);if(t<.45){a=t/.45;return[r[0]*(.36+.5*a),r[1]*(.27+.5*a),r[2]*(.29+.5*a)]}a=(t-.45)/.55;var q=[r[0]*(.86+.16*a),r[1]*(.77+.24*a),r[2]*(.79+.24*a)];var w=sat((t-.74)/.26);w=w*w*(sp==null?.72:sp);return[q[0]+(255-q[0])*w,q[1]+(250-q[1])*w,q[2]+(246-q[2])*w]}
function half(y,t){var sh=t.sl>.05?1:0,k=sat(t.sl*8);var e=sat((y-196)/48);e=e*e*(3-2*e);if(y<244)return k*(118-6*sat((y-150)/90))+(1-k)*((102-6*g((y-198)/34))*(1-e)+112*e);var z=(y-244)/134;return 112-50*Math.pow(sat(z),1.25)+4*Math.sin(sat(z)*3.14)}
function neck(dx,t){var sl=142+Math.max(0,dx-40)*.27;var hi=dx<40?112+dx*.12+6*g((dx-40)/9):sl;var v=dx<62?sl+(62-dx)*1.98+4:sl;var s=dx<64?232-(dx>56?(dx-56)*11:0):sl;return hi*t.nh+v*t.nv+s*t.ns}
function waistY(u){return 378+10*(1-u*u)}
function bodice(c,S,t){OH.cloth(c,S,[CX-140,96,CX+140,398],function(x,y){var dx=x-CX,ad=Math.abs(dx),H=half(y,t),u=dx/H,top=neck(ad,t),bt=waistY(u)+3;var a=sat((H-ad)*S+.5)*sat((y-top)*S+.5)*sat((bt-y)*S+.5);if(a<=0)return null;
var n=.6-.2*u-.3*u*u*Math.abs(u);n+=.24*g((ad-46)/30)*g((y-238)/42)-.17*g((ad-44)/40)*g((y-292)/20)-.1*g(dx/12)*g((y-248)/44);n-=.2*g((ad-(44+(y-236)*-.06))/1.6)*(y>200?1:0);n+=.1*g((ad-(47+(y-236)*-.06))/2)*(y>200?1:0);
n+=.05*Math.sin(y*.16+ad*.05)*g((y-352)/26);n-=.3*g((y-top)/3.2)*(1-sat((ad-60)/20)*t.nh)-.12*g((y-top-8)/4);if(t.nh>.3)n-=.3*t.nh*g((y-(142+4*Math.cos(dx/22)))/2.4)*(ad<44?1:0);if(t.sl<.05)n-=.25*g((H-ad)/3);var r=tone(n);r.push(a);return r})}
function back(c,S,t){OH.cloth(c,S,[CX-70,120,CX+70,300],function(x,y){var dx=x-CX,ad=Math.abs(dx),bt=neck(ad,t)+4,tp=146+26*(1-(ad/66)*(ad/66));if(ad>66)return null;var a=sat((y-tp)*S+.5)*sat((bt-y)*S+.5);if(a<=0)return null;var r=tone(.2+.1*sat((y-tp)/80)-.1*g((y-tp)/3));r.push(a);return r})}
function skirt(c,S,t){var y0=378,H=t.hy-y0,f=t.fl;function W(y){var v=(y-y0)/H,p=f>.5?.72:.55;var full=63+(t.hw-63)*Math.pow(sat(v),.78),slim=63+(34*Math.sin(sat((y-y0)/170)*1.57))+(t.hw-97)*sat(v);return slim+(full-slim)*f}
function ph(u){return u*(3.4+4.4*f)*3.14+.8*Math.sin(u*4.1+.6)+.45*Math.sin(u*9.3+1)}
OH.cloth(c,S,[CX-290,y0-2,CX+290,t.hy+22],function(x,y){var v=(y-y0)/H,w=W(Math.min(y,t.hy)),u=(x-CX)/w;if(u<-1.04||u>1.04)return null;var q=ph(sat((u+1)/2)*2-1),wob=(3+9*f)*sat(v*1.3);w+=wob*Math.sin(v*5+(u>0?1:3))*.5;u=(x-CX)/w;var bt=t.hy-(16+8*f)*u*u+(2+8*f)*(1-u*u*u*u)*Math.sin(q+1.57);
var a=sat((w-Math.abs(x-CX))*S+.5)*sat((bt-y)*S+.5)*sat((y-waistY(u)+2)*S+.5);if(a<=0)return null;u=Math.max(-1,Math.min(1,u));var am=(.16+.32*f)*Math.pow(sat(v*1.5+.1),.6);var s=Math.sin(q+v*(.9-1.2*u)*f);var n=.54+am*s+am*.42*Math.sin(q*2.3+v*3+1)*sat(v*1.6)-.2*u-.22*u*u*Math.abs(u);
n+=.1*(1-f)*g((v-.24)/.1)*g(u/.5);n-=.26*g((y-waistY(u)-6)/9);n+=.1*Math.sin(u*46)*g((y-waistY(u)-20)/26)*f;n-=.32*g((bt-y)/2.2);n-=.14*g((bt-y-13)/1.2);var r=tone(n,.6+.3*f);r.push(a);return r});return W}
function arm(sd,t){var a=(sd>0?1:-1)*(.2+.05*t.pf);return{x:CX+sd*103,y:166,a:-a}}
function sleeve(c,S,t,sd){if(t.sl<.03)return;var L=348*t.sl+16,m=arm(sd,t),ca=Math.cos(m.a),sa=Math.sin(m.a),p=t.pf;OH.cloth(c,S,[CX+(sd>0?70:-250),120,CX+(sd>0?250:-70),560],function(X,Y){var ox=X-m.x,oy=Y-m.y,x=ox*ca-oy*-sa*1,y=-ox*sa+oy*ca;x=ox*ca+oy*sa;if(y<-26||y>L+8)return null;var z=y/348;var w=30-7*sat((z-.35)/.65)+p*30*g((z-.13)/.17)+(p<.5?4*(1-p):0),top=-Math.sqrt(Math.max(0,1-(x/w)*(x/w)))*(14+16*p)-0;var off=sd*(6+p*7*g((z-.13)/.2));x-=off;var u=x/w;if(Math.abs(u)>1.05)return null;var bt=L-6*(1-u*u)*-1-4;
var a=sat((w-Math.abs(x))*S+.5)*sat((bt-y)*S+.5)*sat((y-top)*S+.5);if(a<=0)return null;var n=.56-.24*u-.3*u*u*Math.abs(u);n+=p*.26*Math.sin(u*9+z*4*sd)*g((z-.12)/.17);n+=.1*Math.sin(z*38+u*2.4*sd)*g((z-.52)/.12);n-=.24*g((z-.335)/.018)*p;n-=.3*g((bt-y)/2.6);if(t.sl>.8)n-=.2*g((y-(L-34))/1.5);n-=.2*g((y-top)/7)*(1-p);var r=tone(n);r.push(a);return r})}
function edge(t){var p=[],i,y,n=60;p.push([]);var P=p[0];function W(y){var H=t.hy-378,v=(y-378)/H;var full=63+(t.hw-63)*Math.pow(sat(v),.78),slim=63+(34*Math.sin(sat((y-378)/170)*1.57))+(t.hw-97)*sat(v);return slim+(full-slim)*t.fl}
for(i=-1;i<=1;i+=2){var q=[];for(var dx=0;dx<=118;dx+=4)q.push([CX+i*dx,neck(dx,t)]);if(t.sl>.03){var m=arm(i,t),L=348*t.sl+12,k=t.pf,ou=[],inn=[];for(y=-10;y<=L;y+=8){var z=y/348,w=30-7*sat((z-.35)/.65)+k*30*g((z-.13)/.17)+(k<.5?4*(1-k):0),o=i*(6+k*7*g((z-.13)/.2)),X=function(x){return[m.x+x*Math.cos(m.a)-y*Math.sin(m.a),m.y+x*Math.sin(m.a)+y*Math.cos(m.a)]};if(y>4)ou.push(X(o+i*w));inn.unshift(X(o-i*w))}q=q.concat(ou,inn.filter(function(e){return e[1]>250}))}else for(y=180;y<240;y+=8)q.push([CX+i*half(y,t),y]);for(y=250;y<378;y+=8)q.push([CX+i*half(y,t),y]);for(y=380;y<=t.hy-20;y+=10)q.push([CX+i*W(y),y]);for(var u=1;u>=0;u-=.05)q.push([CX+i*u*W(t.hy),t.hy-(16+8*t.fl)*u*u]);p.push(q)}return p.slice(1)}
var GH=edge(num(WAS));
function draw(c,S){var t=T,l;c.save();c.globalAlpha=.5;l=c.createRadialGradient(0,0,10,0,0,300);l.addColorStop(0,'rgba(2,22,22,.75)');l.addColorStop(1,'rgba(2,22,22,0)');c.translate(CX,926);c.scale(t.hw/250,.07);c.fillStyle=l;c.fillRect(-320,-320,640,640);c.restore();
OH.soft(c,S,12,'rgba(2,26,26,.3)',function(){c.translate(26,18);edge(t).forEach(function(q){c.beginPath();c.moveTo(CX,q[0][1]);q.forEach(function(p){c.lineTo(p[0],p[1])});c.lineTo(CX,t.hy);c.fill()})});
c.strokeStyle='rgba(255,246,240,.86)';c.lineWidth=2.6;c.setLineDash([11,9]);c.lineJoin='round';GH.forEach(function(q){c.beginPath();q.forEach(function(p,i){c[i?'lineTo':'moveTo'](p[0],p[1])});c.stroke()});c.setLineDash([]);
c.lineCap='round';l=c.createLinearGradient(0,30,0,110);l.addColorStop(0,'#f6e6bf');l.addColorStop(.5,'#c79a4a');l.addColorStop(1,'#8a6225');c.strokeStyle='#d9c08a';c.lineWidth=5;c.beginPath();c.moveTo(CX,122);c.lineTo(CX,74);c.bezierCurveTo(CX+2,58,CX+28,60,CX+27,36);c.bezierCurveTo(CX+26,10,CX-20,8,CX-22,30);c.stroke();
c.fillStyle='#f3dfd3';c.beginPath();c.moveTo(CX,118);c.bezierCurveTo(CX+34,120,CX+92,146,CX+106,164);c.bezierCurveTo(CX+110,178,CX+96,182,CX+88,176);c.quadraticCurveTo(CX+40,150,CX,150);c.quadraticCurveTo(CX-40,150,CX-88,176);c.bezierCurveTo(CX-96,182,CX-110,178,CX-106,164);c.bezierCurveTo(CX-92,146,CX-34,120,CX,118);c.fill();c.fillStyle='rgba(90,40,30,.25)';c.fillRect(CX-60,143,120,9);
back(c,S,t);skirt(c,S,t);sleeve(c,S,t,-1);sleeve(c,S,t,1);bodice(c,S,t);
c.fillStyle='#d9b06a';if(t.nh>.5)for(var i=0;i<7;i++){c.beginPath();c.arc(CX,160+i*27,3.6,0,7);c.fill()}}
var redo=OH.fit(cv,800,960,draw),L=h.querySelector('[data-rd-l]'),A=h.querySelector('[data-rd-send]'),base=A.getAttribute('href');
function list(){var o=[];if(V.neck!==WAS.neck)o.push({high:'raise the neckline',v:'open the neck to a V',square:'cut a square neckline'}[V.neck]);if(V.sleeve!==WAS.sleeve)o.push({long:'add long sleeves',short:'shorten the sleeves',none:'take off the sleeves'}[V.sleeve]);if(V.skirt!==WAS.skirt)o.push({full:'widen the skirt',slim:'slim the skirt'}[V.skirt]);if(V.hem!==WAS.hem)o.push({floor:'let it down to the floor',knee:'shorten it to the knee'}[V.hem]);return o}
function say(){var o=list(),s=o.length>1?o.slice(0,-1).join(', ')+' and '+o[o.length-1]:o[0]||'';L.textContent=s?s.charAt(0).toUpperCase()+s.slice(1)+'.':'This is how it came in. Change something.';A.href=base+'?subject=A%20dress%20to%20redesign&body='+encodeURIComponent('Hi Florida, I have a dress I would like to change'+(s?': '+s:'')+'. Could I bring it in? A photo is attached.')}
var raf=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;function go(){say();var G=num(V);if(still){T=G;redo();return}cancelAnimationFrame(raf);(function step(){var m=0;for(var k in G){var x=G[k]-T[k],e=Math.abs(G[k])>5?.6:.012;if(Math.abs(x)<e)T[k]=G[k];else{T[k]+=x*.26;m=1}}redo();if(m)raf=requestAnimationFrame(step)})()}
var mark=OH.picks(h,function(k,v){V[k]=v;go()});h.querySelector('[data-rd-was]').addEventListener('click',function(){for(var k in WAS){V[k]=WAS[k];mark(k,WAS[k])}go()});say()})();