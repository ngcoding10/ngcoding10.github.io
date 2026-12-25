window.HOURS = [null,[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["10:00","16:00"]]];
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

(function(){var w=document.querySelector('.q1e__l');if(!w)return;var X=[592,656,720,784,848],$=function(i){return document.getElementById('q1e'+i)},key=$('Key'),blade=$('Blade'),bow=$('Bow'),bolt=$('Bolt'),line=$('Line'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,
bs=[].slice.call(document.querySelectorAll('.q1e__b button')),D=bs.map(function(b){return JSON.parse(b.dataset.k)}),tb=document.querySelector('.q1e__t b'),tp=document.querySelector('.q1e__t p'),ta=document.querySelector('.q1e__t a');
// how deep each key is cut under each pin; the pins in the lock are made to match
var CUT={home:[330,350,322,344,336],shop:[346,324,352,330,322],car:[326,340,350,332,346],copy:[330,350,322,344,336]},TOP=314,LOW=386,TIP=884,cur='home',C=CUT.home;
var BOW={home:'<path fill="url(#q1eB)" fill-rule="evenodd" d="M398 268a92 92 0 1 0 58 156h40V296h-40a92 92 0 0 0-58-28ZM336 326a34 34 0 1 1 0 68 34 34 0 0 1 0-68Z"/><path fill="none" stroke="#fff3c6" stroke-width="4" d="M306 330a72 72 0 0 1 88-46"/><path fill="none" stroke="#7a5215" stroke-width="3" opacity=".7" d="M432 300a78 78 0 0 1 0 120"/>',
shop:'<path fill="url(#q1eT)" fill-rule="evenodd" d="M300 276h140l26 24h30v120h-30l-26 24H300l-28-28V304ZM322 326a34 34 0 1 1 0 68 34 34 0 0 1 0-68Z"/><path fill="none" stroke="#fff" stroke-width="4" d="M280 308l24-24h132"/><path fill="none" stroke="#535c61" stroke-width="3" opacity=".6" d="M300 432h136"/>',
car:'<path fill="url(#q1eK)" d="M284 262H436c30 0 46 26 46 98s-16 98-46 98H284c-30 0-44-34-44-98s14-98 44-98Z"/><path fill="url(#q1eT)" d="M478 300h20v120h-20z"/><path fill="none" stroke="#7d878c" stroke-width="3" d="M258 312c6-26 14-38 30-38H432"/><circle cx="274" cy="360" r="15" fill="#0f4433" stroke="#5d666b" stroke-width="4"/><g fill="#3a4246" stroke="#59646a" stroke-width="2"><rect x="312" y="288" width="56" height="62" rx="14"/><rect x="312" y="370" width="56" height="62" rx="14"/></g><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M331 318v-6a9 9 0 0 1 18 0v6M328 319h24v15h-24zM331 398v-10a9 9 0 0 1 17-4M328 399h24v15h-24z"/></g><g><rect x="396" y="336" width="56" height="48" rx="5" fill="#f6c94f"/><path stroke="#5a390a" stroke-width="4" d="M408 336v-10M424 336v-10M440 336v-10M408 394v-10M424 394v-10M440 394v-10"/><rect x="408" y="348" width="32" height="24" rx="2" fill="#a9761f"/></g>',
copy:'<path fill="#c23a2c" fill-rule="evenodd" d="M398 268a92 92 0 1 0 58 156h40V296h-40a92 92 0 0 0-58-28ZM336 326a34 34 0 1 1 0 68 34 34 0 0 1 0-68Z"/><path fill="none" stroke="#ff9d8d" stroke-width="5" d="M306 330a72 72 0 0 1 88-46"/>'};
function prof(x){ // top edge of the blade at x (key fully in)
 if(x>TIP)return 999;var y=TOP,i;if(x>TIP-26)y=Math.max(y,TOP+(x-TIP+26)*1.9+10);for(i=0;i<5;i++){var d=Math.abs(x-X[i])-8;if(d<0)d=0;y=Math.max(y,C[i]-d*1.05)}return y}
function cut(){var p='M494 '+TOP,x;for(x=500;x<=TIP;x+=3)p+='L'+x+' '+prof(x).toFixed(1);p+='L'+TIP+' '+(LOW-14)+'L'+(TIP-18)+' '+LOW+'H494Z';var m=cur==='home'?'url(#q1eB)':'url(#q1eT)';blade.innerHTML='<path fill="'+m+'" d="'+p+'"/><path stroke="#2c1d06" stroke-width="7" opacity=".42" d="M500 368H'+(TIP-26)+'"/><path stroke="#fff" stroke-width="2.5" opacity=".6" d="M500 373H'+(TIP-24)+'"/>';bow.innerHTML=BOW[cur];
 for(var i=0;i<5;i++){var L=C[i]-250,x0=X[i];$('kp'+i).innerHTML='<path fill="url(#q1eC)" d="M'+(x0-15)+' 0h30v'+(L-13)+'l-10 13h-10l-10-13z"/><path stroke="#5a390a" stroke-width="2" opacity=".55" d="M'+(x0-15)+' '+(L-13)+'h30"/>'}}
var pos=0,turn=1;
function draw(){var sh=-(1-pos)*404,ok=1,i;key.setAttribute('transform','translate('+sh.toFixed(1)+' 0)');for(i=0;i<5;i++){var x=X[i]-sh,tip=374;for(var q=-5;q<=5;q+=5){var y=x+q>494?prof(x+q):TOP;if(y<tip)tip=y}var top=tip-(C[i]-250);if(Math.abs(top-250)>1.2)ok=0;$('kp'+i).setAttribute('transform','translate(0 '+top.toFixed(1)+')');$('dp'+i).setAttribute('transform','translate(0 '+(top-62).toFixed(1)+')');var a=66,b=top-62,n=9,p='';for(var k=0;k<n;k++){var y0=a+(b-a)*k/n,y1=a+(b-a)*(k+1)/n;p+='M'+(X[i]-13)+' '+y1.toFixed(1)+'L'+(X[i]+13)+' '+((y0+y1)/2).toFixed(1)}$('sp'+i).innerHTML='<path stroke="#4a5358" stroke-width="3" d="'+p.replace(/M(\d+) ([\d.]+)L(\d+) ([\d.]+)/g,function(m,p1,p2,p3,p4){return'M'+p1+' '+(p2-(b-a)/n)+'L'+p3+' '+p4})+'"/><path stroke="#e6ecee" stroke-width="5.5" stroke-linecap="round" d="'+p+'"/>'}
 var t=ok?turn:0;line.setAttribute('stroke',ok?'#f8ffd0':'#5a390a');line.setAttribute('opacity',ok?1:.7);bow.setAttribute('transform','translate(0 360) scale(1 '+(1-.72*Math.sin(Math.PI*t)).toFixed(3)+') translate(0 -360)');bolt.setAttribute('transform','translate('+(-74*t).toFixed(1)+' 0)')}
var raf=0;function run(from){cancelAnimationFrame(raf);if(still){pos=1;turn=1;draw();return}var t0=performance.now();turn=0;(function f(t){var e=(t-t0)/1000,a=Math.max(0,Math.min(1,e/.95)),b=Math.max(0,Math.min(1,(e-1.1)/.6));pos=from+(1-from)*(a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2);turn=b*b*(3-2*b);draw();if(b<1)raf=requestAnimationFrame(f)})(t0)}
function pick(i){var k=D[i];bs.forEach(function(b,j){b.setAttribute('aria-pressed',i===j)});cur=k.k;C=CUT[cur];cut();tb.textContent=k.t;tp.textContent=k.d;ta.hidden=!k.href;if(k.href){ta.href=k.href;ta.textContent=k.l}run(0)}
bs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});cut();pos=1;turn=1;draw();if(!still)run(0);
var held=null;w.addEventListener('pointerdown',function(e){if(!key.contains(e.target))return;held=[e.clientX,pos];cancelAnimationFrame(raf);turn=0;draw();w.setPointerCapture(e.pointerId);e.preventDefault()});w.addEventListener('pointermove',function(e){if(!held)return;pos=Math.max(0,Math.min(1,held[1]+(e.clientX-held[0])/(404*w.getBoundingClientRect().width/1000)));draw()});['pointerup','pointercancel'].forEach(function(n){w.addEventListener(n,function(){if(!held)return;held=null;run(pos)})})})();
(function(){var r=document.querySelector('[data-day]');if(!r)return;var C=JSON.parse(r.dataset.day),now;try{now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}))}catch(e){now=new Date()}var h=now.getHours()+now.getMinutes()/60,c=C[now.getDay()],f=function(x){return(x%12||12)+(x<12?' AM':' PM')},box=r.querySelector('[data-r]'),pc=function(x){return(.6+x/24*98.8)+'%'};r.querySelector('[data-c]').textContent=c?f(c[0])+' to '+f(c[1]):'Closed today';box.innerHTML=(c?'<u style="left:'+pc(c[0])+';width:'+(c[1]-c[0])/24*98.8+'%"></u>':'')+'<s style="left:'+pc(h)+'"></s>';var n=r.querySelector('[data-n]');n.hidden=false;n.style.left=pc(h)})();