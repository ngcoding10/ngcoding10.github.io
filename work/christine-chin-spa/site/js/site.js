window.HOURS = [[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]]];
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
(function(){var c=document.querySelector('[data-bw]');if(!c)return;var box=c.parentNode,g=c.getContext('2d'),say=document.querySelector('[data-bsay]'),L=["DON’T","PICK","POKE","POP"],S=[[0,"These ones you may pop. Go on."],[1,"That’s it. Hands stay off the face."],[14,"Feels better than a mirror at midnight."],[40,"You needed this. Leave the rest to Orchard Street."],[100,"All popped. Your chin says thank you."]],PAPER='#5fc6be',INK='#0b2225';
var W,H,D,R,B=[],base,pr,pops=0,touched=false;
function rnd(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
function mk(w,h){var q=document.createElement('canvas');q.width=w;q.height=h;return q}
function setup(){W=box.clientWidth;H=box.clientHeight;if(!W||!H)return;D=Math.min(2,window.devicePixelRatio||1);c.width=W*D;c.height=H*D;R=Math.max(17,Math.min(27,W/21));
  pr=mk(W*D,H*D);var p=pr.getContext('2d');p.scale(D,D);p.fillStyle=PAPER;p.fillRect(0,0,W,H);var sh=p.createLinearGradient(0,0,W,H);sh.addColorStop(0,'rgba(255,255,255,.28)');sh.addColorStop(.6,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(0,50,55,.18)');p.fillStyle=sh;p.fillRect(0,0,W,H);
  p.fillStyle=INK;p.textAlign='left';p.textBaseline='alphabetic';var fs=H/(L.length*.9+.1),x0=W*.045,mw=W*(W>560?.86:.91);L.forEach(function(t){p.font='400 '+fs+'px Anton, Impact, sans-serif';var m=p.measureText(t).width;if(m>mw)fs*=mw/m});
  var top=W>560?H*.075:0,lh=(H-top*2)/(L.length+.16);L.forEach(function(t,i){p.font='400 '+fs+'px Anton, Impact, sans-serif';p.save();p.translate(x0,top+lh*(i+.08)+lh*.5+fs*.43);var m=p.measureText(t).width,st=Math.min(1.35,(lh*.8)/(fs*.88));p.scale(Math.min(W<560?1.75:1.3,mw/m),st>1?st:1);p.translate(0,st>1?-fs*.43*(1-1/st):0);p.fillText(t,0,0);p.restore()});
  base=mk(W*D,H*D);var b=base.getContext('2d');b.drawImage(pr,0,0);b.scale(D,D);b.fillStyle='rgba(255,255,255,.13)';b.fillRect(0,0,W,H);b.strokeStyle='rgba(255,255,255,.16)';for(var k=0;k<9;k++){b.lineWidth=2+rnd(k,1)*9;b.beginPath();b.moveTo(-20,H*rnd(k,2));b.bezierCurveTo(W*.3,H*rnd(k,3),W*.6,H*rnd(k,4),W+20,H*rnd(k,5));b.stroke()}
  var old=B;B=[];var dx=R*2.16,dy=dx*.868,row=0;for(var y=-R*.4;y<H+R;y+=dy,row++){for(var x=(row%2?dx/2:0)-R*.3;x<W+R;x+=dx){var i=B.length;B.push({x:x,y:y,row:row,p:old[i]&&old[i].p||0})}}
  if(!old.length)[[3,2],[3,3],[4,3],[7,6]].forEach(function(q){var r=B.filter(function(o){return o.row===q[0]});if(r[q[1]])r[q[1]].p=1});
  g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0);g.scale(D,D);B.forEach(draw)}
function draw(o,i){var x=o.x,y=o.y,r=R;g.save();g.beginPath();g.arc(x,y,r+1.6,0,7);g.clip();g.drawImage(base,(x-r-3)*D,(y-r-3)*D,(2*r+6)*D,(2*r+6)*D,x-r-3,y-r-3,2*r+6,2*r+6);
  if(!o.p){var z=1.14,s=(2*r)/z;g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();var sx=Math.max(0,Math.min(W-s,x-s/2)),sy=Math.max(0,Math.min(H-s,y-s/2));g.drawImage(pr,sx*D,sy*D,s*D,s*D,x-r,y-r,2*r,2*r);
    var a=g.createRadialGradient(x-r*.12,y-r*.16,r*.25,x,y,r);a.addColorStop(0,'rgba(255,255,255,.10)');a.addColorStop(.62,'rgba(255,255,255,.02)');a.addColorStop(.88,'rgba(0,45,50,.26)');a.addColorStop(1,'rgba(0,35,40,.46)');g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r);
    var b=g.createRadialGradient(x+r*.34,y+r*.42,0,x+r*.34,y+r*.42,r*.72);b.addColorStop(0,'rgba(255,255,255,.42)');b.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=b;g.fillRect(x-r,y-r,2*r,2*r);g.restore();
    g.lineCap='round';g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=r*.15;g.beginPath();g.arc(x,y,r*.68,3.5,4.45);g.stroke();g.lineWidth=r*.12;g.beginPath();g.arc(x,y,r*.68,4.72,4.86);g.stroke();
    g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1;g.beginPath();g.arc(x,y,r-.4,2.4,5.6);g.stroke();g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.6;g.beginPath();g.arc(x,y,r*.82,.4,1.5);g.stroke()}
  else{g.fillStyle='rgba(255,255,255,.14)';g.beginPath();for(var k=0;k<14;k++){var an=k/14*6.283,q=r*(.84+rnd(i,k)*.15);g[k?'lineTo':'moveTo'](x+Math.cos(an)*q,y+Math.sin(an)*q)}g.closePath();g.fill();g.strokeStyle='rgba(0,45,50,.30)';g.lineWidth=1.3;g.stroke();
    for(k=0;k<7;k++){var a1=rnd(i,k+20)*6.283,l1=r*(.25+rnd(i,k+30)*.62),a2=a1+1.9+rnd(i,k+40)*2.2,l2=r*(.2+rnd(i,k+50)*.6);var mx=(rnd(i,k+60)-.5)*r*.7,my=(rnd(i,k+70)-.5)*r*.7;[['rgba(0,45,50,.24)',1.1,1],['rgba(255,255,255,.72)',1.1,0]].forEach(function(t){g.strokeStyle=t[0];g.lineWidth=t[1];g.beginPath();g.moveTo(x+Math.cos(a1)*l1,y+Math.sin(a1)*l1+t[2]);g.lineTo(x+mx,y+my+t[2]);g.lineTo(x+Math.cos(a2)*l2,y+Math.sin(a2)*l2+t[2]);g.stroke()})}}
  g.restore()}
function tell(){var t=S[0][1];S.forEach(function(q){if(pops>=q[0])t=q[1]});if(B.every(function(o){return o.p||off(o)}))t=S[S.length-1][1];if(say.textContent!==t)say.textContent=t}
function off(o){return o.x<-R*.5||o.y<-R*.5||o.x>W+R*.5||o.y>H+R*.5}
function pop(o){if(o.p)return;o.p=1;pops++;draw(o,B.indexOf(o));if(navigator.vibrate&&touched)try{navigator.vibrate(9)}catch(e){}}
function at(e){var k=c.getBoundingClientRect(),cx=k.left+k.width/2,cy=k.top+k.height/2,t=getComputedStyle(box).transform,a=0;if(t&&t!=='none'){var m=t.match(/[-\d.e]+/g).map(Number);a=Math.atan2(m[1],m[0])}var px=e.clientX-cx,py=e.clientY-cy,x=px*Math.cos(-a)-py*Math.sin(-a)+W/2,y=px*Math.sin(-a)+py*Math.cos(-a)+H/2,hit=null,bd=R*1.15;B.forEach(function(o){var q=Math.hypot(o.x-x,o.y-y);if(q<bd){bd=q;hit=o}});if(hit){pop(hit);tell()}}
var down=false,sx0,sy0;c.addEventListener('pointerdown',function(e){down=true;touched=true;sx0=e.clientX;sy0=e.clientY;if(e.pointerType==='mouse')at(e)});c.addEventListener('pointermove',function(e){if(!down)return;if(e.pointerType==='mouse'||Math.abs(e.clientX-sx0)>8)at(e)});window.addEventListener('pointerup',function(e){if(down&&e.target===c&&e.pointerType!=='mouse')at(e);down=false});window.addEventListener('pointercancel',function(){down=false});
document.querySelector('[data-brow]').addEventListener('click',function(){var o=B.find(function(q){return !q.p&&!off(q)&&q.y>0});if(!o)return;var r=B.filter(function(q){return q.row===o.row&&!q.p}),still=matchMedia('(prefers-reduced-motion:reduce)').matches;r.forEach(function(q,i){if(still){pop(q);tell()}else setTimeout(function(){pop(q);tell()},i*45)})});
document.querySelector('[data-bnew]').addEventListener('click',function(){B.forEach(function(o,i){o.p=0;draw(o,i)});pops=0;say.textContent=S[0][1]});
var w0=0;function go(){if(box.clientWidth!==w0){w0=box.clientWidth;setup()}}window.addEventListener('resize',go);go();if(document.fonts&&document.fonts.load)document.fonts.load('400 80px Anton').then(function(){w0=0;go()})})();