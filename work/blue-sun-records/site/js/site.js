window.HOURS = [[["12:00","20:00"]],[["12:00","18:00"]],null,[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]]];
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

(function(){var h=document.querySelector('.hero--su');if(!h||!window.HOURS)return;var H=window.HOURS,N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],s=h.querySelector('.su__s'),o=h.querySelector('.su__o'),r=h.querySelector('input'),b=h.querySelectorAll('[data-su]'),day=null;
function m(t){var p=t.split(':');return p[0]*60+ +p[1]}function ck(v){var a=Math.floor(v/60),q=v%60;return((a+11)%12+1)+(q?':'+('0'+q).slice(-2):'')+(a%24>=12?' PM':' AM')}
var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));if(day===null){day=ny.getDay();var now=ny.getHours()*60+ny.getMinutes(),g=0;while((!H[day]||(g===0&&now>m(H[day][0][1])))&&g<8){day=(day+1)%7;g++}}
function go(){var v=+r.value,x=H[day]&&H[day][0],lo=x?m(x[0]):0,hi=x?m(x[1]):0,a=+r.min,z=+r.max,big,sm,y,p,n;
if(!x){y=-.12;p=.5;n=1;big=N[day]+': closed all day';sm='The sun stays down. '+(H[(day+1)%7]?'It is back up '+N[(day+1)%7]+' at '+ck(m(H[(day+1)%7][0][0]))+'.':'')}
else{p=(v-lo)/(hi-lo);y=Math.sin(Math.max(-.25,Math.min(1.25,p))*Math.PI);n=p<0||p>=1?1:0;y=y>0?.24+y*VMAX():.24+y*.55;big=N[day]+', '+ck(v)+(p<0||p>=1?': closed':': open');var left=hi-v,q=Math.floor(left/60);sm=p<0?'Doors open at '+ck(lo)+'.':p>=1?'Doors closed at '+ck(hi)+'.':q>=2?q+(left%60?' and a half':'')+' hours of digging left.':left>60?'An hour and a half of digging left.':left===60?'One hour left.':'Half an hour left.'}
o.style.setProperty('--p',Math.max(-.2,Math.min(1.2,p)));o.style.setProperty('--y',y);s.style.setProperty('--n',n);s.style.setProperty('--e',x&&!n?Math.max(0,1-Math.sin(p*Math.PI)*1.6):0);r.style.setProperty('--a',(x?(lo-a)/(z-a)*100:50)+'%');r.style.setProperty('--z',(x?(hi-a)/(z-a)*100:50)+'%');h.querySelector('[data-su-b]').textContent=big;h.querySelector('[data-su-s]').textContent=sm;r.setAttribute('aria-valuetext',big);b.forEach(function(k){k.setAttribute('aria-pressed',+k.getAttribute('data-su')===day)})}
function VMAX(){return innerWidth>=960?.46:.265}
b.forEach(function(k){k.addEventListener('click',function(){day=+k.getAttribute('data-su');go()})});r.addEventListener('input',go);addEventListener('resize',go);
var dn=false,dsc=h.querySelector('.su__d');dsc.addEventListener('pointerdown',function(e){dn=true;o.classList.add('drag');dsc.setPointerCapture(e.pointerId);e.preventDefault()});dsc.addEventListener('pointermove',function(e){if(!dn||!H[day])return;var w=s.getBoundingClientRect(),k=innerWidth>=960,l=k?.56:.18,q=k?.34:.64,p=((e.clientX-w.left)/w.width-l)/q,x=H[day][0],lo=m(x[0]),hi=m(x[1]);r.value=Math.round((lo+p*(hi-lo))/30)*30;go()});['pointerup','pointercancel'].forEach(function(n){dsc.addEventListener(n,function(){dn=false;o.classList.remove('drag')})});go()})();
document.querySelectorAll('.sec--pile').forEach(function(s){var J=JSON.parse(s.querySelector('[data-pl-j]').textContent),n=J.start.slice(),v=s.querySelector('[data-pl-v]'),go=s.querySelector('[data-pl-go]');function draw(){var L=[],i,t=n[0]+n[1]+n[2],W=[[270,1],[270,1],[160,1]];n.forEach(function(q,k){for(i=0;i<Math.min(q,90);i++)L.push(k)});var cols=Math.max(1,Math.ceil(L.length/72)),per=72,out='',seed=7;function r(){seed=(seed*16807)%2147483647;return seed/2147483647}
var th=Math.min(8.5,390/Math.min(per,Math.max(1,L.length)));if(th<5.4)th=5.4;var wd=cols>1?.86:1;if(cols>2)wd=.6;for(i=0;i<L.length;i++){var c=Math.floor(i/per),w=W[L[i]][0]*wd,cx=cols===1?260:cols===2?(c?384:136):(90+c*170),y=442-(i%per+1)*th,x=cx-w/2+(r()-.5)*14;out+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(th-.7).toFixed(1)+'" fill="'+J.c[Math.floor(r()*J.c.length)]+'" stroke="#0003" stroke-width=".6"/>'}v.innerHTML=out;
s.querySelectorAll('[data-pl-n]').forEach(function(o,k){o.textContent=n[k]});var say=J.s.map(function(x,k){return n[k]?n[k]+' '+x:''}).filter(Boolean).join(', ');s.querySelector('[data-pl-say]').textContent=t?t+' record'+(t>1?'s':'')+' in the pile':'Nothing in the pile yet';go.href='mailto:'+go.getAttribute('data-to')+'?subject='+encodeURIComponent(go.getAttribute('data-sub'))+'&body='+encodeURIComponent('Hello, I have records to sell.\n\nAbout '+(say||'(how many)')+'\nWhat kind of music: \nWhere they are: \nMy name and phone: ')}
s.querySelectorAll('[data-pl]').forEach(function(b){b.addEventListener('click',function(){var k=+b.getAttribute('data-pl');n[k]=Math.max(0,n[k]+ +b.getAttribute('data-by'));draw()})});draw()});