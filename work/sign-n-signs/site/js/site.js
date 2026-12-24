window.HOURS = [null,[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","18:00"]]];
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
window.ASK=function(body){document.querySelectorAll('[data-ask]').forEach(function(a){if(a.dataset.ask)a.href='mailto:'+a.dataset.ask+'?subject='+encodeURIComponent(a.dataset.subj)+'&body='+encodeURIComponent(body)})};
(function(){document.querySelectorAll('[data-ah]').forEach(function(r){var i=r.querySelector('[data-ahd]');function up(){if(!i.value)return;var p=i.value.split('-'),now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));now.setHours(0,0,0,0);r.querySelectorAll('[data-ahn]').forEach(function(b){var d=new Date(+p[0],p[1]-1,+p[2]);d.setDate(d.getDate()-b.dataset.ahn);var late=d<now;b.className=late?'late':'';b.textContent=late?'Call first':'by '+d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})})}
var t=new Date();t.setDate(t.getDate()+21);i.value=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);i.addEventListener('input',up);i.addEventListener('change',up);up()})})();
(function(){var s=document.querySelector('[data-hs]');if(s){var J=document.querySelector('[data-lj]').textContent,SP=JSON.parse(J),cur=document.querySelector('.lt [data-l]').dataset.l,S=SP[cur],q=s.querySelectorAll('[data-q]'),G=s.querySelector('[data-hg]'),BU=s.querySelector('[data-bulbs]'),H=document.querySelector('[data-hh]'),drag=null,NS='http://www.w3.org/2000/svg';
function path(){return S.map(function(P){var o='M'+P[0][0]+' '+P[0][1];for(var i=1;i<P.length;i++)o+='C'+P[i-1][4]+' '+P[i-1][5]+' '+P[i][2]+' '+P[i][3]+' '+P[i][0]+' '+P[i][1];return o}).join('')}
function bulbs(){var o='';S.forEach(function(P){for(var i=1;i<P.length;i++){var a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1])*1.12,n=Math.max(2,Math.round(L/46));for(var k=(i>1?1:.5);k<=n-(i===P.length-1?.5:0);k++){var t=k/n,m=1-t,x=m*m*m*a[0]+3*m*m*t*a[4]+3*m*t*t*b[2]+t*t*t*b[0],y=m*m*m*a[1]+3*m*m*t*a[5]+3*m*t*t*b[3]+t*t*t*b[1];o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="30" fill="#ffd21a" opacity=".28"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="13" fill="#fff3b8" stroke="#ffb81a" stroke-width="3"/>'}}});BU.innerHTML=s.dataset.look==='lit'?o:''}
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
function handles(){G.innerHTML='';S.forEach(function(P,pi){P.forEach(function(p,i){[[2,3],[4,5]].forEach(function(h){if(p[h[0]]===p[0]&&p[h[1]]===p[1])return;if(pi&&!i)return;el('path',{'data-ln':pi+','+i+','+h[0],stroke:'#d8201f','stroke-width':3.500,fill:'none'},G)});});P.forEach(function(p,i){[[2,3],[4,5],[0,1]].forEach(function(h){if(h[0]&&p[h[0]]===p[0]&&p[h[1]]===p[1])return;if(pi&&!i)return;var g=el('g',{'data-h':pi+','+i+','+h[0],tabindex:0,role:'button','aria-label':h[0]?'Curve handle':'Point'},G);el('circle',{r:44,fill:'transparent'},g);if(h[0])el('circle',{r:12,fill:'#d8201f',stroke:'#fff','stroke-width':4,'class':'kn'},g);else el('path',{d:'M-13 -13H13V13H-13Z',fill:'#fff',stroke:'#d8201f','stroke-width':6,'class':'kn'},g)})})})}
function draw(){var d=path();q.forEach(function(p){p.setAttribute('d',d)});bulbs();G.querySelectorAll('[data-h]').forEach(function(g){var a=g.dataset.h.split(','),p=S[a[0]][a[1]];g.setAttribute('transform','translate('+p[+a[2]]+' '+p[+a[2]+1]+')')});G.querySelectorAll('[data-ln]').forEach(function(g){var a=g.dataset.ln.split(','),p=S[a[0]][a[1]];g.setAttribute('d','M'+p[0]+' '+p[1]+'L'+p[+a[2]]+' '+p[+a[2]+1])})}
function move(id,x,y){var a=id.split(',').map(Number),p=S[a[0]][a[1]],k=a[2];x=Math.max(150,Math.min(820,x));y=Math.max(60,Math.min(780,y));if(k===0){var dx=x-p[0],dy=y-p[1];for(var i=0;i<6;i+=2){p[i]+=dx;p[i+1]+=dy}if(S[1]&&a[0]===0&&a[1]===3){var r=S[1][0];for(i=0;i<6;i+=2){r[i]+=dx;r[i+1]+=dy}}}else{p[k]=x;p[k+1]=y;var o=k===2?4:2,l=Math.hypot(p[o]-p[0],p[o+1]-p[1]),m=Math.hypot(x-p[0],y-p[1])||1;if(l&&cur!=='N'&&!(cur==='R'&&a[1]===1)&&!(cur==='G'&&a[1]===5)){p[o]=p[0]-(x-p[0])/m*l;p[o+1]=p[1]-(y-p[1])/m*l}}draw()}
function at(e){var m=s.getScreenCTM().inverse(),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m)}
G.addEventListener('pointerdown',function(e){var g=e.target.closest('[data-h]');if(!g)return;drag=g.dataset.h;G.setPointerCapture(e.pointerId);e.preventDefault()});G.addEventListener('pointermove',function(e){if(drag){var p=at(e);move(drag,p.x,p.y)}});['pointerup','pointercancel'].forEach(function(n){G.addEventListener(n,function(){drag=null})});
G.addEventListener('keydown',function(e){var g=e.target.closest('[data-h]'),k={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key];if(!g||!k)return;e.preventDefault();var a=g.dataset.h.split(','),p=S[a[0]][a[1]];move(g.dataset.h,p[+a[2]]+k[0],p[+a[2]+1]+k[1])});
var B=document.querySelectorAll('.lt [data-l]');B.forEach(function(b){b.addEventListener('click',function(){if(b.dataset.l){cur=b.dataset.l;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}S=JSON.parse(J)[cur];handles();draw()})});
var L=document.querySelectorAll('.hdc [data-k]');L.forEach(function(b){b.addEventListener('click',function(){L.forEach(function(x){x.setAttribute('aria-pressed',x===b)});s.dataset.look=b.dataset.k;H.classList.toggle('nite',b.dataset.k==='lit');draw()})});handles();draw()}
var y=document.querySelector('[data-sy]');if(y){var B2=y.querySelectorAll('[data-s]'),I=y.querySelector('[data-sw]'),n=0;function up(){var t=I.value.toUpperCase();y.querySelectorAll('[data-sg]').forEach(function(g,i){g.style.display=i===n?'':'none';if(i!==n)return;var w=g.querySelector('[data-w]'),m=+w.dataset.max,f=+w.dataset.fs;w.textContent=t;w.setAttribute('font-size',f);var l=w.getComputedTextLength();if(l>m)w.setAttribute('font-size',(f*m/l).toFixed(1))});window.ASK('Hello,\n\nI would like a quote for a sign.\nKind: '+B2[n].textContent+'\nIt should say: '+I.value+'\nSize:\nWhere it goes:\n\nThank you')}
B2.forEach(function(b,i){b.addEventListener('click',function(){B2.forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(I.value===B2[n].dataset.say||!I.value)I.value=b.dataset.say;n=i;up()})});I.addEventListener('input',up);if(document.fonts)document.fonts.ready.then(up);up()}})();