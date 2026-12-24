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

(function(){var N={"sign":["WESTCHESTER AVE","CARWASH","HOURS"],"bay":"OIL CHANGE","vac":"VAC","day":[7,19],"always":["The wash is open","24 hours, every day"],"dayWord":["Day wash","Vacuum, windows and towel dry"],"nightWord":["Night wash","Outside only, towel dried, from $9"],"gate":{"name":"Oil change","open":"Open until #, no appointment","shut":"Closed now, back at #","hours":[[7,19],[7,21],[7,21],[7,21],[7,21],[7,21],[7,21]]},"marks":[["Now","now"],["Noon",12],["6 PM",18],["4 AM",4]]},h=document.querySelector('[data-an]'),r=document.querySelector('[data-hr]'),o=document.querySelector('[data-ho]'),gate=h.querySelector('[data-gate]'),L=h.querySelectorAll('[data-li]'),mn=document.querySelector('[data-mn]'),g0=-152,A,mode='';
var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),day=ny.getDay(),now=ny.getHours()+ny.getMinutes()/60;
var K=[[0,'#060a22','#131a45','#232c61',1],[4.8,'#0a1030','#1f2a5e','#4a4a86',1],[6.4,'#23346f','#5c5a96','#e58f6c',.55],[8,'#1a5a9c','#2a74b4','#a9cfe6',0],[13,'#0f569b','#1f70b8','#8cc4e8',0],[17,'#1c5290','#3a70ac','#e0bb93',.1],[18.8,'#2a2a6c','#73376f','#f08a4e',.55],[20.3,'#111741','#2b2a66','#5a3a74',.92],[24,'#060a22','#131a45','#232c61',1]];
function hx(c){return[1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}function mx(a,b,t){a=hx(a);b=hx(b);return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')'}
function clk(t){var m=Math.round(t*60)%1440,H=Math.floor(m/60),M=m%60;return(H+11)%12+1+':'+(M<10?'0':'')+M+(H>11?' PM':' AM')}
function hr(t){return t===24||t===0?'midnight':t===12?'noon':(t+11)%12+1+(t%24>11?' PM':' AM')}
function put(i,on,t,l){L[i].classList.toggle('on',on);L[i].firstChild.textContent=t;L[i].lastChild.textContent=l}
function draw(t){var i=0;while(K[i+1][0]<t)i++;var a=K[i],b=K[i+1],q=(t-a[0])/(b[0]-a[0]),n=a[4]+(b[4]-a[4])*q,s=h.style;s.setProperty('--s1',mx(a[1],b[1],q));s.setProperty('--s2',mx(a[2],b[2],q));s.setProperty('--s3',mx(a[3],b[3],q));s.setProperty('--n',n.toFixed(3));
var sun=t>5.6&&t<19.6,u=sun?(t-5.6)/14:((t+24-19.6)%24)/10;s.setProperty('--x',(innerWidth>899?37+u*17:8+u*84).toFixed(1)+'%');s.setProperty('--y',(88-Math.sin(u*Math.PI)*(sun?60:58)).toFixed(1)+'%');s.setProperty('--sun',sun?'#ffe7a0':'#dfe6ff');
var d=t>=N.day[0]&&t<N.day[1],g=N.gate.hours[day],op=g&&t>=g[0]&&t<g[1];s.setProperty('--v',d?1:.15);s.setProperty('--b',op?1:.35);o.textContent=clk(t);
put(0,true,N.always[0],N.always[1]);put(1,true,(d?N.dayWord:N.nightWord)[0],(d?N.dayWord:N.nightWord)[1]);
var nx=day,k;if(!op){if(!g||t>=g[1])for(k=1;k<8;k++){nx=(day+k)%7;if(N.gate.hours[nx])break}}put(2,!!op,N.gate.name,op?N.gate.open.replace('#',hr(g[1])):N.gate.shut.replace('#',hr(N.gate.hours[nx][0])));
var to=op?-152:0;if(to!==g0||!gate.dataset.ok){gate.dataset.ok=1;roll(to)}if((d?'day':'night')!==mode){mode=d?'day':'night';if(mn)mn.dataset.mn=mode}}
function roll(to){cancelAnimationFrame(A);if(matchMedia('(prefers-reduced-motion:reduce)').matches){g0=to;gate.setAttribute('transform','translate(0 '+to+')');return}(function s(){g0+=(to>g0?1:-1)*Math.min(4,Math.abs(to-g0));gate.setAttribute('transform','translate(0 '+g0+')');if(g0!==to)A=requestAnimationFrame(s)})()}
r.addEventListener('input',function(){draw(+r.value)});h.querySelectorAll('[data-hm]').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.hm==='now'?now:+b.dataset.hm;r.value=v;draw(v)})});r.value=now;draw(now);
if(mn)mn.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){mn.dataset.mn=b.dataset.w})});
document.querySelectorAll('[data-o]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('[data-o]').forEach(function(q){q.classList.toggle('on',q===b)});document.querySelectorAll('[data-kind]').forEach(function(l){l.hidden=!!b.dataset.o&&l.dataset.kind!==b.dataset.o})})})})();