window.HOURS = [[["10:00","17:00"]],null,[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","18:00"]]];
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
(function(){var L={"copper":[["#54200d","#8a3d18","#c86f32"],["#c06a30","#e8a262","#fbd3a0"]],"auburn":[["#3d0f10","#6d1f1a","#a23b2a"],["#5e1a17","#8f3022","#c25236"]],"glaze":[["#5a3216","#94592a","#d9a05e"],["#a86a34","#e0ad6c","#ffe3b3"]],"half":[["#2c1a12","#5e3b24","#d8b07a"],["#4a2e1d","#a87848","#efd2a0"]],"full":[["#8d6a3c","#cfae74","#f5e2b6"],["#b8925a","#e8cf9b","#fff3d6"]],"balayage":[["#24140e","#3f261a","#6a4329"],["#c08d52","#ecc78c","#fff0cf"]]},B=document.querySelectorAll('[data-dig]'),P=document.querySelectorAll('.dg__p'),S=document.querySelectorAll('[data-look]'),E=document.documentElement,raf;
function hex(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}var cur=[["#54200d","#8a3d18","#c86f32"],["#c06a30","#e8a262","#fbd3a0"]].map(function(a){return a.map(hex)});
function set(){['r','e'].forEach(function(k,j){cur[j].forEach(function(c,i){E.style.setProperty('--'+k+i,'rgb('+c.map(Math.round)+')')})})}
function dye(to){var a=JSON.parse(JSON.stringify(cur)),b=to.map(function(q){return q.map(hex)}),t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?1:520;cancelAnimationFrame(raf);(function f(t){var k=Math.min(1,Math.max(0,(t-t0)/D)),z=k*k*(3-2*k);cur=a.map(function(q,j){return q.map(function(c,i){return c.map(function(v,m){return v+(b[j][i][m]-v)*z})})});set();if(k<1)raf=requestAnimationFrame(f)})(t0)}
B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x,k){x.setAttribute('aria-pressed',k===i);P[k].hidden=k!==i})})});
S.forEach(function(b){b.addEventListener('click',function(){S.forEach(function(x){x.setAttribute('aria-pressed',x===b)});dye(L[b.dataset.look])})})})();