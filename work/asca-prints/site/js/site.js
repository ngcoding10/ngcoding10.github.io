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
(function(){var box=document.querySelector('[data-mg]');if(box){var cv=box.querySelector('canvas'),g=cv.getContext('2d'),T=[["Black","#1c1b20"],["White","#fbfbfd"],["Daisy yellow","#ffd23c"],["Orange","#ff6a1f"],["Red","#d01f2e"],["Navy","#1d2748"],["Royal","#1f4fc4"],["Irish green","#0b9a4f"]],cur=0,ph=1.72,TEE=new Path2D('M110 40C126 58 174 58 190 40L230 54C250 62 262 76 270 98L298 176L250 196L234 158C230 220 232 290 238 354Q150 364 62 354C68 290 70 220 66 158L50 196L2 176L30 98C38 76 50 62 70 54Z'),q=function(s){return document.querySelector(s)},F='"'+getComputedStyle(document.documentElement).getPropertyValue('--fd').split('"')[1]+'"';
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function lum(h){var n=parseInt(h.slice(1),16);return ((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)/255}
/* the print: stacked words with two colors behind, a star above */
function design(w,h,ink,a,b){var c=mk(w,h),x=c.getContext('2d'),s=(q('[data-w]').value.trim()||'Your words').toUpperCase(),W=s.split(/\s+/),L=[],i,k;if(W.length<4)L=W;else{var half=Math.ceil(W.length/3);for(i=0;i<W.length;i+=half)L.push(W.slice(i,i+half).join(' '))}
var sz=L.map(function(l){x.font='700 100px '+F;return Math.min(230,100*w*.86/x.measureText(l).width)}),sum=sz.reduce(function(p,v){return p+v*.75},0),f=Math.min(1,h*.74/sum),y=(h-sum*f)/2+h*.075;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
var ys=[];for(i=0;i<L.length;i++){y+=sz[i]*f*.75;ys.push(y)}
[[11,11,b],[5.500,5.500,a],[0,0,ink]].forEach(function(o){x.fillStyle=o[2];for(k=0;k<L.length;k++){x.font='700 '+sz[k]*f+'px '+F;x.fillText(L[k],w/2+o[0]-5,ys[k]-sz[k]*f*.06+o[1])}});
var top=ys[0]-sz[0]*f*.72-30;[[-46,.62],[0,1],[46,.62]].forEach(function(m,j){x.fillStyle=j===1?a:b;x.beginPath();for(k=0;k<10;k++){var r=(k%2?9:22)*m[1],t=-Math.PI/2+k*Math.PI/5;x.lineTo(w/2+m[0]+Math.cos(t)*r,top+Math.sin(t)*r)}x.fill()});return c}
var dS,dM;function prints(){var h=T[cur][1],l=lum(h)>.55;dS=design(460,460,l?'#17121b':'#ffffff',l?'#f0128c':'#ff4fae','#1fb0f5');var m=design(460,300,'#17121b','#f0128c','#1fb0f5');dM=mk(1440,300);var x=dM.getContext('2d');x.drawImage(m,130,0);x.drawImage(m,850,0);draw()}
function shirt(){var h=T[cur][1],dark=lum(h)<.3;g.save();g.translate(6,-46);g.scale(2.180,2.180);g.save();g.translate(3,7);g.fillStyle='rgba(70,0,40,.34)';g.fill(TEE);g.restore();g.fillStyle=h;g.fill(TEE);
var s=g.createLinearGradient(0,0,300,0);s.addColorStop(0,'rgba(0,0,0,.24)');s.addColorStop(.2,'rgba(0,0,0,0)');s.addColorStop(.34,'rgba(255,255,255,'+(dark?.1:.05)+')');s.addColorStop(.6,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.3)');g.fillStyle=s;g.fill(TEE);
g.save();g.clip(TEE);[[86,262,15,82,.14],[214,262,15,82,-.14],[112,330,12,60,-.5],[190,334,12,64,.45],[78,150,14,60,.3],[222,150,14,60,-.3],[40,128,12,44,.7],[260,128,12,44,-.7]].forEach(function(f){var c=dark?'255,255,255':'0,0,0',o=dark?.1:.085;g.save();g.translate(f[0],f[1]);g.rotate(f[4]);g.scale(f[2],f[3]);var a=g.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,'rgba('+c+','+o+')');a.addColorStop(1,'rgba('+c+',0)');g.fillStyle=a;g.fillRect(-1,-1,2,2);g.restore()});g.restore();
g.fillStyle=h;g.beginPath();g.moveTo(110,40);g.bezierCurveTo(128,31,172,31,190,40);g.bezierCurveTo(174,58,126,58,110,40);g.fill();g.fillStyle='rgba(0,0,0,.42)';g.beginPath();g.moveTo(110,40);g.bezierCurveTo(126,58,174,58,190,40);g.bezierCurveTo(172,31,128,31,110,40);g.fill();g.strokeStyle=dark?'rgba(255,255,255,.2)':'rgba(0,0,0,.22)';g.lineWidth=1;g.beginPath();g.moveTo(103,43);g.bezierCurveTo(122,67,178,67,197,43);g.stroke();g.beginPath();g.moveTo(66,158);g.bezierCurveTo(64,122,62,86,70,54);g.moveTo(234,158);g.bezierCurveTo(236,122,238,86,230,54);g.stroke();g.setLineDash([3,2]);g.beginPath();g.moveTo(5,170);g.lineTo(52,189);g.moveTo(295,170);g.lineTo(248,189);g.moveTo(63,347);g.quadraticCurveTo(150,357,237,347);g.stroke();g.setLineDash([]);
g.drawImage(dS,65,76,170,170);g.restore()}
var CX=726,TOP=366,BOT=706,R=148,RY=25;
function handle(front){var c=Math.cos(ph);if((c>0)!==front)return;var s=Math.sin(ph);g.save();g.lineCap='round';g.lineJoin='round';function P(){g.beginPath();var X=function(e){return CX+s*(R-6+e)},m=(TOP+BOT)/2+c*8;g.moveTo(X(0),m-92);g.bezierCurveTo(X(60),m-104,X(104),m-78,X(102),m-8);g.bezierCurveTo(X(100),m+60,X(56),m+96,X(0),m+84)}
P();g.strokeStyle='#b9b4c4';g.lineWidth=36;g.stroke();P();g.strokeStyle='#f3f1f7';g.lineWidth=29;g.stroke();g.translate(-4,-4);P();g.strokeStyle='#ffffff';g.lineWidth=11;g.stroke();g.restore()}
function mug(){g.save();g.fillStyle='rgba(70,0,40,.42)';g.beginPath();g.ellipse(CX+10,BOT+16,R+34,26,0,0,7);g.fill();g.restore();handle(false);
function body(){g.beginPath();g.moveTo(CX-R,TOP);g.lineTo(CX-R,BOT-12);g.ellipse(CX,BOT-12,R,RY+3,0,Math.PI,0,true);g.lineTo(CX+R,TOP);g.ellipse(CX,TOP,R,RY,0,0,Math.PI,false);g.closePath()}
body();g.fillStyle='#fdfcff';g.fill();g.save();body();g.clip();var ty=TOP+44,th=BOT-TOP-86;
for(var i=-R;i<R;i++){var t=Math.asin(i/R),u=((t-ph)/(2*Math.PI)%1+1)%1,z=Math.cos(t);g.drawImage(dM,Math.min(1438,u*1440),0,Math.max(1,1.600/z>5?5:1.600/z),300,CX+i,ty+z*RY,1.600,th+z*3)}
var s=g.createLinearGradient(CX-R,0,CX+R,0);s.addColorStop(0,'rgba(40,20,60,.42)');s.addColorStop(.1,'rgba(40,20,60,.14)');s.addColorStop(.26,'rgba(255,255,255,.0)');s.addColorStop(.68,'rgba(40,20,60,.02)');s.addColorStop(.88,'rgba(40,20,60,.2)');s.addColorStop(1,'rgba(40,20,60,.48)');g.fillStyle=s;g.fillRect(CX-R,TOP-40,R*2,BOT-TOP+80);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(CX-R*.72,TOP+20,13,BOT-TOP-30);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(CX-R*.60,TOP+20,5,BOT-TOP-30);g.restore();
g.beginPath();g.ellipse(CX,TOP,R,RY,0,0,7);g.fillStyle='#ffffff';g.fill();g.beginPath();g.ellipse(CX,TOP+1,R-9,RY-5,0,0,7);var n=g.createLinearGradient(CX-R,0,CX+R,0);n.addColorStop(0,'#a9a2b8');n.addColorStop(.6,'#e9e6f0');n.addColorStop(1,'#cfc9da');g.fillStyle=n;g.fill();g.save();g.clip();g.beginPath();g.ellipse(CX,TOP+20,R-14,RY-6,0,0,7);g.fillStyle='#4a2413';g.fill();g.beginPath();g.ellipse(CX-20,TOP+18,R-46,RY-13,0,0,7);g.fillStyle='#6b3a20';g.fill();g.restore();handle(true)}
function draw(){g.clearRect(0,0,cv.width,cv.height);shirt();mug()}
document.querySelectorAll('[data-t]').forEach(function(b,i,A){b.addEventListener('click',function(){cur=i;A.forEach(function(x){x.setAttribute('aria-pressed',x===b)});prints()})});q('[data-w]').addEventListener('input',prints);
var px=null,raf=0;function ask(){if(!raf)raf=requestAnimationFrame(function(){raf=0;draw()})}box.addEventListener('pointerdown',function(e){px=e.clientX;box.setPointerCapture(e.pointerId)});box.addEventListener('pointermove',function(e){if(px===null)return;ph+=(e.clientX-px)/box.clientWidth*1000/R*.9;px=e.clientX;ask()});['pointerup','pointercancel'].forEach(function(n){box.addEventListener(n,function(){px=null})});
q('[data-turn]').addEventListener('click',function(){var a=ph,b=ph+Math.PI*(matchMedia('(prefers-reduced-motion:reduce)').matches?.5:2),t0=0;if(b-a<3){ph=b;return draw()}requestAnimationFrame(function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/2600);ph=a+(b-a)*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);draw();if(k<1)requestAnimationFrame(f)})});
prints();if(document.fonts)document.fonts.load('700 40px '+F).then(prints,prints)}
var z=document.querySelector('[data-sz]');if(z){var lo=+z.dataset.lo,hi=+z.dataset.hi,O=z.querySelectorAll('[data-z]'),go=z.querySelector('[data-go]');function m(v){return '$'+v.toFixed(2)}function up(){var n=0,l=[];O.forEach(function(o){var v=+o.textContent;n+=v;if(v)l.push(o.dataset.z+': '+v)});z.querySelector('[data-n]').textContent=n+(n===1?' shirt':' shirts');z.querySelector('[data-m]').textContent=n&&lo?m(n*lo)+' to '+m(n*hi)+' before tax':'Tap a size to add one.';if(go.dataset.to)go.href='mailto:'+go.dataset.to+'?subject='+encodeURIComponent(go.dataset.subject)+'&body='+encodeURIComponent('Hello,\n\nI would like custom shirts.\n\nColor: '+z.querySelector('[data-col]').value+'\n'+l.join('\n')+'\nTotal: '+n+'\n\nWhat goes on them: '+((document.querySelector('[data-w]')||{}).value||'')+'\nNeeded by: \nName: \nPhone: ')}
z.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;var o=b.parentNode.querySelector('output');o.textContent=Math.max(0,Math.min(500,+o.textContent+ +b.dataset.d));up()});z.querySelector('[data-col]').addEventListener('change',up);up()}})();