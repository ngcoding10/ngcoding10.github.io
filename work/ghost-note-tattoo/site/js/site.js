window.HOURS = [[["12:00","20:00"]],[["12:00","20:00"]],null,[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]]];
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
(function(){var B=document.querySelector('[data-ghost]');if(!B)return;var G=[1,3,6,7,9,10,11,14,15],SAY=["No ghost notes. Every line is there, and the fish has gone flat.","# ghost notes in the bar, and that much of the shading.","All nine quiet marks are in. They are the shading on the fish."],on={},A=null,tm=0,st=0,play=B.querySelector('[data-play]'),all=B.querySelector('[data-all]'),z=B.querySelector('.gn__z'),t=B.querySelector('.gn__t'),nb;G.forEach(function(g){on[g]=1});
function ctx(){if(!A){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C();nb=A.createBuffer(1,A.sampleRate*.3,A.sampleRate);var x=nb.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=Math.random()*2-1}if(A.state==='suspended')A.resume();return A}
function env(v,a,d){var g=A.createGain();g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.0008,a+d);g.connect(A.destination);return g}
function sn(v){if(!ctx())return;var n=A.currentTime,s=A.createBufferSource(),h=A.createBiquadFilter();s.buffer=nb;h.type='highpass';h.frequency.value=v>.3?1200:2200;s.connect(h);h.connect(env(v*.7,n,v>.3?.17:.07));s.start(n);s.stop(n+.25);var o=A.createOscillator();o.type='triangle';o.frequency.setValueAtTime(210,n);o.frequency.exponentialRampToValueAtTime(150,n+.09);o.connect(env(v*.6,n,.1));o.start(n);o.stop(n+.14)}
function bd(){if(!ctx())return;var n=A.currentTime,o=A.createOscillator();o.frequency.setValueAtTime(130,n);o.frequency.exponentialRampToValueAtTime(44,n+.12);o.connect(env(.8,n,.24));o.start(n);o.stop(n+.3)}
function hat(){if(!ctx())return;var n=A.currentTime,s=A.createBufferSource(),h=A.createBiquadFilter();s.buffer=nb;h.type='highpass';h.frequency.value=8000;s.connect(h);h.connect(env(.09,n,.04));s.start(n);s.stop(n+.06)}
function kick(c){z.classList.remove('hit','soft');void z.offsetWidth;z.classList.add(c)}
function count(){return G.filter(function(g){return on[g]}).length}
function paint(say){var c=count();G.forEach(function(g,i){B.querySelector('[data-g="'+g+'"]').setAttribute('aria-pressed',!!on[g]);B.querySelector('[data-s="'+i+'"]').classList.toggle('off',!on[g])});all.textContent=c?'Take out the quiet notes':'Put them back';if(say!==0)t.textContent=c===0?SAY[0]:c===G.length?SAY[2]:SAY[1].replace('#',c).replace('notes',c===1?'note':'notes')}
function step(){B.querySelectorAll('.now').forEach(function(e){e.classList.remove('now')});var e=B.querySelector('[data-g="'+st+'"],[data-c="'+st+'"]');e.classList.add('now');if(st%2===0)hat();if(st===0||st===8)bd();if(st===4||st===12){sn(.62);kick('hit')}else if(on[st]){sn(.1);kick('soft')}st=(st+1)%16}
function stop(){clearInterval(tm);tm=0;play.textContent='Play the beat';B.querySelectorAll('.now').forEach(function(e){e.classList.remove('now')})}
play.addEventListener('click',function(){if(tm)return stop();st=0;step();tm=setInterval(step,158);play.textContent='Stop'});document.addEventListener('visibilitychange',function(){if(document.hidden&&tm)stop()});
all.addEventListener('click',function(){var v=count()?0:1;G.forEach(function(g){on[g]=v});paint()});G.forEach(function(g){B.querySelector('[data-g="'+g+'"]').addEventListener('click',function(){on[g]=on[g]?0:1;if(on[g]&&!tm)sn(.1);paint()})});z.addEventListener('click',function(){sn(.62);kick('hit')})})();