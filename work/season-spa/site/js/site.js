window.HOURS = [[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],null,[["10:00","18:00"]],[["10:00","18:00"]]];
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
(function(){var c=document.querySelector('[data-wn]');if(!c)return;var N=["spring","summer","autumn","winter"],cur=3,prev=-1,mixv=1,still=matchMedia('(prefers-reduced-motion:reduce)').matches,D=Math.min(2,window.devicePixelRatio||1),g=c.getContext('2d'),W,H,img={},fall=[];
function R(s){return function(){s=(s*16807)%2147483647;return (s&0xfffff)/1048576}}
var SKY={spring:['#bfe0ea','#fdeee6'],summer:['#8ccbe6','#eaf6df'],autumn:['#cfd8d6','#f8dfb6'],winter:['#aebfcf','#eef1f3']},HILL={spring:['#b9cfb0','#8fb487','#6f9a63'],summer:['#a5cfa4','#6fae6c','#4a8a49'],autumn:['#d9c79b','#c49a58','#9d7236'],winter:['#d5dde5','#e4eaef','#f8fafc']},
 LEAF={spring:['#fff4f4','#fcd5dc','#f6b0bf','#ea8ba1','#fbe3e4'],summer:['#2f6b34','#458a3f','#63a64c','#8cc25f','#3a7a3a'],autumn:['#b3321c','#d5541f','#e8862a','#f2b339','#8f2417'],winter:['#d9a520','#f1c84c','#fbe08a','#c48c12','#f1c84c']};
function tree(w,h){var r=R(4711),seg=[],tips=[];(function go(x,y,a,l,t,n){var k=5,px=x,py=y,bend=(r()-.5)*.55;for(var i=0;i<k;i++){a+=bend/k+(r()-.5)*.12;var nx=px+Math.cos(a)*l/k,ny=py+Math.sin(a)*l/k,t2=t*(1-.07);seg.push([px,py,nx,ny,t,n]);if(n>=4)tips.push([nx,ny,n]);px=nx;py=ny;t=t2}if(n>=7||l<w*.022){tips.push([px,py,9]);return}var m=n<1?3:r()<.32?3:2;for(i=0;i<m;i++){var da=(m===2?(i?1:-1)*(.34+r()*.3):(i-1)*(.55+r()*.2))+(r()-.5)*.1;var na=a+da;na+=(-1.75-na)*.07;go(px,py,na,l*(.72+r()*.14),t*(m===2?.68:.6),n+1)}})(w*.66,h*1.02,-1.72,h*.29,w*.062,0);return{seg:seg,tips:tips}}
function scene(k){var q=document.createElement('canvas');q.width=c.width;q.height=c.height;var x=q.getContext('2d'),w=q.width,h=q.height,r=R(99),s=x.createLinearGradient(0,0,0,h*.8);s.addColorStop(0,SKY[k][0]);s.addColorStop(1,SKY[k][1]);x.fillStyle=s;x.fillRect(0,0,w,h);
  var sun=x.createRadialGradient(w*.24,h*.25,0,w*.24,h*.25,w*.34);sun.addColorStop(0,'rgba(255,252,235,.95)');sun.addColorStop(.18,'rgba(255,250,228,.75)');sun.addColorStop(1,'rgba(255,250,228,0)');x.fillStyle=sun;x.fillRect(0,0,w,h);
  HILL[k].forEach(function(col,i){var y=h*(.66+i*.105);x.fillStyle=col;x.beginPath();x.moveTo(0,h);x.lineTo(0,y);for(var j=0;j<=24;j++){var u=j/24;x.lineTo(u*w,y+Math.sin(u*5.2+i*2.1)*h*.028*(1+i*.3)+Math.sin(u*13+i)*h*.006)}x.lineTo(w,h);x.fill();
    if(i<2){for(j=0;j<26;j++){var tx=r()*w,ty=y+Math.sin(tx/w*5.2+i*2.1)*h*.028*(1+i*.3)+h*.008,ts=h*(.018+r()*.022)*(1+i*.6);x.globalAlpha=.75;x.fillStyle=k==='winter'?(j%2?'#8ea0ad':'#b7c5cf'):LEAF[k][j%(k==='spring'?3:5)];x.beginPath();x.ellipse(tx,ty-ts*.7,ts*.62,ts,0,0,7);x.fill();x.globalAlpha=1}}});
  var T=tree(w,h),B=k==='winter'?['#3b322c','#6b5d52']:['#4a3527','#8a694d'];x.lineCap='round';
  T.seg.forEach(function(q){x.strokeStyle=B[0];x.lineWidth=Math.max(1,q[4]);x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.stroke()});
  T.seg.forEach(function(q){if(q[4]<w*.008)return;x.strokeStyle=B[1];x.lineWidth=q[4]*.22;x.globalAlpha=.75;x.beginPath();x.moveTo(q[0]-q[4]*.24,q[1]);x.lineTo(q[2]-q[4]*.22,q[3]);x.stroke();x.globalAlpha=1});
  if(k==='winter')T.seg.forEach(function(q){if(q[5]<1)return;var dx=q[2]-q[0],dy=q[3]-q[1],f=Math.abs(dx)/(Math.hypot(dx,dy)||1);if(f<.35)return;x.strokeStyle='#fff';x.lineWidth=Math.max(1.4*D*.7,q[4]*.55*f);x.beginPath();x.moveTo(q[0],q[1]-q[4]*.42);x.lineTo(q[2],q[3]-q[4]*.42);x.stroke()});
  var L=LEAF[k],U=w/640,list=T.tips.slice();for(var i=list.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=list[i];list[i]=list[j];list[j]=t}
  function one(px,py,sz,col,a){x.save();x.translate(px,py);x.rotate(a);x.fillStyle=col;if(k==='spring'){for(var p=0;p<5;p++){x.rotate(1.2566);x.beginPath();x.ellipse(0,-sz*.62,sz*.46,sz*.62,0,0,7);x.fill()}x.fillStyle='#c8506d';x.beginPath();x.arc(0,0,sz*.2,0,7);x.fill()}else{x.beginPath();x.moveTo(0,-sz);x.quadraticCurveTo(sz*.75,-sz*.2,0,sz);x.quadraticCurveTo(-sz*.75,-sz*.2,0,-sz);x.fill();if(k==='winter'){x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(0,-sz);x.quadraticCurveTo(sz*.2,0,0,sz);x.quadraticCurveTo(sz*.7,-sz*.2,0,-sz);x.fill()}}x.restore()}
  var per={spring:5,summer:7,autumn:6,winter:0}[k],spread={spring:17,summer:21,autumn:20,winter:4}[k],size={spring:6.2,summer:8.4,autumn:8.2,winter:8}[k];
  if(per)[0,1].forEach(function(pass){list.forEach(function(q,i){for(var e=0;e<per/(pass?1.6:1);e++){var a=r()*6.283,b=Math.sqrt(r())*spread*U*(pass?.8:1.15);var ci=pass?(k==='summer'?1+Math.floor(r()*3):Math.floor(r()*4)):(k==='summer'?(r()<.6?0:4):k==='autumn'?(r()<.5?4:0):(r()<.5?3:2));one(q[0]+Math.cos(a)*b,q[1]+Math.sin(a)*b*.85,size*U*(.7+r()*.6),L[ci],r()*6.283)}})});
  else list.slice(0,54).forEach(function(q){one(q[0],q[1]+5*U,size*U*(.8+r()*.5),L[Math.floor(r()*5)],r()*.9-.45)});
  for(i=0;i<(k==='winter'?16:k==='summer'?0:90);i++)one(w*(.18+r()*.8),h*(.9+r()*.09),size*U*(.6+r()*.5),L[Math.floor(r()*5)],r()*6.283);
  return q}
function get(k){return img[k]||(img[k]=scene(k))}
function size(){var b=c.parentNode,cs=getComputedStyle(b);W=b.clientWidth-2*parseFloat(cs.paddingLeft);H=b.clientHeight-2*parseFloat(cs.paddingTop);if(W<20)return;c.width=Math.round(W*D);c.height=Math.round(H*D);img={};if(!fall.length)for(var i=0;i<34;i++)fall.push([Math.random(),Math.random(),.4+Math.random()*.6,Math.random()*6.3]);paint()}
function paint(){var k=N[cur];g.globalAlpha=1;if(mixv<1&&prev>-1){g.drawImage(get(N[prev]),0,0);g.globalAlpha=mixv}g.drawImage(get(k),0,0);g.globalAlpha=1;var w=c.width,h=c.height,n=k==='summer'?0:k==='winter'?34:16;for(var i=0;i<n;i++){var f=fall[i],s=w/640*(k==='winter'?2+f[2]*2.6:5*f[2]+2);g.save();g.translate(f[0]*w,f[1]*h);g.rotate(f[3]);g.fillStyle=k==='winter'?(i%6?'#fff':'#f1c84c'):LEAF[k][i%4];g.beginPath();if(k==='winter'&&i%6)g.arc(0,0,s,0,7);else g.ellipse(0,0,s*(k==='winter'?.9:.55),s*(k==='winter'?1.7:1.1),0,0,7);g.fill();g.restore()}}
var last=0,seen=true;function loop(t){requestAnimationFrame(loop);if(!seen||t-last<33)return;var dt=Math.min(60,t-last)/1000;last=t;if(mixv<1)mixv=Math.min(1,mixv+dt*1.7);else if(N[cur]==='summer')return;fall.forEach(function(f){f[1]+=dt*.075*f[2]*(N[cur]==='winter'?.8:1);f[0]+=Math.sin(t/900+f[3])*dt*.02;f[3]+=dt*.5*f[2];if(f[1]>1.02){f[1]=-.02;f[0]=Math.random()}});paint()}
size();var w0=innerWidth;addEventListener('resize',function(){if(innerWidth!==w0){w0=innerWidth;size()}});
document.querySelectorAll('[data-sx]').forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.sx;if(i===cur)return;prev=cur;cur=i;mixv=still?1:0;document.querySelectorAll('[data-sx]').forEach(function(y){y.setAttribute('aria-pressed',y===b)});document.querySelectorAll('[data-sp]').forEach(function(p){p.hidden=+p.dataset.sp!==i});get(N[i]);if(still)paint()})});
if(!still){if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(c);requestAnimationFrame(loop)}
var k=document.querySelector('[data-ck]');if(k){var B=k.querySelectorAll('[data-m]'),m=[].map.call(B,function(b){return +b.dataset.m});B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===b)});k.querySelectorAll('[data-min]').forEach(function(l){var v=+l.dataset.min;l.hidden=!(v<=m[i]&&v>(m[i-1]||0))})})})}})();