window.HOURS = [[["9:30","20:30"]],[["9:30","20:30"]],[["9:30","20:30"]],[["9:30","20:30"]],[["9:30","20:30"]],[["9:30","20:30"]],[["9:30","20:30"]]];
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

(function(){var N=[].slice.call(document.querySelectorAll('[data-nail]'));if(!N.length)return;var L=document.querySelectorAll('[data-look]'),S=document.querySelectorAll('[data-shade]'),P=document.querySelector('[data-pl]'),T=JSON.parse(P.dataset.pl),look='art',shade='#f48db4',art=[0,1,2,3,4];
function q(n,a){return n.querySelector('['+a+']')}
function paint(n,i,fresh){var b=q(n,'data-base'),t=q(n,'data-tip'),a=q(n,'data-art');a.toggleAttribute('hidden',look!=='art');a.style.display=look==='art'?'':'none';t.style.display=look==='french'?'':'none';t.removeAttribute('hidden');if(look==='art'){if(!fresh){art[i]=(art[i]+1)%7;}a.setAttribute('href','#q1on-a'+art[i])}else if(look==='french'){b.setAttribute('fill','#efc0ac');t.setAttribute('fill',shade==='#f48db4'&&!picked?'#fffaf3':shade)}else b.setAttribute('fill',shade)}
var picked=false;function set(B,b){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
function all(){N.forEach(function(n,i){paint(n,i,true)})}
L.forEach(function(b){b.addEventListener('click',function(){look=b.dataset.look;set(L,b);P.textContent=T[look];picked=false;set(S,look==='full'?[].filter.call(S,function(s){return s.dataset.shade===shade})[0]:null);all()})});
S.forEach(function(b){b.addEventListener('click',function(){shade=b.dataset.shade;picked=true;set(S,b);if(look==='art'){look='full';set(L,document.querySelector('[data-look=full]'));P.textContent=T[look]}all()})});
var last=0;function tap(n,i){if(look==='full'){var K=[].map.call(S,function(s){return s.dataset.shade}),b=q(n,'data-base'),k=(K.indexOf(b.getAttribute('fill'))+1)%K.length;b.setAttribute('fill',K[k])}else if(look==='french'){var K2=['#fffaf3'].concat([].map.call(S,function(s){return s.dataset.shade})),t=q(n,'data-tip');t.setAttribute('fill',K2[(K2.indexOf(t.getAttribute('fill'))+1)%K2.length])}else paint(n,i)}
N.forEach(function(n,i){n.addEventListener('click',function(){tap(n,i)});n.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(n,i)}})})})();
(function(){var r=document.querySelector('[data-rows]');if(!r)return;var R=JSON.parse(r.dataset.rows),o=r.querySelector('.q1on-fit'),t=60,w='h',M=r.querySelectorAll('[data-min]'),W=r.querySelectorAll('[data-want]');
function ok(k){return w==='m'?k.indexOf('m')>=0:k.indexOf('m')<0&&k===w}
function up(){var a=R.filter(function(x){return x[1]<=t&&ok(x[3])}).sort(function(a,b){return b[1]-a[1]||(+a[2].slice(1))-(+b[2].slice(1))}).slice(0,6);o.textContent='';if(!a.length){var l=document.createElement('li');l.className='no';l.textContent='Nothing that short. Give it a little longer.';o.appendChild(l)}a.forEach(function(x){var l=document.createElement('li'),s=document.createElement('span'),m=document.createElement('small'),b=document.createElement('b');s.textContent=x[0];m.textContent=x[1]+' min';s.appendChild(m);b.textContent=x[2];l.appendChild(s);l.appendChild(b);o.appendChild(l)})}
function on(B,b){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}M.forEach(function(b){b.addEventListener('click',function(){t=+b.dataset.min;on(M,b);up()})});W.forEach(function(b){b.addEventListener('click',function(){w=b.dataset.want;on(W,b);up()})});up()})();
document.querySelectorAll('[data-tabs]').forEach(function(r){var B=r.querySelectorAll('[data-tab]'),P=r.querySelectorAll('.q1on-pn');B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});P.forEach(function(p,k){p.hidden=k!==i})})})});
(function(){var s=document.querySelector('[data-min-dial]');if(!s)return;var M=JSON.parse(s.dataset.steps);s.addEventListener('input',function(){var m=M[s.value];document.querySelector('[data-mp]').textContent='$'+m[1];document.querySelector('[data-mt]').textContent=m[0]+' minutes';document.querySelector('[data-arc]').setAttribute('stroke-dasharray',m[0]+' 60');s.setAttribute('aria-valuetext',m[0]+' minutes, $'+m[1])})})();