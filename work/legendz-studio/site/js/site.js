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

(function(){var c=document.querySelector('[data-head]');if(!c||!c.getContext)return;var x=c.getContext('2d'),W=900,H=1080,S=Math.min(2,window.devicePixelRatio||1);c.width=W*S;c.height=H*S;
var hx=function(h){return [1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})},mix=function(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})},css=function(a,o){return 'rgba('+a.join(',')+','+(o==null?1:o)+')'};
var sk=hx(c.dataset.skin),hr=hx(c.dataset.hair),lt=mix(sk,[255,214,170],.42),dk=mix(sk,[20,6,2],.62);
var skull=new Path2D('M450 92C598 92 706 196 708 356C709 452 690 520 664 588C640 650 622 676 610 712H290C278 676 260 650 236 588C210 520 191 452 192 356C194 196 302 92 450 92Z');
var neck=new Path2D('M286 640C292 720 288 790 262 842C330 900 570 900 638 842C612 790 608 720 614 640Z');
var earL='M206 430C176 396 146 402 142 446C138 492 156 546 180 562C200 574 214 556 214 530Z',earR='M694 430C724 396 754 402 758 446C762 492 744 546 720 562C700 574 686 556 686 530Z';
var D={none:[],lines:['M176 470C300 408 420 432 520 500C600 552 660 548 730 500','M176 516C300 456 416 482 512 550C596 604 664 598 730 548'],
swirl:['M170 548C250 470 330 420 424 436C520 452 556 540 500 590C456 628 392 596 404 546C412 512 456 510 466 540','M196 612C290 560 330 640 420 664C540 694 640 620 736 470','M432 436C500 372 600 352 724 388'],
bolt:['M176 520L300 452L342 540L452 446L506 552L604 450L650 540L728 470','M176 566L300 498L342 586L452 492L506 598L604 496L650 586L728 516']};
function rnd(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function draw(){var g=+c.dataset.g,cut=c.dataset.c,r=rnd(7);x.setTransform(S,0,0,S,0,0);x.clearRect(0,0,W,H);
var sg=x.createLinearGradient(190,0,710,0);sg.addColorStop(0,css(mix(sk,lt,.5)));sg.addColorStop(.35,css(sk));sg.addColorStop(1,css(dk));
[earL,earR].forEach(function(p,i){var P=new Path2D(p);x.fillStyle=css(i?mix(sk,dk,.55):mix(sk,lt,.18));x.fill(P);x.lineWidth=7;x.strokeStyle=css(dk,.55);x.save();x.clip(P);x.stroke(P);x.restore();x.strokeStyle=css(dk,.5);x.lineWidth=5;x.beginPath();if(i){x.moveTo(736,436);x.bezierCurveTo(748,476,738,520,718,540)}else{x.moveTo(164,436);x.bezierCurveTo(152,476,162,520,182,540)}x.stroke()});
x.fillStyle=sg;x.fill(neck);var ng=x.createLinearGradient(0,640,0,860);ng.addColorStop(0,css(dk,.55));ng.addColorStop(.4,css(dk,.08));ng.addColorStop(1,css(dk,.5));x.fillStyle=ng;x.fill(neck);
[414,486].forEach(function(q){var l=x.createLinearGradient(q-26,0,q+26,0);l.addColorStop(0,css(dk,0));l.addColorStop(.5,css(dk,.3));l.addColorStop(1,css(dk,0));x.fillStyle=l;x.fillRect(q-26,690,52,150)});
x.fillStyle=sg;x.fill(skull);
var edge=function(px){var q=Math.abs(px-450)/258;return 676-Math.pow(q,2.4)*70},top=[455,400,350,300,235][g],base=[0,.34,.62,.82,1][g];
var den=function(px,py){var e=edge(px),t0=top+Math.pow(Math.abs(px-450)/258,2)*-60;if(py>e)return 0;if(py<t0)return 1;var t=(py-t0)/(e-t0);var v=(1-t);v=v*v*(3-2*v);return Math.max(v,base*(1-Math.max(0,(py-(e-60))/60)*(g?.75:0)))*(py>e-8?.5:1)};
x.save();x.clip(skull);
for(var yy=90;yy<700;yy+=5)for(var xx=188;xx<714;xx+=6){var dn=den(xx+3,yy+2);if(dn>.02){x.fillStyle=css(hr,Math.min(.96,dn*.9));x.fillRect(xx,yy,6.6,5.6)}}
var cx=462,cy=236;for(var i=0;i<21000;i++){var px=188+r()*524,py=88+r()*612,q=den(px,py);if(r()>q*1.05+.02||q===0)continue;var a=Math.atan2(py-cy,px-cx)+.62+Math.sin(Math.hypot(px-cx,py-cy)/21)*.42,l=(3.5+r()*6)*(.5+q*.7),lit=Math.max(0,1-Math.hypot(px-350,py-250)/330),o=r();
x.strokeStyle=o<.3+.3*lit?css(mix(hr,[150,122,104],.22+.42*lit*r()),.75):css(mix(hr,[0,0,0],.4),.8);x.lineWidth=1.1+r()*1.3;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a+.5)*l*.6,py+Math.sin(a+.5)*l*.6,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
x.lineCap='round';x.lineJoin='round';(D[cut]||[]).forEach(function(p,k){var P=new Path2D(p),w=cut==='swirl'?(k===0?15:11):12;x.strokeStyle=css(mix(sk,[0,0,0],.62),.9);x.lineWidth=w+5;x.stroke(P);x.strokeStyle=sg;x.lineWidth=w;x.stroke(P);x.strokeStyle=css(lt,.4);x.lineWidth=2.4;x.save();x.translate(-1.5,-w*.26);x.stroke(P);x.restore()});
var sh=x.createRadialGradient(350,250,60,450,380,430);sh.addColorStop(0,'rgba(255,226,190,.2)');sh.addColorStop(.35,'rgba(255,226,190,.04)');sh.addColorStop(.7,'rgba(0,0,0,.14)');sh.addColorStop(1,'rgba(0,0,0,.66)');x.fillStyle=sh;x.fillRect(150,60,600,680);x.restore();
var cape=new Path2D('M246 822C330 884 570 884 654 822C730 872 846 904 900 960V1080H0V960C54 904 170 872 246 822Z'),cg=x.createLinearGradient(0,820,0,1080);cg.addColorStop(0,'#f4c21b');cg.addColorStop(1,'#b8860b');x.fillStyle=cg;x.fill(cape);x.strokeStyle='rgba(70,45,0,.45)';x.lineWidth=3;[[300,872,210,1080],[380,884,340,1080],[520,884,560,1080],[600,872,690,1080],[190,872,80,1080],[710,872,820,1080]].forEach(function(l){x.beginPath();x.moveTo(l[0],l[1]);x.quadraticCurveTo(l[0]+(l[2]-l[0])*.2,980,l[2],l[3]);x.stroke()});
x.strokeStyle='#fff3c4';x.lineWidth=13;x.beginPath();x.moveTo(244,820);x.bezierCurveTo(330,884,570,884,656,820);x.stroke()}
draw();document.querySelectorAll('.dial input').forEach(function(i){i.addEventListener('change',function(){c.dataset[i.name==='g'?'g':'c']=i.value;draw()})})})();