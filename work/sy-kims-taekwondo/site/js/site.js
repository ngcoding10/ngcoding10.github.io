window.HOURS = [null,[["12:30","20:00"]],[["12:30","20:00"]],[["12:30","20:00"]],[["12:30","20:00"]],[["12:30","20:00"]],[["09:30","13:30"]]];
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

(function(){var h=document.querySelector('[data-st]');if(!h)return;var D=[{"d":"Monday","s":"Form","c":[["1:00 PM","Adult class","All belts","ta"],["3:50 PM","Little Tigers","Ages 3 to 5","a3"],["4:30 PM","Beginners","Ages 5 to 8","a5"],["5:20 PM","Black Belt Club","Ages 8 to 12","a8"],["6:10 PM","Junior instructors","And instructors and staff",""],["7:00 PM","Family class","All ages","a3 a5 a8 ta"],["7:50 PM","Beginners","Adults","ta"]]},{"d":"Tuesday","s":"Form and breaking","c":[["4:30 PM","Black Belt Club","Ages 5 to 8","a5"],["5:20 PM","Beginners","Ages 8 to 12","a8"],["6:10 PM","All clubs","Ages 9 to 12","a8"],["7:00 PM","Black Belt Club and juniors","Teens and adults","ta"],["7:50 PM","Black Belt Club and juniors","Adults","ta"]]},{"d":"Wednesday","s":"Breaking, self-defense","c":[["1:00 PM","Adult class","All belts","ta"],["3:50 PM","Little Tigers","Ages 3 to 5","a3"],["4:30 PM","Beginners","Ages 5 to 8","a5"],["5:20 PM","Black Belt Club","Ages 8 to 12","a8"],["6:10 PM","Junior instructors","And instructors and staff",""],["7:00 PM","Family class","All ages","a3 a5 a8 ta"],["7:50 PM","Beginners","Adults","ta"]]},{"d":"Thursday","s":"Spirit","c":[["4:30 PM","Black Belt Club","Ages 5 to 8","a5"],["5:20 PM","Beginners","Ages 8 to 12","a8"],["6:10 PM","All clubs","Ages 9 to 12","a8"],["7:00 PM","Black Belt Club and juniors","Teens and adults","ta"],["7:50 PM","Black Belt Club and juniors","Adults","ta"]]},{"d":"Friday","s":"Sparring","c":[["1:00 PM","Adult class","All belts","ta"],["3:50 PM","Little Tigers","Ages 3 to 5","a3"],["4:30 PM","Beginners","Ages 5 to 8","a5"],["5:20 PM","Black Belt Club","Ages 8 to 12","a8"],["6:10 PM","Junior instructors","And instructors and staff",""],["7:00 PM","Family class","All ages","a3 a5 a8 ta"],["7:50 PM","Beginners","Adults","ta"]]},{"d":"Saturday","s":"Fun class","c":[["10:00 AM","Form","All clubs","a3 a5 a8 ta"],["11:00 AM","Breaking","All clubs, ages 5 to 9","a5 a8"],["12:00 PM","Sparring","All clubs, all ages","a3 a5 a8 ta"],["1:00 PM","Demo class","",""]]}],A=[["all","Everyone"],["a3","ages 3 to 5"],["a5","ages 5 to 8"],["a8","ages 8 to 12"],["ta","teens and adults"]],cur=0,hero=h.closest('.hero'),out=hero.querySelector('[data-day]'),none=hero.querySelector('[data-none]'),B=[].slice.call(h.querySelectorAll('.bd')).sort(function(a,b){return a.dataset.b-b.dataset.b}),snd=h.querySelector('[data-snd]'),ac,still=matchMedia('(prefers-reduced-motion:reduce)').matches,q=[];
function E(s){var e=document.createElement('i');e.textContent=s||'';return e.innerHTML}
function age(){return hero.querySelector('input[name=age]:checked').value}
function list(){var x=D[cur],k=age(),n=0;out.innerHTML='<h2>'+E(x.d)+'<i>'+E(x.s)+'</i></h2><ul>'+x.c.filter(function(c){var ok=k==='all'||(' '+c[3]+' ').indexOf(' '+k+' ')>-1;n+=ok;return ok}).map(function(c){return'<li><b>'+E(c[0])+'</b><span>'+E(c[1])+(c[2]?'<small>'+E(c[2])+'</small>':'')+'</span></li>'}).join('')+'</ul>';none.hidden=!!n;if(!n){var a=A.filter(function(y){return y[0]===k})[0];none.textContent='Nothing for '+a[1]+' on '+x.d+'. Try another day.'}}
function crack(){if(!snd.checked)return;ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume();var n=ac.sampleRate*.16|0,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(var i=0;i<n;i++){var t=i/ac.sampleRate;c[i]=(Math.random()*2-1)*(Math.exp(-t*70)+.5*Math.exp(-Math.abs(t-.022)*190))+Math.sin(t*1300)*Math.exp(-t*55)*.5}var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=1500;f.Q.value=.5;g.gain.value=.55;s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}
h.querySelectorAll('[data-d]').forEach(function(b){b.addEventListener('click',function(){cur=+b.dataset.d;q.forEach(clearTimeout);q=[];var step=0;B.forEach(function(x,i){if(i>cur){x.classList.remove('is-off');return}if(x.classList.contains('is-off'))return;q.push(setTimeout(function(){x.classList.add('is-off');crack()},still?0:step++*95))});list()})});
h.querySelector('[data-re]').addEventListener('click',function(){q.forEach(clearTimeout);B.forEach(function(x){x.classList.remove('is-off')})});hero.querySelectorAll('input[name=age]').forEach(function(x){x.addEventListener('change',list)})})();