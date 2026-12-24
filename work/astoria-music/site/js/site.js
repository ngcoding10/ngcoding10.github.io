window.HOURS = [null,null,[["11:00","18:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","18:00"]]];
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
(function(){var v=document.querySelector('.bz');if(v){var AC=null,F=[[130.81,261.63],[174.61,349.23],[220,220.7],[293.66,294.5]],G=v.querySelectorAll('.st'),last=null;
function pluck(c){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();F[c].forEach(function(fr,k){var sr=AC.sampleRate,n=Math.round(sr/fr),len=Math.floor(sr*1.7),b=AC.createBuffer(1,len,sr),o=b.getChannelData(0),q=new Float32Array(n),i,p=0;for(i=0;i<n;i++)q[i]=(Math.random()*2-1)*(i%7<4?1:.6);for(i=0;i<len;i++){var a=q[p],z=q[(p+1)%n];o[i]=a;q[p]=(a*.52+z*.48)*.9965;p=(p+1)%n}var s=AC.createBufferSource(),g=AC.createGain(),h=AC.createBiquadFilter();h.type='highpass';h.frequency.value=150;g.gain.setValueAtTime(.2,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+1.65);s.buffer=b;s.connect(h);h.connect(g);g.connect(AC.destination);s.start(AC.currentTime+k*.012)})}catch(e){}var g=G[c];g.classList.remove('rg');void g.getBoundingClientRect();g.classList.add('rg')}
function pos(e){var p=v.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(v.getScreenCTM().inverse());if(p.x<460||p.x>1262)return null;return (p.y-230)/(1.02+(p.x-449)/813*.78)}
var L=[-15.6,-5.2,5.2,15.6];function mv(e){var y=pos(e);if(y===null){last=null;return}if(last!==null)for(var c=0;c<4;c++)if((last-L[c])*(y-L[c])<0)pluck(c);last=y}
var dn=false;v.addEventListener('pointerdown',function(e){dn=true;last=null;var y=pos(e);if(y!==null){var b=0,m=99;L.forEach(function(q,i){if(Math.abs(q-y)<m){m=Math.abs(q-y);b=i}});if(m<9)pluck(b);last=y}});v.addEventListener('pointermove',function(e){if(dn||(AC&&e.pointerType==='mouse'))mv(e)});window.addEventListener('pointerup',function(){dn=false;last=null});
document.querySelectorAll('[data-pl]').forEach(function(b){b.addEventListener('click',function(){var c=b.dataset.pl;if(c==='all')[0,1,2,3].forEach(function(i){setTimeout(function(){pluck(i)},i*70)});else pluck(+c)})})}
document.querySelectorAll('.ls').forEach(function(l){var D=JSON.parse(l.dataset.ls),I=l.querySelectorAll('[data-i]'),W=l.querySelectorAll('[data-w]'),i=0,w=+W[0].dataset.w,N=['Sundays','Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays'],M=['January','February','March','April','May','June','July','August','September','October','November','December'],now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),y=now.getFullYear(),m=now.getMonth()+1;if(m>11){m=0;y++}
function up(){var n=0,o='',x=new Date(y,m,1);while(x.getMonth()===m){if(x.getDay()===w){n++;o+='<li>'+x.getDate()+'</li>'}x.setDate(x.getDate()+1)}var q=D.list[i];l.querySelector('[data-m]').textContent=M[m]+' has '+n+' '+N[w];l.querySelector('[data-t]').textContent='$'+n*q[0];l.querySelector('ol').innerHTML=o;l.querySelector('[data-r]').textContent='$'+q[0]+' for each '+q[3]+', paid at the start of the month. New students add $'+D.reg+' once.';l.querySelector('.ls__w strong').textContent=q[1].join(' or ');l.querySelector('.ls__w p').textContent=q[2]}
I.forEach(function(b,k){b.addEventListener('click',function(){i=k;I.forEach(function(z){z.setAttribute('aria-pressed',z===b)});up()})});W.forEach(function(b){b.addEventListener('click',function(){w=+b.dataset.w;W.forEach(function(z){z.setAttribute('aria-pressed',z===b)});up()})});up()})})();