window.HOURS = [null,null,[["11:00","18:00"]],[["11:00","18:00"]],null,[["11:00","18:00"]],[["11:00","18:00"]]];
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

(function(){var R=document.querySelector('.q1rh');if(!R)return;var cv=R.querySelector('canvas'),g=cv.getContext('2d'),U=196,CX=500,CY=303.5,M=Math,PI=M.PI,CUT=12,cur=0,len=12,B=[].slice.call(R.querySelectorAll('[data-q1r]')),D=R.querySelectorAll('[data-q1d]'),P=R.querySelectorAll('[data-q1rb]'),K=B.map(function(b){return b.dataset.q1r});
var seed=1;function rnd(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}
function X(x){return CX+x*U}function Y(y){return CY-y*U}
function mixc(a,b,t){t=M.max(0,M.min(1,t));return'rgb('+a.map(function(v,i){return M.round(v+(b[i]-v)*t)}).join()+')'}
var DK=[22,11,8],MD=[54,31,22],HI=[132,88,62],GO=['#7a4a08','#e9b13f','#fff1bd'];
function walk(f,a,b,st){var o=[],n=M.ceil(M.abs(b-a)*60),p=null,left=0;for(var i=0;i<=n;i++){var t=a+(b-a)*i/n,q=f(t);q=[X(q[0]),Y(q[1]),t];if(!p){o.push(q);p=q;continue}var dx=q[0]-p[0],dy=q[1]-p[1],l=M.hypot(dx,dy);while(l>0&&left+l>=st){var u=(st-left)/l;p=[p[0]+dx*u,p[1]+dy*u,t];o.push(p);dx=q[0]-p[0];dy=q[1]-p[1];l=M.hypot(dx,dy);left=0}left+=l;p=q}return o}
function under(o,w,c,sh){if(o.length<2)return;g.save();if(sh){g.shadowColor='rgba(30,10,50,.5)';g.shadowBlur=14*cv.width/1000;g.shadowOffsetX=9*cv.width/1000;g.shadowOffsetY=6*cv.width/1000}g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();o.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke();g.restore()}
/* three strand plait: lobes crossing from either side. lit 0..1 */
function plait(f,a,b,w,lit,sh,wf){var st=w*.52,o=walk(f,a,b,st),n=o.length;under(o,w*(wf?.6:.86),'#120805',sh);for(var i=0;i<n-1;i++){var p=o[i],q=o[i+1],A=M.atan2(q[1]-p[1],q[0]-p[0]),s=i%2?1:-1,W=w*(wf?wf(i/n,p[2]):1);if(!wf&&n-i<5)W*=.5+.1*(n-i);var L=typeof lit==='function'?lit(p):lit;g.save();g.translate(p[0]-M.sin(A)*s*W*.21,p[1]+M.cos(A)*s*W*.21);g.rotate(A-s*.62);g.beginPath();g.ellipse(0,0,W*.62,W*.29,0,0,PI*2);g.fillStyle=mixc(DK,MD,.25+L*.95);g.fill();g.lineWidth=M.max(1,W*.07);g.strokeStyle='rgba(8,3,2,.85)';g.stroke();g.strokeStyle=mixc(MD,HI,L);g.lineWidth=M.max(.9,W*.075);g.globalAlpha=.35+.6*L;g.beginPath();g.moveTo(-W*.36,-W*.07);g.quadraticCurveTo(0,-W*.2,W*.34,-W*.06);g.stroke();if(W>26){g.globalAlpha*=.6;g.beginPath();g.moveTo(-W*.38,W*.06);g.quadraticCurveTo(0,-W*.04,W*.36,W*.05);g.stroke()}g.restore()}return o}
function rope(f,a,b,w,lit,sh){var o=walk(f,a,b,w*.5),n=o.length;under(o,w*.92,'#120805',sh);for(var i=0;i<n-1;i++){var p=o[i],q=o[i+1],A=M.atan2(q[1]-p[1],q[0]-p[0]),W=w*(n-i<5?.5+.1*(n-i):1);g.save();g.translate(p[0],p[1]);g.rotate(A+.66);g.beginPath();g.ellipse(0,0,W*.66,W*.27,0,0,PI*2);g.fillStyle=mixc(DK,MD,.3+lit);g.fill();g.strokeStyle='rgba(8,3,2,.8)';g.lineWidth=W*.06;g.stroke();g.strokeStyle=mixc(MD,HI,lit);g.globalAlpha=.4+.5*lit;g.lineWidth=W*.08;g.beginPath();g.moveTo(-W*.4,-W*.05);g.quadraticCurveTo(0,-W*.18,W*.36,-W*.05);g.stroke();g.restore()}return o}
function loc(f,a,b,w,lit,sh){var o=walk(f,a,b,w*.3),n=o.length;under(o,w,'#120805',sh);under(o,w*.8,mixc(DK,MD,.35+lit*.8));g.save();g.translate(-w*.15,0);under(o,w*.24,mixc(MD,HI,.2+lit*.55));g.restore();for(var i=0;i<n;i++){var p=o[i];g.strokeStyle=i%2?'rgba(10,4,2,.55)':'rgba(140,95,68,.28)';g.lineWidth=w*.07;g.beginPath();var r=(rnd()-.5)*w*.2;g.moveTo(p[0]-w*.42,p[1]+r);g.quadraticCurveTo(p[0],p[1]+w*.16+r,p[0]+w*.42,p[1]-r*.6);g.stroke()}}
function ring(p,q,w,h){var A=M.atan2(q[1]-p[1],q[0]-p[0])-PI/2;g.save();g.translate(p[0],p[1]);g.rotate(A);var l=g.createLinearGradient(-w/2,0,w/2,0);l.addColorStop(0,GO[0]);l.addColorStop(.3,GO[2]);l.addColorStop(.5,GO[1]);l.addColorStop(1,GO[0]);g.fillStyle=l;g.beginPath();g.roundRect?g.roundRect(-w/2,-h/2,w,h,h*.3):g.rect(-w/2,-h/2,w,h);g.fill();g.strokeStyle='rgba(70,35,0,.6)';g.lineWidth=1;g.stroke();g.beginPath();g.moveTo(-w/2,0);g.lineTo(w/2,0);g.stroke();g.restore()}
function cap(rx,ry,y0,c0,c1){var l=g.createRadialGradient(X(-.3),Y(.55),10,X(0),Y(0),U*1.1);l.addColorStop(0,c0);l.addColorStop(1,c1);g.fillStyle=l;g.beginPath();g.ellipse(X(0),Y(y0),rx*U,ry*U,0,0,PI*2);g.fill()}
/* the fall of loose hair over the skull and down: u is left to right -1..1, t is 0 at the crown, 1 at ear height, then inches */
function fall(u,sp,sw){return function(t){if(t<1){var a=t*PI/2;return[u*(.05+(sp-.05)*M.sin(a)),1.01*M.cos(a)+.02]}var y=(t-1);return[u*(sp+.16*(1-M.exp(-y*.9)))+M.sin(y*1.5+u*9)*sw*M.min(1,y),.02-y]}}
var lit=function(u){return M.max(.1,.88-.66*M.abs(u+.3))};
function order(n){var a=[];for(var i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){var j=M.floor(rnd()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function many(draw,n,w,L,sp,inner,beads){var i,u,e,BD=[];cap(.8,1.0,.0,'#3a2118','#140a07');for(i=0;i<inner;i++){u=-1+2*(i+.5)/inner;e=1+L-.1-rnd()*.25;draw(fall(u,sp*.92,.03),.7,e,w*U*.95,.05,1)}order(n).forEach(function(k){u=-1+2*(k+.5)/n;u+=(rnd()-.5)*.03;e=1+L+(rnd()-.5)*.22;var f=fall(u,sp,.028),o=draw(f,.06,e,w*U,lit(u),1);if(beads&&o&&rnd()<beads){var z=M.floor(o.length*(.55+rnd()*.33));if(o[z+1])BD.push([o[z],o[z+1]])}});BD.forEach(function(b){ring(b[0],b[1],w*U*1.12,w*U*.8)})}
var ST={
singles:function(){line();many(plait,22,.1,len*.244-.12,.9,18,.42)},
twists:function(){many(rope,18,.122,13*.244,.9,14,0)},
locs:function(){many(loc,17,.128,15*.244,.88,12,0)},
weave:function(){strands(17,.055,[[26,12,8],[70,36,22],[150,92,54]])},
micro:function(){strands(20,.008,[[20,10,7],[58,30,20],[138,86,56]])},
corn:function(){scalp(.12,.05);var n=9;[0,8,1,7,2,6,3,5,4].forEach(function(k){var u=-1+2*k/(n-1),f=function(t){var y=.955*M.sqrt(1-M.pow(u*.86,2))*(1-t)+(-.98+.13*u*u)*t;if(t>1){return[u*(.40-.05*(t-1)),-.98+.13*u*u-(t-1)*1.9]}return[u*(.40*t*t*t+(1-t*t*t)*.80*M.sqrt(M.max(0,1-M.pow((y-.03)/1.02,2)))+.02),y]};plait(f,.0,1.16+.05*M.cos(k*2),.122*U*M.cos(u*.8),.8-.45*M.abs(u+.3),0)})},
viking:function(){scalp(.5,.0,1);[-1,1].forEach(function(s){var f=function(t){return t<1?[s*(.34+.1*M.sin(t*PI)-.06*t),.95-1.85*t]:[s*(.28+.10*(t-1)),-.9-(t-1)*1.7]};var o=plait(f,.0,1.72,.15*U,s<0?.5:.25,1);[.72,.93].forEach(function(z){var q=M.floor(o.length*z);ring(o[q],o[q+1],.175*U,.09*U)})});var f=function(t){return t<1?[0,1.0-1.95*t]:[M.sin((t-1)*2)*.03,-.95-(t-1)*1.95]};var o=plait(f,.035,2.28,.46*U,function(p){return .62-.2*M.abs(p[2]-.35)},1,function(z,t){return t<1?.92+.1*M.sin(t*PI):1-.36*(t-1)});[.6,.78,.965].forEach(function(z,i){var q=M.min(o.length-2,M.floor(o.length*z));ring(o[q],o[q+1],(.44-.05*i)*U,.105*U)});var e=o[o.length-1];g.fillStyle='#160a06';g.beginPath();g.moveTo(e[0]-26,e[1]);g.quadraticCurveTo(e[0]-30,e[1]+50,e[0]+4,e[1]+96);g.quadraticCurveTo(e[0]+32,e[1]+44,e[0]+26,e[1]);g.fill()}
};
function scalp(a,b,fade){g.save();g.beginPath();g.ellipse(X(0),Y(.0),.80*U,.985*U,0,0,PI*2);g.rect(X(-.62),Y(-.55),1.24*U,.5*U);g.clip();var l=g.createLinearGradient(0,Y(1),0,Y(-1.05));l.addColorStop(0,'rgba(20,9,6,'+(a+.42)+')');l.addColorStop(.6,'rgba(20,9,6,'+(a+.22)+')');l.addColorStop(fade?.86:.93,'rgba(20,9,6,'+(fade?a*.45:a+.1)+')');l.addColorStop(1,'rgba(20,9,6,0)');g.fillStyle=l;g.fillRect(0,0,1000,Y(-1.05));if(fade){for(var i=0;i<2600;i++){var y=1-2*rnd()*rnd()*.5-rnd()*1,x=(rnd()*2-1)*.8;g.fillStyle='rgba(8,3,2,'+(.12+.3*M.max(0,(y+1)/2))+')';g.fillRect(X(x),Y(y),1.6,3.2)}}g.restore()}
function strands(inch,amp,C){var L=inch*.244-.1,i,n=430;cap(.82,1.01,.0,'#3f2215','#160a06');g.lineCap='round';g.save();g.shadowColor='rgba(30,10,50,.55)';g.shadowBlur=22*cv.width/1000;g.shadowOffsetX=12*cv.width/1000;g.fillStyle='#1c0d08';g.beginPath();for(i=0;i<=40;i++){var q=fall(-1,.92,0)(i/40*(L*.93+1));g[i?'lineTo':'moveTo'](X(q[0]),Y(q[1]))}for(i=40;i>=0;i--){q=fall(1,.92,0)(i/40*(L*.93+1));g.lineTo(X(q[0]),Y(q[1]))}g.fill();g.restore();
for(i=0;i<n;i++){var r=i/n,u=(rnd()*2-1);u=u*(1-.02*rnd());var cl=.5+.5*M.sin(u*21+1.3)+.35*M.sin(u*47),tone=r*.75+.25*cl-.35*M.abs(u+.3)+(rnd()-.5)*.25;var f=fall(u,.92,0),e=1+L*(1-.07*u*u)-rnd()*.22,ph=M.floor((u+1)*5)*.55,w=3+rnd()*7;var pts=[];for(var t=.05+rnd()*.12;t<=e;t+=.055){var p=f(t),y=t-1,k=y>-.4?M.min(1,(y+.4)*.8):0;pts.push([X(p[0]+M.sin(y*3.7+ph+u*2.2)*amp*k*(1+.5*M.sin(u*9))-(y>0&&amp<.02?u*M.max(0,y-L+.5)*.35:0)),Y(p[1])])}
g.strokeStyle=tone<.5?mixc(C[0],C[1],tone*2):mixc(C[1],C[2],(tone-.5)*1.5);g.globalAlpha=.75;g.lineWidth=w;g.beginPath();pts.forEach(function(p,j){j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke()}
g.globalAlpha=1;for(i=0;i<150;i++){u=(rnd()*2-1)*.92;f=fall(u,.92,0);var t0=.38+rnd()*.16+.06*u*u,m=.2+rnd()*.24;g.strokeStyle='rgba(222,168,120,'+(.10+.2*rnd()*lit(u)*1.6)+')';g.lineWidth=2+rnd()*3;p=f(t0);q=f(t0+m);var gr=g.createLinearGradient(X(p[0]),Y(p[1]),X(q[0]),Y(q[1])),ga=(.12+.3*rnd()*lit(u));gr.addColorStop(0,'rgba(222,168,120,0)');gr.addColorStop(.5,'rgba(222,168,120,'+ga+')');gr.addColorStop(1,'rgba(222,168,120,0)');g.strokeStyle=gr;g.beginPath();for(var k=0;k<=8;k++){p=f(t0+m*k/8);g[k?'lineTo':'moveTo'](X(p[0]),Y(p[1]))}g.stroke()}
if(amp>.02)for(i=0;i<240;i++){u=(rnd()*2-1)*.95;f=fall(u,.92,0);ph=M.floor((u+1)*5)*.55;var z=M.floor(rnd()*4),y0=(PI/2-ph-u*2.2+z*2*PI)/3.7;if(y0<.1||y0>L-.4)continue;var y1=y0-.3,y2=y0+.3,gr=g.createLinearGradient(0,Y(f(1+y1)[1]),0,Y(f(1+y2)[1])),ga=.12+.34*rnd()*lit(u);gr.addColorStop(0,'rgba(214,156,108,0)');gr.addColorStop(.5,'rgba(214,156,108,'+ga+')');gr.addColorStop(1,'rgba(214,156,108,0)');g.strokeStyle=gr;g.lineWidth=1.6+rnd()*2.4;g.beginPath();for(k=0;k<=12;k++){var yy=y1+.6*k/12;p=f(1+yy);g[k?'lineTo':'moveTo'](X(p[0]+M.sin(yy*3.7+ph+u*2.2)*amp*(1+.5*M.sin(u*9))),Y(p[1]))}g.stroke()}}
function line(){var y=Y(.02-(CUT*.244-.12));g.save();g.strokeStyle='#fff6e8';g.lineWidth=4;g.setLineDash([14,10]);g.beginPath();g.moveTo(X(-1.75),y);g.lineTo(X(1.75),y);g.stroke();g.setLineDash([]);g.fillStyle='#fff6e8';g.beginPath();g.roundRect?g.roundRect(X(1.24),y-29,128,58,29):g.rect(X(1.24),y-29,128,58);g.fill();g.fillStyle='#21103a';g.font='600 32px '+getComputedStyle(document.body).fontFamily;g.textAlign='center';g.textBaseline='middle';g.fillText(CUT+' in',X(1.24)+64,y+2);g.restore()}
var MEN={corn:1,viking:1,locs:1};
function paint(){var w=cv.clientWidth,r=M.min(2,window.devicePixelRatio||1),W=M.round(w*r);if(!W)return;if(cv.width!==W){cv.width=W;cv.height=M.round(W*1.43)}g.setTransform(W/1000,0,0,W/1000,0,0);g.clearRect(0,0,1000,1430);seed=77;var k=K[cur],m=MEN[k]?1:0;P.forEach(function(p){p.style.display=+p.dataset.q1rb===m?'':'none'});(ST[k]||ST.singles)()}
function set(i){cur=i;B.forEach(function(b,j){b.setAttribute('aria-pressed',i===j)});D.forEach(function(x){x.hidden=+x.dataset.q1d!==i});paint()}
B.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});
var sl=R.querySelector('[data-in]'),ot=R.querySelector('[data-io]'),pr=R.querySelector('[data-ip]'),bb=R.querySelector('[data-ib]'),wait=0;if(sl)sl.addEventListener('input',function(){len=+sl.value;ot.textContent=len+' inches';var hi=len>CUT;pr.textContent=hi?"Longer than 12 inches, from $375.":"Up to 12 inches long, from $275.";bb.textContent=hi?"from $375":"from $275";if(!wait)wait=requestAnimationFrame(function(){wait=0;paint()})});
set(0);document.fonts&&document.fonts.ready.then(paint);var to;addEventListener('resize',function(){clearTimeout(to);to=setTimeout(paint,150)})})();