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
(function(){var R=document.querySelector('[data-cs-r]'),a=document.querySelector('[data-cs-a]'),b=document.querySelector('[data-cs-b]'),me=document.querySelector('[data-cb-me]'),w=document.querySelector('.cb__w'),S={"from":66,"to":81,"a":73,"b":74,"start":79,"ave":"Lex","down":"down","up":"up"},G=100.0;
function ord(k){var t=k%100;return k+(t>10&&t<14?'th':['th','st','nd','rd'][k%10]||'th')}
function say(){var s=+R.value,n,t;if(s===S.b||s===S.a)t='You are on the corner. It is just '+(s===S.b?'below you, before ':'above you, before ')+ord(s===S.b?S.a:S.b)+'.';else{n=s>S.b?s-S.b:S.a-s;t='Walk '+n+(n===1?' block ':' blocks ')+(s>S.b?S.down:S.up)+' on '+S.ave+', then look just past '+ord(s>S.b?S.b:S.a)+'.'}
a.textContent=ord(s)+' Street';b.textContent=t;R.setAttribute('aria-valuetext',ord(s)+' Street. '+t);var x=(s-S.from+.5)*G;me.setAttribute('transform','translate('+x+' 0)');document.querySelectorAll('[data-cs]').forEach(function(e){e.style.opacity=+e.dataset.cs===s?1:''});
if(innerWidth<900){var vw=document.documentElement.clientWidth,W=vw*1.72,m=Math.max(-(W-vw),Math.min(0,vw/2-((x+((S.a+.5-S.from+.5)*G))/2)/1600*W));w.style.setProperty('--cbx',m+'px');redraw()}else w.style.removeProperty('--cbx')}
var cv=document.querySelector('[data-cb-h]'),C={"base":"#5a2f1a","dark":"#2a130b","light":"#a4683a","bright":"#dca866"},T=[["Single process","single","One color from roots to ends. The studio also does it without ammonia."],["Glaze","glaze","A sheer coat over your color, for shine and tone."],["Highlights","highlights","Lighter pieces woven through, half a head or all of it."],["Balayage","balayage","Lightener painted on by hand, so it grows out softly."],["Ombré","ombre","Darker at the root, fading lighter toward the ends."],["Lowlights","lowlights","Darker pieces put back in, for depth."]],on=3,hx=function(h){h=h.slice(1);return[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)})},Q={};Object.keys(C).forEach(function(k){Q[k]=hx(C[k])});
function mx(p,q,t){return'rgb('+p.map(function(v,i){return Math.round(v+(q[i]-v)*t)}).join(',')+')'}
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function redraw(){var d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;var g=cv.getContext('2d');g.scale(d,d);var k=T[on][1],r=rnd(77),step=.7,N=Math.ceil((W+80)/step);g.fillStyle=C.dark;g.fillRect(0,0,W,H);
for(var p=0;p<2;p++)for(var i=0;i<N;i++){var x=-40+i*step+(r()-.5)*4,z=Math.max(0,Math.min(1,.5+.26*Math.sin(x*.083+Math.sin(x*.019)*2)+.16*Math.sin(x*.31+1)+(r()-.5)*.42)),lk=Math.sin(x*.021)+.6*Math.sin(x*.047+1.3),str=Math.sin(x*.16)*.5+.5,t=z*.55+.12*lk,c0=Q.dark,c1=Q.base,A,B,D;
if(k==='single'){A=mx(Q.dark,Q.base,.35+z*.7);B=mx(Q.base,Q.light,z*.5);D=mx(Q.dark,Q.base,.5+z*.5)}
if(k==='glaze'){A=mx(Q.base,Q.light,z*.45);B=mx(Q.light,[255,240,220],.12+z*.5);D=mx(Q.base,Q.light,z*.5)}
if(k==='highlights'){var h=(Math.floor(x/13)%2===0)&&z>.22;A=h?mx(Q.light,Q.bright,.4+z*.6):mx(Q.dark,Q.base,.4+z*.6);B=h?mx(Q.bright,[255,240,214],z*.5):mx(Q.base,Q.light,z*.35);D=h?mx(Q.light,Q.bright,z):mx(Q.dark,Q.base,.5+z*.5)}
if(k==='lowlights'){var h2=(Math.floor(x/17)%2===0)&&z>.18;A=h2?mx(Q.dark,Q.base,z*.4):mx(Q.base,Q.light,.3+z*.6);B=h2?mx(Q.dark,Q.base,.2+z*.4):mx(Q.light,Q.bright,z*.7);D=h2?mx(Q.dark,Q.base,z*.4):mx(Q.base,Q.light,.4+z*.6)}
if(k==='balayage'){A=mx(Q.dark,Q.base,.3+z*.6);B=str>.42?mx(Q.light,Q.bright,z):mx(Q.base,Q.light,z*.5);D=str>.3?mx(Q.bright,[255,236,206],z*.7):mx(Q.light,Q.bright,z*.6)}
if(k==='ombre'){A=mx(Q.dark,Q.base,z*.5);B=mx(Q.base,Q.light,.3+z*.5);D=mx(Q.bright,[255,238,210],.2+z*.6)}
var gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,A);gr.addColorStop(k==='ombre'?.3:.12,A);gr.addColorStop(k==='balayage'?.6:.5,B);gr.addColorStop(1,D);g.strokeStyle=gr;g.globalAlpha=p?.55:.95;g.lineWidth=p?.5:1.25;var wv=(W<900?17:26)+7*lk,ph=x*(W<900?.011:.0062)+.5*Math.sin(x*.013);
g.beginPath();g.moveTo(x,-4);var j1=(r()-.5)*7,q,e;for(q=1;q<=16;q++){e=q/16;var en=Math.pow(Math.max(0,(e-.2)/.8),1.35)*(2.7-e*.5);g.lineTo(x+wv*en*Math.sin(ph+e*4.6)+j1*e*e*2,H*e+4)}g.stroke()}
g.globalAlpha=1;var sh=g.createLinearGradient(0,0,0,H);sh.addColorStop(0,'rgba(255,235,210,.0)');sh.addColorStop(.66,'rgba(255,235,210,0)');sh.addColorStop(.77,'rgba(255,240,220,'+(k==='glaze'?.38:.2)+')');sh.addColorStop(.88,'rgba(255,235,210,0)');sh.addColorStop(1,'rgba(20,6,0,.25)');g.fillStyle=sh;g.fillRect(0,0,W,H)}
var B=[].slice.call(document.querySelectorAll('[data-tn]')),L=document.querySelector('[data-tn-l]');B.forEach(function(x,i){x.addEventListener('click',function(){on=i;B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});L.textContent=T[i][2];redraw()})});
R.addEventListener('input',say);say();redraw();var tm,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(tm);tm=setTimeout(function(){say();redraw()},150)})})();