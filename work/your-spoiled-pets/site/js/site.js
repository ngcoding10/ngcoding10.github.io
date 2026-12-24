window.HOURS = [[["09:30","18:00"]],[["08:00","19:00"]],[["08:00","19:00"]],[["08:00","19:00"]],[["08:00","19:00"]],[["08:00","19:00"]],[["09:30","18:00"]]];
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

(function(){document.querySelectorAll('[data-tabs]').forEach(function(T){var B=[].slice.call(T.querySelectorAll('.tb__t button')),P=[].slice.call(T.querySelectorAll('.tb__p'));B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x,j){x.setAttribute('aria-pressed',i===j);P[j].hidden=i!==j})})})});
var H=document.querySelector('[data-long]');if(!H)return;var C=H.querySelector('[data-plans]'),PL=JSON.parse(C.dataset.plans),R=H.querySelector('#ln'),S=H.querySelector('.dgw svg'),$=function(q){return H.querySelector(q)},cur=0,len=0,goal=0,raf,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function best(p,n){if(p.tiers){var e=0;p.tiers.forEach(function(t){if(n>=t[0])e=t[1]});return {c:e*n,parts:['$'+e+' a '+p.unit[0]]}}
var b=[{c:0,m:{}}];for(var i=1;i<=n;i++){var o={c:b[i-1].c+p.singles,m:Object.assign({},b[i-1].m)};o.m.s=(o.m.s||0)+1;(p.packs||[]).forEach(function(k,j){var q=b[Math.max(0,i-k[0])];if(q.c+k[1]<o.c){o={c:q.c+k[1],m:Object.assign({},q.m)};o.m[j]=(o.m[j]||0)+1}});b.push(o)}
var r=b[n];if(p.flat&&p.flat[0]<r.c)return {c:p.flat[0],parts:[p.flat[1]]};var a=[],tot=0;(p.packs||[]).forEach(function(k,j){if(r.m[j]){a.push((r.m[j]>1?['','','Two','Three','Four','Five'][r.m[j]]||r.m[j]:'One')+' '+k[2]+(r.m[j]>1?'s':''));tot+=r.m[j]*k[0]}});if(r.m.s){a.push((a.length?r.m.s:r.m.s>1?r.m.s:'One')+' single '+p.unit[r.m.s>1?1:0]);tot+=r.m.s}return {c:r.c,parts:a,left:tot-n}}
function place(){var s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')),W=S.clientWidth;var g=len;$('[data-b]').setAttribute('width',g+6);$('[data-k]').setAttribute('width',Math.max(20,g-10));$('[data-f]').setAttribute('transform','translate('+g+')');var sh=$('[data-sh]');sh.setAttribute('cx',g/2);sh.setAttribute('rx',g/2+110);var c=$('[data-cat]');if(c)c.setAttribute('transform','translate('+Math.max(44,g*.42)+' -154)');var w=g+365;$('[data-dog]').setAttribute('transform','translate('+(W/2-(g+107)/2*s)+' '+(300*s)+') scale('+s+')')}
function run(){cancelAnimationFrame(raf);if(calm){len=goal;place();return}(function st(){len+=(goal-len)*.2;if(Math.abs(goal-len)<.6)len=goal;place();if(len!==goal)raf=requestAnimationFrame(st)})()}
function size(n,m){var s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')),W=Math.min(S.clientWidth,1500);var a=96,b=Math.max(a+60,W/s-385);return a+(b-a)*(n-1)/(m-1)}
function say(){var p=PL[cur],n=+R.value,b=best(p,n);$('[data-n]').textContent=n+' '+p.unit[n===1?0:1];$('[data-t]').textContent='$'+b.c.toLocaleString('en-US');$('[data-w]').textContent=b.parts.join(' + ');var t=p.note||'';if(b.left>0)t='That comes out lowest, with '+b.left+' '+p.unit[b.left===1?0:1]+' to spare. '+t;$('[data-note]').textContent=t;goal=size(n,p.max);run()}
R.addEventListener('input',say);var B=[].slice.call(H.querySelectorAll('.pt button'));B.forEach(function(b,i){b.addEventListener('click',function(){cur=i;var p=PL[i];B.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});R.max=p.max;R.value=p.start;$('[data-q]').textContent=p.q;say()})});
addEventListener('resize',function(){goal=len=size(+R.value,PL[cur].max);place()});say();len=goal;place()})();