window.HOURS = [[["11:00","18:00"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]],[["11:00","20:00"]]];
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
(function(){var B=document.querySelector('[data-pedal]');if(!B)return;var P=[].slice.call(B.querySelectorAll('.pd__l path')),m=B.querySelector('[data-mach]'),k=B.querySelector('.pd__p'),t=B.querySelector('.pd__t'),sb=B.querySelector('.pd__s'),SAY=["Hold the pedal down. The machine does the rest.","Lifted. Press again and it picks up where it stopped.","That’s the last line, and the shading. Press for a new sheet."],L=P.map(function(p){return p.getTotalLength()}),A=[],T=0,at=0,on=false,raf=0,last=0,snd=true,ac=null,g=null,os=[];L.forEach(function(l){A.push(T);T+=l});P.forEach(function(p,i){p.style.strokeDasharray=L[i]+' '+(L[i]+9)});var cur=0;
function put(v){at=Math.max(0,Math.min(T,v));for(var i=0;i<P.length;i++){var r=at-A[i];P[i].style.strokeDashoffset=r<=0?L[i]+4:r>=L[i]?0:L[i]-r;if(r>0)cur=i}var q=P[cur].getPointAtLength(Math.max(0,at-A[cur]));return q}
function mach(q,up){m.setAttribute('transform','translate('+(q.x+(up?9:0)).toFixed(1)+' '+(q.y-(up?13:0)).toFixed(1)+')')}
function buzz(o){if(!snd)return;try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;ac=new C();g=ac.createGain();g.gain.value=0;var f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=950;f.connect(g);g.connect(ac.destination);[[118,'sawtooth',.5],[59,'square',.35],[236,'sawtooth',.12]].forEach(function(z){var x=ac.createOscillator(),y=ac.createGain();x.type=z[1];x.frequency.value=z[0];y.gain.value=z[2];x.connect(y);y.connect(f);x.start();os.push([x,z[0]])})}ac.resume();var n=ac.currentTime;os.forEach(function(z){z[0].frequency.cancelScheduledValues(n);z[0].frequency.setValueAtTime(z[1]*.7,n);z[0].frequency.linearRampToValueAtTime(z[1],n+.16)});g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(o?.1:0,n,.02)}catch(e){}}
function off(){if(!on)return;on=false;cancelAnimationFrame(raf);B.classList.remove('on');buzz(false);if(at<T){mach(P[cur].getPointAtLength(Math.max(0,at-A[cur])),1);t.textContent=SAY[1]}}
function fin(){off();B.classList.add('done');mach({x:548,y:372},1);t.textContent=SAY[2]}
function run(n){if(!on)return;var dt=Math.min(50,n-last);last=n;var q=put(at+dt*1.150);mach(q,0);if(at>=T)return fin();raf=requestAnimationFrame(run)}
function go(){if(on)return;if(at>=T){B.classList.remove('done');put(0)}on=true;B.classList.add('on');buzz(true);last=performance.now();raf=requestAnimationFrame(run)}
k.addEventListener('pointerdown',function(e){e.preventDefault();try{k.setPointerCapture(e.pointerId)}catch(_){}go()});['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(n){k.addEventListener(n,off)});k.addEventListener('contextmenu',function(e){e.preventDefault()});k.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();go()}});k.addEventListener('keyup',off);document.addEventListener('visibilitychange',off);
sb.addEventListener('click',function(){snd=!snd;sb.setAttribute('aria-pressed',snd);sb.textContent=snd?'Sound is on':'Sound is off'});var v=T*(+B.dataset.start),q=put(v),n=0;while(n++<400&&(q.x<230||q.x>400||q.y<330||q.y>500)&&v<T*.8){v+=T/600;q=put(v)}mach(q,1)})();
document.querySelectorAll('[data-pick]').forEach(function(r){var s=r.querySelector('[data-say]'),a=r.querySelector('[data-go]'),empty=s.textContent;function j(l){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1]}function up(){var o={};r.querySelectorAll('button[aria-pressed=true]').forEach(function(b){(o[b.dataset.k]=o[b.dataset.k]||[]).push(b.textContent.toLowerCase())});var w=[];if(o.tattoo)w.push('a tattoo ('+j(o.tattoo)+')');if(o.piercing)w.push((o.piercing.length>1?'piercings (':'a piercing (')+j(o.piercing)+')');var x=w.length?'I’d like '+w.join(' and ')+'.':'';s.textContent=x||empty;a.href='mailto:'+r.dataset.mail+'?subject='+encodeURIComponent(r.dataset.subject)+'&body='+encodeURIComponent((x||'I’d like to ask about ')+'\n\nWhere on the body: \nHow big: \nDays that suit me: \nMy name and number: ')}r.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');up()})});up()});