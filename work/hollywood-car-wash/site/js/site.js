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

(function(){var cv=document.querySelector('[data-tn]');if(!cv)return;var W={"packs":[{"n":"The Works","p":"$49.99","bath":1,"mist":1,"wax":"Polish wax","items":["Vacuum and car wash","Polish wax","Super Sealer","Chassis bath","Rust inhibitor","Magic Mist","All mats cleaned"]},{"n":"Teflon Package","short":"Teflon","p":"$149.99","bath":0,"mist":0,"wax":"Teflon wax","items":["Teflon wax by DuPont","Clear coat protection","Extra Wheel Brite","Armor All on the tires"]},{"n":"Rain X Combo","short":"Rain X","p":"$149.99","bath":0,"mist":0,"wax":"Rain X and Carnauba","items":["Rain X treatment","Triple Carnauba wax","The Teflon Package too"]},{"n":"VIP Package","short":"VIP","p":"$349.99","bath":0,"mist":0,"wax":"Rain X Combo","inside":1,"items":["Vacuum and car wash","Rain X Combo","Complete vacuum","Seat conditioning","Floor mats washed","Mats shampooed, front and rear","Armor All in and out"]}]},r=document.querySelector('[data-wr]'),x=cv.getContext('2d'),pk=W.packs[0],v=46,A,T=0,H=440,S={bath:250,mist:520,brush:800,wax:1080},LEN=360,G=392;
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
var B=new Path2D('M10 -36C3 -56 5 -76 15 -86C32 -93 50 -94 66 -95C88 -120 116 -135 156 -137C204 -139 232 -124 262 -98C302 -93 334 -86 348 -68C358 -54 358 -42 351 -28L330 -24C328 -50 310 -66 288 -66C266 -66 248 -50 246 -24L120 -24C118 -50 100 -66 78 -66C56 -66 38 -50 36 -24L16 -26Z');
var GL=new Path2D('M82 -97C98 -115 122 -126 150 -128L150 -97ZM160 -128.500C196 -130 220 -118 244 -97L160 -97Z');
var q=rnd(7),FO=[],DI=[],i;for(i=0;i<150;i++){var fx=8+q()*344,top=fx<66?-90:fx<262?-(95+38*Math.sin((fx-66)/196*3.14)):-(94-(fx-262)*.3);FO.push([fx,top*(i%3?q():.96+q()*.08)-2,7+q()*13,i%4])}FO.sort(function(a,b){return b[1]-a[1]?a[1]-b[1]:0});for(i=0;i<70;i++)DI.push([q()*360,-24-q()*q()*80,2+q()*9,q()]);
var FC=['#ffffff','#ff9ecb','#8fd6ff','#ffe27a'];
function car(cx,t){x.save();x.translate(cx,G);
x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(182,2,186,8,0,0,7);x.fill();
var g=x.createLinearGradient(0,-138,0,-22);g.addColorStop(0,'#7ff0e8');g.addColorStop(.32,'#22c3c6');g.addColorStop(.62,'#0f9aa6');g.addColorStop(1,'#07606f');
x.fillStyle='#10131f';x.beginPath();x.arc(78,-30,42,3.14,0);x.arc(288,-30,42,3.14,0);x.fill();x.fillStyle='#0a0c15';x.fillRect(30,-34,310,14);
x.fillStyle=g;x.fill(B);
var lit=pk.inside;x.fillStyle=lit?'#ffe9a8':'#0f2740';x.fill(GL);x.save();x.clip(GL);if(lit){x.fillStyle='#b8763a';x.beginPath();x.roundRect(112,-118,22,30,7);x.roundRect(186,-118,22,30,7);x.fill()}else{x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(120,-90);x.lineTo(160,-140);x.lineTo(182,-140);x.lineTo(142,-90);x.fill()}x.restore();
x.strokeStyle='rgba(4,50,60,.75)';x.lineWidth=2;x.beginPath();x.moveTo(155,-128);x.lineTo(155,-30);x.moveTo(246,-96);x.bezierCurveTo(252,-80,250,-66,244,-56);x.moveTo(84,-96);x.bezierCurveTo(78,-84,82,-74,98,-64);x.stroke();
x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2.500;x.beginPath();x.moveTo(20,-80);x.bezierCurveTo(120,-88,260,-88,338,-70);x.stroke();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.roundRect(164,-78,20,4.500,2);x.roundRect(94,-79,20,4.500,2);x.fill();
x.fillStyle='#fff7d0';x.beginPath();x.moveTo(322,-76);x.quadraticCurveTo(343,-72,349,-58);x.lineTo(332,-60);x.closePath();x.fill();x.fillStyle='#e2263f';x.beginPath();x.roundRect(8,-82,12,17,4);x.fill();x.fillStyle='#0f9aa6';x.beginPath();x.roundRect(236,-106,17,12,5);x.fill();
[78,288].forEach(function(w){x.fillStyle='#15161c';x.beginPath();x.arc(w,-30,31,0,7);x.fill();x.fillStyle='#d9e0e8';x.beginPath();x.arc(w,-30,20,0,7);x.fill();x.save();x.translate(w,-30);x.rotate(cx/31);x.fillStyle='#5d6675';for(var k=0;k<5;k++){x.rotate(6.283/5);x.beginPath();x.moveTo(-3,-6);x.lineTo(-6.500,-17.500);x.lineTo(6.500,-17.500);x.lineTo(3,-6);x.fill()}x.restore();x.fillStyle='#fff';x.beginPath();x.arc(w,-30,4,0,7);x.fill()});
function part(a,b,f){a=Math.max(-20,a-cx);b=Math.min(380,b-cx);if(b<=a)return;x.save();x.beginPath();x.rect(a,-190,b-a,192);x.clip();f();x.restore()}
part(S.brush,9999,function(){});part(-9999,S.brush,function(){x.save();x.clip(B);var m=x.createLinearGradient(0,-130,0,-24);m.addColorStop(0,'rgba(120,88,52,.42)');m.addColorStop(.5,'rgba(112,78,42,.62)');m.addColorStop(1,'rgba(74,48,24,.94)');x.fillStyle=m;x.fillRect(0,-140,360,120);DI.forEach(function(o){x.fillStyle='rgba(66,42,20,'+(.35+o[3]*.5)+')';x.beginPath();x.ellipse(o[0],o[1],o[2]*1.3,o[2]*.7,o[3]*3,0,7);x.fill()});x.restore()});
if(pk.bath)part(S.bath,S.brush+200,function(){x.strokeStyle='rgba(170,225,255,.85)';x.lineWidth=2;x.lineCap='round';for(var k=0;k<16;k++){var a=((t*150+k*37)%26);x.beginPath();x.moveTo(20+k*22,-22+a*.7);x.lineTo(20+k*22,-17+a*.8);x.stroke()}});
if(pk.mist)part(S.mist,S.brush,function(){FO.forEach(function(o,k){x.fillStyle=FC[o[3]];x.beginPath();x.arc(o[0],o[1]+Math.sin(t*2+k)*1.200,o[2],0,7);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(o[0]-o[2]*.3,o[1]-o[2]*.35,o[2]*.4,0,7);x.fill()})});
if(pk.wax)part(S.wax,9999,function(){x.save();x.clip(B);x.globalCompositeOperation='screen';var h=x.createLinearGradient(0,-137,60,-40);h.addColorStop(0,'rgba(255,255,255,.75)');h.addColorStop(.45,'rgba(255,255,255,.12)');h.addColorStop(.5,'rgba(255,255,255,.55)');h.addColorStop(.56,'rgba(255,255,255,0)');x.fillStyle=h;x.fillRect(0,-140,360,90);x.restore();[[40,-96],[206,-138],[318,-84],[130,-60]].forEach(function(o,k){var s=8+7*Math.abs(Math.sin(t*2.400+k*1.700));x.fillStyle='#fff';x.beginPath();x.moveTo(o[0],o[1]-s*1.500);x.quadraticCurveTo(o[0],o[1],o[0]+s,o[1]);x.quadraticCurveTo(o[0],o[1],o[0],o[1]+s*1.500);x.quadraticCurveTo(o[0],o[1],o[0]-s,o[1]);x.quadraticCurveTo(o[0],o[1],o[0],o[1]-s*1.500);x.fill()})});
x.restore()}
function lab(cx,s,on){x.font='700 19px "Hanken Grotesk",sans-serif';var w=x.measureText(s).width+30;x.fillStyle=on?'#ffc918':'#2b3270';x.beginPath();x.roundRect(cx-w/2,26,w,36,6);x.fill();x.fillStyle=on?'#141a4a':'#8189c4';x.textAlign='center';x.textBaseline='middle';x.fillText(s,cx,45)}
function arch(cx,on,c,w){w=w||54;x.fillStyle=on?'#3c49b4':'#262d6e';x.beginPath();x.moveTo(cx-w/2,G+14);x.lineTo(cx-w/2,92);x.quadraticCurveTo(cx-w/2,70,cx-w/2+22,70);x.lineTo(cx+w/2-22,70);x.quadraticCurveTo(cx+w/2,70,cx+w/2,92);x.lineTo(cx+w/2,G+14);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.12)';x.fillRect(cx-w/2+5,92,5,G-80);if(on){for(var y=104;y<G-20;y+=42){x.fillStyle=c;x.beginPath();x.arc(cx+w/2-13,y,5,0,7);x.fill()}}}
function back(L,R){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0d1240');g.addColorStop(.7,'#26308a');g.addColorStop(1,'#1a2168');x.fillStyle=g;x.fillRect(L,0,R-L,H);x.strokeStyle='rgba(255,255,255,.055)';x.lineWidth=2;x.beginPath();for(var a=Math.floor(L/46)*46;a<R;a+=46){x.moveTo(a,78);x.lineTo(a,G-10)}for(a=78;a<G;a+=46){x.moveTo(L,a);x.lineTo(R,a)}x.stroke();
x.fillStyle='#0a0e33';x.fillRect(L,0,R-L,18);for(a=Math.floor(L/150)*150;a<R;a+=150){x.fillStyle='rgba(180,200,255,.9)';x.fillRect(a+20,18,86,5);var s=x.createLinearGradient(0,20,0,210);s.addColorStop(0,'rgba(150,175,255,.2)');s.addColorStop(1,'rgba(150,175,255,0)');x.fillStyle=s;x.beginPath();x.moveTo(a+20,22);x.lineTo(a+106,22);x.lineTo(a+150,210);x.lineTo(a-24,210);x.fill()}
if(L<60){x.fillStyle='#8fb7d8';x.fillRect(L,0,40-L,H);x.fillStyle='#c5d9e6';x.fillRect(L,0,40-L,150);x.fillStyle='#6f7884';x.fillRect(L,G-6,40-L,H);x.fillStyle='#c81e3a';x.fillRect(14,0,26,G+6)}
if(R>1260){x.fillStyle='#2a0f3c';x.fillRect(1290,0,R-1290,H);[[1390,130],[1560,90],[1700,170],[1470,60],[1640,230]].forEach(function(o,k){var z=.4+.6*Math.abs(Math.sin(T*3+k*2.200));var f=x.createRadialGradient(o[0],o[1],0,o[0],o[1],58);f.addColorStop(0,'rgba(255,255,255,'+z+')');f.addColorStop(.16,'rgba(255,240,190,'+z*.55+')');f.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=f;x.fillRect(o[0]-60,o[1]-60,120,120)});x.fillStyle='#c81e3a';x.fillRect(1264,0,26,G+6)}
x.fillStyle='#10143c';x.fillRect(L,G-4,R-L,H);x.fillStyle='#343c74';for(a=Math.floor((L-v*14)/38)*38+(v*14)%38;a<Math.min(R,1264);a+=38)if(a>40)x.fillRect(a,G+6,24,7);
if(R>1290){x.fillStyle='#c81e3a';x.fillRect(1290,G-4,R-1290,H);x.fillStyle='#e94a62';x.fillRect(1290,G-4,R-1290,6)}}
function bristle(cx,top,bot,rad,t){for(var y=top;y<bot;y+=9){var c=['#ff5b7f','#4bb4ff','#ffc918'][Math.floor((y-top)/42)%3];for(var k=0;k<11;k++){var a=(k/11*6.283+t*5+y*.013)%6.283,z=Math.sin(a);if(z<-.25)continue;var ex=cx+Math.cos(a)*rad;x.strokeStyle=c;x.globalAlpha=.45+.55*Math.max(0,z);x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(cx,y);x.quadraticCurveTo((cx+ex)/2,y+2,ex,y+12+4*z);x.stroke()}}x.globalAlpha=1}
function draw(){var r0=cv.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1),w=Math.round(r0.width*dp),h=Math.round(r0.height*dp);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}var k=h/H,vw=w/k,total=1740,cx=-330+v/100*(1318+330),L=vw>=total?-(vw-total)/2-20:Math.max(-40,Math.min(total-20-vw,cx+LEN/2-vw/2+(v<60?30:0)));x.setTransform(k,0,0,k,-L*k,0);x.clearRect(L,0,vw,H);back(L,L+vw);
arch(S.bath,pk.bath,'#8fe0ff');arch(S.mist,pk.mist,'#ff9ecb',62);arch(S.wax,!!pk.wax,'#ffe27a',62);
if(pk.mist){for(var i=0;i<13;i++){var a=S.mist-26+i*4.400;x.strokeStyle=FC[1+i%3];x.lineWidth=5;x.lineCap='round';x.globalAlpha=.9;x.beginPath();x.moveTo(a,96);var on=cx<S.mist&&cx+LEN>S.mist;x.quadraticCurveTo(a+Math.sin(T*3+i)*4,170,a+Math.sin(T*3+i)*7,on?236:G-30-(i*37%60));x.stroke()}x.globalAlpha=1}
x.fillStyle='#59629f';x.fillRect(S.brush-6,64,12,G-60);
if(L+vw>1300){[1330,1500,1670].forEach(function(p,n,all){x.fillStyle='#ffc918';x.fillRect(p-3,G-74,6,80);x.beginPath();x.arc(p,G-80,9,0,7);x.fill();x.fillRect(p-14,G+4,28,6);if(all[n+1]){x.strokeStyle='#8e1230';x.lineWidth=9;x.beginPath();x.moveTo(p,G-68);x.quadraticCurveTo(p+85,G-30,all[n+1],G-68);x.stroke()}})}
car(cx,T);
if(pk.bath){x.lineCap='round';for(i=0;i<9;i++){var u=((T*2.200+i/9)%1),e=(i-4)*7;x.strokeStyle='rgba(175,228,255,'+(1-u)*.95+')';x.lineWidth=4;x.beginPath();x.moveTo(S.bath+e*(.3+u),G+2-u*46);x.lineTo(S.bath+e*(.4+u),G-7-u*50);x.stroke()}}
bristle(S.brush,150,G-6,56,T);x.fillStyle='#3c49b4';x.beginPath();x.roundRect(S.brush-34,104,68,50,8);x.fill();x.fillStyle='#ffc918';x.beginPath();x.arc(S.brush,129,8,0,7);x.fill();
if(pk.wax){for(i=0;i<16;i++){u=((T*.9+i*.137)%1);a=S.wax-24+(i*29%48);x.fillStyle='rgba(255,220,110,'+(1-u*.7)+')';x.beginPath();x.ellipse(a,100+u*(cx<S.wax&&cx+LEN>S.wax?150:G-120),2.400,6,0,0,7);x.fill()}}
lab(S.bath,'Chassis bath',pk.bath);lab(S.mist,'Magic Mist',pk.mist);lab(S.brush,'Wash',1);lab(S.wax,pk.wax||'Wax',!!pk.wax)}
var vis=true,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;function tick(){T+=.016;draw();if(vis&&!quiet)A=requestAnimationFrame(tick)}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){var n=e[0].isIntersecting;if(n&&!vis){vis=true;cancelAnimationFrame(A);if(!quiet)A=requestAnimationFrame(tick)}else if(!n)vis=false}).observe(cv);
var run;function send(){cancelAnimationFrame(run);if(quiet){v=100;r.value=v;return draw()}var a=v>90?0:v,t0;(function f(t){t0=t0||t||performance.now();var q=Math.min(1,((t||t0)-t0)/((100-a)*95));v=a+(100-a)*q;r.value=v;if(q<1)run=requestAnimationFrame(f)})()}
r.addEventListener('input',function(){cancelAnimationFrame(run);v=+r.value;if(quiet)draw()});document.querySelector('[data-wg]').addEventListener('click',send);
document.querySelectorAll('[data-wt]').forEach(function(b){b.addEventListener('click',function(){pk=W.packs[+b.dataset.wt];document.querySelectorAll('[data-wt]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});document.querySelector('[data-wn]').textContent=pk.n;document.querySelector('[data-wp]').textContent=pk.p;var u=document.querySelector('[data-wl]');u.textContent='';pk.items.forEach(function(s){var l=document.createElement('li');l.textContent=s;u.appendChild(l)});v=0;send()})});
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(a,b,c,e){this.rect(a,b,c,e)};
addEventListener('resize',draw);if(document.fonts)document.fonts.ready.then(draw);if(quiet)draw();else A=requestAnimationFrame(tick)})();