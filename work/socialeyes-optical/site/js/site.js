window.HOURS = [null,[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]]];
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
window.GLS=(function GL() {
  var SH = {
    round: 'M0 -46C27 -46 48 -25 48 1C48 28 27 48 0 48C-27 48 -48 28 -48 1C-48 -25 -27 -46 0 -46Z',
    square: 'M-46 -40H46Q58 -40 57 -28L53 26Q51 42 35 42H-35Q-51 42 -53 26L-57 -28Q-58 -40 -46 -40Z',
    cat: 'M-52 -10C-52 -34 -30 -40 6 -42C34 -44 56 -52 72 -58C74 -30 64 10 44 28C24 46 -14 46 -34 32C-48 22 -52 8 -52 -10Z',
    pilot: 'M-50 -36C-24 -44 26 -44 52 -36C60 -14 52 22 26 42C6 56 -20 50 -36 32C-52 14 -58 -14 -50 -36Z',
    brow: 'M-52 -34H54Q60 -34 58 -20C56 18 36 42 2 42C-32 42 -54 20 -56 -18Q-58 -34 -52 -34Z'
  };
  var CO = { black: ['#17161a', '#5a5862'], tortoise: ['#6d3a17', '#c27a35'], gold: ['#c08a1e', '#f6dd8d'], red: ['#c4202c', '#ff7d78'], clear: ['#a9c3cf', '#ffffff'], blue: ['#1d4fa8', '#7fb1ff'] };
  function glasses(sh, co) {
    if (!SH[sh]) return ''; var c = CO[co] || CO.black, w = sh === 'pilot' ? 6 : 12, p = SH[sh], y = 106, a = co === 'clear' ? .75 : 1;
    var one = function (x, m) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + m + ' 1)"><path d="' + p + '" fill="#dff2ff" fill-opacity=".13"/><path d="M-20 -30L8 -34L-16 34L-36 20Z" fill="#fff" opacity=".2"/><path d="' + p + '" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="' + w + '" transform="translate(' + (3 * m) + ' 7)"/><path d="' + p + '" fill="none" stroke="' + c[0] + '" stroke-opacity="' + a + '" stroke-width="' + w + '"/><path d="' + p + '" fill="none" stroke="' + c[1] + '" stroke-width="' + (w * .22) + '" stroke-dasharray="' + (co === 'tortoise' ? '9 13 4 10' : '60 170') + '" transform="translate(-1 -2)"/>' + (sh === 'brow' ? '<path d="M-54 -28C-30 -40 30 -40 58 -30" stroke="' + c[0] + '" stroke-width="17" fill="none" stroke-linecap="round"/>' : '') + '</g>'; };
    var ex = sh === 'round' ? 48 : sh === 'cat' ? 62 : 55, ey = sh === 'round' ? 92 : 82;
    return '<path d="M' + (118 - ex) + ' ' + ey + 'L-10 ' + (ey - 8) + 'M' + (282 + ex) + ' ' + ey + 'L410 ' + (ey - 8) + '" stroke="' + c[0] + '" stroke-opacity="' + a + '" stroke-width="' + (w + 2) + '"/>' + (sh === 'pilot' ? '<path d="M164 74H236" stroke="' + c[0] + '" stroke-width="6"/>' : '') + '<path d="M' + (sh === 'round' ? '164 98' : '170 92') + 'Q200 ' + (sh === 'round' ? 74 : 72) + ' ' + (sh === 'round' ? '236 98' : '230 92') + '" stroke="' + c[0] + '" stroke-opacity="' + a + '" stroke-width="' + w + '" fill="none"/>' + one(118, -1) + one(282, 1);
  }
  return { glasses: glasses, SH: SH, CO: CO };
})();
(function(){var Z=document.querySelector('[data-gz]');if(!Z)return;var T=[].slice.call(Z.children),S=document.querySelectorAll('[data-s]'),C=document.querySelectorAll('[data-t]'),cur=T[0],still=matchMedia('(prefers-reduced-motion:reduce)').matches,last=0;
function marks(){S.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===cur.dataset.sh)});C.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===cur.dataset.co)})}
function wear(){cur.querySelector('.gl').innerHTML=GLS.glasses(cur.dataset.sh,cur.dataset.co);marks()}
function look(x,y,skip){T.forEach(function(t){if(t===skip)return;var r=t.getBoundingClientRect(),dx=(x-r.left-r.width/2)/r.width,dy=(y-r.top-r.height*.54)/r.height,q=Math.hypot(dx,dy)||1,k=Math.min(1,q*1.6);dx=dx/q*k*15;dy=dy/q*k*9;t.querySelectorAll('.ir').forEach(function(i){i.setAttribute('transform','translate('+(dx*i.dataset.m).toFixed(1)+' '+dy.toFixed(1)+')')})})}
function at(t){var r=t.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
T.forEach(function(t){t.addEventListener('click',function(){cur=t;T.forEach(function(x){x.setAttribute('aria-pressed',x===t)});marks();var p=at(t);look(p[0],p[1],t);last=Date.now()})});
S.forEach(function(b){b.addEventListener('click',function(){cur.dataset.sh=b.dataset.s;wear();var p=at(cur);look(p[0],p[1],cur);last=Date.now()})});C.forEach(function(b){b.addEventListener('click',function(){cur.dataset.co=b.dataset.t;if(cur.dataset.sh==='none')cur.dataset.sh='round';wear()})});
window.addEventListener('pointermove',function(e){last=Date.now();look(e.clientX,e.clientY)},{passive:true});window.addEventListener('pointerdown',function(e){last=Date.now();look(e.clientX,e.clientY)},{passive:true});
var p=at(T[0]);look(p[0],p[1],T[0]);if(!still)setInterval(function(){if(Date.now()-last<2600||document.hidden)return;var t=T[Math.floor(Math.random()*T.length)],p=at(t);look(p[0],p[1],t)},1900)})();
(function(){var W=document.querySelector('[data-why]');if(!W)return;var B=W.querySelectorAll('[role=tab]'),P=W.querySelectorAll('[role=tabpanel]');B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x,k){x.setAttribute('aria-selected',k===i);P[k].hidden=k!==i})})})})();