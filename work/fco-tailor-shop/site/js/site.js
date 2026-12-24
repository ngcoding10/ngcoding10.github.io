window.HOURS = [[["10:00","14:00"]],[["9:00","19:30"]],[["9:00","19:30"]],[["9:00","19:30"]],[["9:00","19:30"]],[["9:00","19:30"]],[["9:00","18:00"]]];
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

(function(){var h=document.querySelector('.hero--bk');if(!h)return;var cv=h.querySelector('canvas'),C=[["Navy pinstripe","#2a3654","stripe","#dfe4ee"],["Charcoal","#4a4d52","plain","#ffffff"],["Tan","#b89468","plain","#ffffff"],["Green check","#4b5a48","check","#e6dcb4"]],V={"len":0.75,"w":7.25,"cuff":0,"cloth":0},T={len:V.len,w:V.w,cuff:+V.cuff},g=OH.g,sat=OH.sat,IN=36,FL=742;
var CL=C.map(function(c){return{c:OH.rgb(c[1]),k:c[2]||'plain',l:OH.rgb(c[3]||'#ffffff')}});
var P={sole:'M225 742L224 699L671 703L668 716Q650 733 604 733L372 729Q338 730 324 717L326 742Z',up:'M231 706C222 664 230 622 243 588C262 578 296 577 322 584L398 578C410 598 440 622 482 638C532 652 604 654 642 678C664 692 672 700 669 709Z',cap:'M578 652C566 668 562 690 567 709L669 709C672 700 664 692 642 678C622 666 600 657 578 652Z',ctr:'M231 706C224 668 229 632 240 600C276 626 300 664 304 708Z',q:'M243 588C262 578 296 577 322 584L398 578C410 598 438 621 474 635C452 650 424 676 420 709L304 708C300 664 276 626 240 600Z'};
function shoe(c,dark){var G=function(a,b,s){var l=c.createLinearGradient(a[0],a[1],b[0],b[1]);s.forEach(function(x){l.addColorStop(x[0],x[1])});return l};var p=function(k){return new Path2D(P[k])};
c.save();c.fillStyle=G([0,700],[0,742],[[0,'#4a2c18'],[.3,'#22140c'],[1,'#120a06']]);c.fill(p('sole'));c.strokeStyle='#8d6238';c.lineWidth=1.4;c.setLineDash([5,4]);c.beginPath();c.moveTo(234,706);c.lineTo(640,709);c.stroke();c.setLineDash([]);
for(var i=0;i<3;i++){c.strokeStyle='rgba(160,110,60,.35)';c.beginPath();c.moveTo(225,720+i*8);c.lineTo(323,720+i*8);c.stroke()}
c.fillStyle=G([0,580],[0,710],[[0,'#7a4021'],[.45,'#8e4a24'],[.8,'#5c2e15'],[1,'#3a1b0b']]);c.fill(p('up'));c.fillStyle='rgba(50,22,8,.2)';c.fill(p('q'));c.fillStyle='rgba(40,18,6,.28)';c.fill(p('ctr'));c.save();c.clip(p('up'));
var r=c.createRadialGradient(612,672,4,606,676,74);r.addColorStop(0,'rgba(255,220,180,.85)');r.addColorStop(.25,'rgba(240,170,110,.45)');r.addColorStop(1,'rgba(200,110,60,0)');c.fillStyle=r;c.fillRect(520,630,170,90);
r=c.createLinearGradient(420,618,520,690);r.addColorStop(0,'rgba(255,205,150,0)');r.addColorStop(.35,'rgba(255,205,150,.4)');r.addColorStop(.6,'rgba(255,205,150,0)');c.fillStyle=r;c.fillRect(230,585,420,130);
r=c.createRadialGradient(262,650,4,264,656,46);r.addColorStop(0,'rgba(255,205,150,.38)');r.addColorStop(1,'rgba(255,205,150,0)');c.fillStyle=r;c.fillRect(220,596,100,110);
c.strokeStyle='rgba(30,10,2,.5)';c.lineWidth=2;[[500,650,22],[520,656,18],[540,660,14]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]-9,q[1]+q[2]*.7,q[0]-4,q[1]+q[2]*1.3);c.stroke()});c.restore();
function seam(d2){var q=new Path2D(d2);c.strokeStyle='rgba(28,10,2,.85)';c.lineWidth=2.6;c.stroke(q);c.save();c.translate(-4,0);c.setLineDash([3.5,3]);c.strokeStyle='rgba(226,170,110,.75)';c.lineWidth=1.1;c.stroke(q);c.restore()}
seam('M578 652C566 668 562 690 567 709');seam('M474 635C452 650 424 676 420 709');seam('M240 600C276 626 300 664 304 708');
c.lineCap='round';[[416,597,-20,16],[432,610,-18,17],[449,621,-15,17],[465,630,-12,16]].forEach(function(q){c.fillStyle='#1a0c05';c.beginPath();c.arc(q[0]+q[2],q[1]+q[3],3.4,0,7);c.fill();c.strokeStyle='#1c0e07';c.lineWidth=6.5;c.beginPath();c.moveTo(q[0]+4,q[1]-3);c.lineTo(q[0]+q[2],q[1]+q[3]);c.stroke();c.strokeStyle='#5d4433';c.lineWidth=2;c.beginPath();c.moveTo(q[0]+2,q[1]-3);c.lineTo(q[0]+q[2]+2,q[1]+q[3]-2);c.stroke()});
if(dark){c.fillStyle='rgba(20,14,14,'+dark+')';c.fill(p('up'));c.fill(p('sole'))}c.restore()}
function leg(c,S,dx,dy,shade){var k=CL[V.cloth],w=T.w*IN,len=T.len,e=Math.max(0,len),top=620-(w-270)*-.32,hf=Math.min(top,top+len*IN)+Math.min(e,2)*7,hb=Math.min(716,top+34+len*IN),A=e*21,yk=hf-78-e*8,B0=212-(w-270)*.3,cuff=T.cuff*62;
function base(y){var v=y/640;return[172+(B0-172)*v,(172+346-(1-w/346)*0)+(B0+w-518)*v]}
function F(y){var b=base(y)[1];return b-A*g((y-yk)/32)+A*.75*g((y-yk-54)/36)-(e>1?(e-1)*15*g((y-yk+88)/28):0)+(e>1?(e-1)*9*g((y-yk+46)/26):0)}function Bk(y){var b=base(y)[0];return b+A*.32*g((y-yk-26)/46)-A*.2*g((y-yk-84)/44)}
OH.cloth(c,S,[dx+130,Math.max(0,dy),dx+590,dy+735],function(X,Y){var x=X-dx,y=Y-dy;var f=F(y),b=Bk(y),u=(f-x)/(f-b),bt=hf+(hb-hf)*sat(u)+Math.sin(sat(u)*3.14)*(6+e*3),cu=0,cl=bt-cuff;if(cuff>2&&y>cl){f+=5;b-=5;cu=1;u=(f-x)/(f-b);bt+=2}
var a=sat((f-x)*S+.5)*sat((x-b)*S+.5)*sat((bt-y)*S+.5);if(a<=0)return null;u=sat(u);
var s=.98+.16*g((u-.2)/.17)-.2*g((u-.03)/.05)-.34*u*u+.05*Math.sin(u*9+y*.004)*(1-y/900);
var fy=y-yk-u*(34+e*14),m=Math.exp(-u*1.7);s+=Math.min(1.5,e*1.35)*m*(-.42*g((fy-3)/12)+.3*g((fy-34)/20)-.14*g((fy+26)/22));if(e>1){var f2=y-yk+88-u*30;s+=(e-1)*m*(-.3*g(f2/10)+.2*g((f2-26)/16))}if(e>0){var fb=y-yk-70+(1-u)*46;s+=e*.8*Math.exp(-(1-u)*2.2)*(-.16*g(fb/10)+.12*g((fb-22)/15))}
s-=.3*g((u-.52)/.006)*1;s+=.1*g((u-.53)/.006);
if(cuff>2){var q=y-cl;if(q<0)s-=.0;s-=.5*g((q)/2.2);if(cu)s+=.07-.1*g((q-4)/6)}else s-=.22*g((bt-26-y)/1.2)*.7;s-=.26*g((bt-y)/3.4);
var r=k.c,X2=u*(T.w),l=0,ln=k.l;if(k.k==='stripe'){var z=Math.abs(((X2*2.1+(cu?.0:0))%1)-.5);l=z<.045?.62:0;if(((y*.5)|0)%3===0)l*=.5}else if(k.k==='check'){var z1=((X2*.86)%1)-.5,z2=(((y+u*10)/42)%1)-.5;l=.3*(g(z1/.045)+g(z2/.045))+.13*(g((z1-.17)/.05)+g((z1+.17)/.05)+g((z2-.17)/.05)+g((z2+.17)/.05))}
var tw=((x+y*1.0)%4<2?.018:-.018)+(Math.sin(x*12.9+y*78.2)*43758.5%1)*.014;s=(s+tw)*shade;return[r[0]*s+(ln[0]-r[0])*l*s,r[1]*s+(ln[1]-r[1])*l*s,r[2]*s+(ln[2]-r[2])*l*s,a]});return{hf:hf,hb:hb,B0:B0,w:w}}
function sock(c,dark){var l=c.createLinearGradient(240,0,404,0);l.addColorStop(0,'#5d1420');l.addColorStop(.35,'#9c2738');l.addColorStop(.75,'#b93348');l.addColorStop(1,'#6d1826');c.fillStyle=l;c.beginPath();c.moveTo(262,420);c.bezierCurveTo(258,500,252,560,246,606);c.lineTo(410,604);c.bezierCurveTo(396,560,392,500,394,420);c.fill();c.strokeStyle='rgba(40,0,8,.28)';c.lineWidth=1.6;for(var x=258;x<404;x+=8){c.beginPath();c.moveTo(x+6,430);c.quadraticCurveTo(x-2,540,x,602);c.stroke()}if(dark){c.fillStyle='rgba(20,14,14,'+dark+')';c.fillRect(240,420,175,186)}}
function sh(c,x,y,w,a){c.save();c.translate(x,y);c.scale(1,.075);var r=c.createRadialGradient(0,0,10,0,0,w);r.addColorStop(0,'rgba(30,16,4,'+a+')');r.addColorStop(.6,'rgba(30,16,4,'+a*.6+')');r.addColorStop(1,'rgba(30,16,4,0)');c.fillStyle=r;c.fillRect(-w,-w,w*2,w*2);c.restore()}
function draw(c,S){var X=84;sh(c,470+X-40,FL+8,330,.62);var off=[X-118,-20];c.save();c.translate(off[0],off[1]);sock(c,.35);shoe(c,.34);c.restore();leg(c,S,off[0],off[1],.66);
c.save();c.translate(X,0);sock(c,0);shoe(c,0);c.restore();
c.save();var ls=c.createLinearGradient(0,580,0,700);ls.addColorStop(0,'rgba(20,6,0,.55)');ls.addColorStop(1,'rgba(20,6,0,0)');c.translate(X,0);c.clip(new Path2D(P.up));c.fillStyle=ls;c.fillRect(220,570,270,130);c.restore();
var q=leg(c,S,X,0,1);
c.strokeStyle='#14181a';c.fillStyle='#14181a';c.lineWidth=2;var big=cv.clientWidth<600;c.font='600 '+(big?29:17)+'px '+getComputedStyle(document.body).fontFamily;c.textAlign='left';var rx=X+688;for(var i=0;i<=8;i++){var y=FL-i*IN;c.beginPath();c.moveTo(rx,y);c.lineTo(rx+(i%2?12:22),y);c.stroke();if(!(i%2)&&i)c.fillText(i+(big?'"':' in'),rx+30,y+(big?10:6))}c.beginPath();c.moveTo(rx,FL);c.lineTo(rx,FL-8*IN);c.stroke();var bx=q.hb;c.strokeStyle='#b3122b';c.setLineDash([7,6]);c.beginPath();c.moveTo(X+q.B0+q.w+10,q.hf);c.lineTo(rx,q.hf);c.stroke();c.setLineDash([]);c.fillStyle='#b3122b';c.beginPath();c.moveTo(rx,q.hf);c.lineTo(rx-13,q.hf-8);c.lineTo(rx-13,q.hf+8);c.fill()}
var redo=OH.fit(cv,900,820,draw),n=h.querySelector('[data-bk-n]'),t=h.querySelector('[data-bk-d]'),A=h.querySelector('[data-bk-send]'),base=A.getAttribute('href');
function say(){var l=V.len,r=l<-.6?['Cropped','The hem stops above the shoe and the sock shows.']:l<0?['Just clear of the shoe','A clean line with a little sock when you walk.']:l<.25?['No break','The hem touches the shoe and the leg falls straight.']:l<.9?['A slight break','One soft fold where the cloth meets the shoe.']:l<1.5?['A half break','A clear fold in front, and the hem covers the laces.']:['A full break','The cloth stacks on the shoe. Roomy and traditional.'];n.textContent=r[0];t.textContent=r[1];var m='Hi, I have trousers to hem. I would like: '+r[0].toLowerCase()+', about a '+V.w+' inch leg opening, '+(+V.cuff?'cuffed':'plain')+' hem. When can I come in?';A.href=base.indexOf('sms:')===0?base+'?&body='+encodeURIComponent(m):base+'?subject=Trousers%20to%20hem&body='+encodeURIComponent(m)}
var raf=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;function go(){say();if(still){T.len=V.len;T.w=V.w;T.cuff=+V.cuff;redo();return}if(raf)return;(function step(){var m=0;['len','w','cuff'].forEach(function(k){var x=+V[k]-T[k];if(Math.abs(x)<.012)T[k]=+V[k];else{T[k]+=x*.34;m=1}});redo();raf=m?requestAnimationFrame(step):0})()}
h.querySelectorAll('[data-bk]').forEach(function(i){i.addEventListener('input',function(){V[i.dataset.bk]=+i.value;go()})});OH.picks(h,function(k,v){V[k]=+v;if(k==='cloth')redo();go()});say()})();