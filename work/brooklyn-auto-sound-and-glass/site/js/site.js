window.HOURS = [null,[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]]];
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

(function(){var T={"plate":"4TH AVE","car":["#ff9a7f","#ff6a4d","#c93f26"],"volume":"Volume","vol":6,"vols":["The radio it came with.","Subwoofers, amps and speakers from more than 150 brands."],"tint":"Window tint","tintStart":0,"tints":[["None",0,"Everyone can see what you've got back there."],["Light",0.45,"Takes the edge off the sun."],["Medium",0.72,"Cooler inside, harder to see in."],["Dark",0.94,"Now they'll have to guess. Ask us what's legal on which window."]],"alarmT":"Alarm","alarm":"Set it off","alarmLine":"Alarms and remote starters, fitted here."},P={"windshield":["Windshield","A chip or short crack can often be repaired, usually in under 30 minutes. If it has to be replaced, you can drive about an hour after it's in."],"front":["Front door","New door glass, fitted while you wait in the waiting room."],"rear":["Rear door","New door glass, fitted while you wait in the waiting room."],"quarter":["Small side window","The little fixed ones too. Tell us the year and model and we'll find it."],"back":["Back glass","Replaced with new glass, hatchbacks included. Driving an RV? We do those too."]},h=document.querySelector('[data-uk]'),r=document.querySelector('[data-uv]'),k=document.querySelector('[data-kb]'),o=document.querySelector('[data-uo]'),vl=document.querySelector('[data-vl]'),tl=document.querySelector('[data-tl]'),cone=h.querySelectorAll('[data-cone]'),pl=h.querySelector('[data-plate]'),shk=h.querySelector('[data-shake]'),eq=h.querySelectorAll('[data-eq] path'),rg=h.querySelectorAll('[data-rings] circle'),ti=h.querySelector('[data-tint]'),v=+r.value,ph=0,run=0,see=1,last,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function rings(){for(var i=0;i<rg.length;i++){var q=(i*88+ph)%(rg.length*88);rg[i].setAttribute('r',q.toFixed(1));rg[i].setAttribute('stroke-width',(8+v*3.4).toFixed(1));rg[i].setAttribute('opacity',Math.min(1,Math.max(0,(rg.length*88-q)/420))*(.35+v*.065))}}
function step(t){if(!run)return;var dt=Math.min(.05,(t-(last||t))/1000);last=t;ph=(ph+dt*(20+v*26))%88;if(ph<dt*(20+v*26)){}var b=Math.pow(Math.max(0,Math.sin(t/1000*Math.PI*2*1.55)),3)*v/10,i;rings();for(i=0;i<cone.length;i++)cone[i].setAttribute('transform','scale('+(1+b*.13).toFixed(3)+')');pl.setAttribute('transform','translate(0 '+(v>5?Math.sin(t/14)*(v-5)*.45*b:0).toFixed(2)+')');shk.setAttribute('transform','translate(0 '+(-b*2.6).toFixed(2)+')');for(i=0;i<eq.length;i++)eq[i].setAttribute('d','M'+(456+i*10.4)+' 218V'+(216-Math.abs(Math.sin(t/170+i*1.7))*v*2.7-b*4).toFixed(1));requestAnimationFrame(step)}
function go(){if(run||calm||!see)return;run=1;last=0;requestAnimationFrame(step)}
function vol(n){v=Math.max(0,Math.min(10,n));k.style.setProperty('--v',v);o.textContent=Math.round(v);r.value=v;vl.textContent=v<5?T.vols[0]:T.vols[1];if(calm)rings()}
r.addEventListener('input',function(){vol(+r.value)});var dg=null;k.addEventListener('pointerdown',function(e){dg=[e.clientX,e.clientY,v];k.setPointerCapture(e.pointerId);e.preventDefault()});k.addEventListener('pointermove',function(e){if(dg)vol(dg[2]+(e.clientX-dg[0]-(e.clientY-dg[1]))/22)});['pointerup','pointercancel'].forEach(function(n){k.addEventListener(n,function(){dg=null})});
var B=[].slice.call(document.querySelectorAll('[data-t]'));function tint(i){B.forEach(function(b,j){b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});ti.setAttribute('opacity',T.tints[i][1]);tl.textContent=T.tints[i][2]}B.forEach(function(b,i){b.addEventListener('click',function(){tint(i)})});ti.style.transition='opacity .5s';
document.querySelector('[data-al]').addEventListener('click',function(){h.classList.remove('al');void h.getBoundingClientRect();h.classList.add('al')});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){see=e[0].isIntersecting;if(see)go();else run=0}).observe(h);vol(v);tint(T.tintStart||0);rings();go();
var pn=document.querySelector('[data-pn]');if(pn){var C={windshield:[322,112],front:[456,112],rear:[606,112],quarter:[728,118],back:[822,140]},cr=pn.querySelector('[data-crk]'),cur;function pk(n){cur=n;pn.querySelectorAll('[data-pane]').forEach(function(p){p.classList.toggle('on',p.dataset.pane===n)});pn.querySelectorAll('[data-pb]').forEach(function(p){p.classList.toggle('on',p.dataset.pb===n);p.setAttribute('aria-pressed',p.dataset.pb===n)});pn.querySelector('[data-pr]').textContent=P[n][1];cr.setAttribute('transform','translate('+C[n]+') scale('+(n==='back'||n==='quarter'?.62:1)+')')}
pn.addEventListener('click',function(e){var g=e.target.closest('[data-pane],[data-pb]');if(g)pk(g.dataset.pane||g.dataset.pb);if(e.target.closest('[data-pa]')){var s=[].slice.call(document.querySelectorAll('form.rq select')).filter(function(q){return[].some.call(q.options,function(x){return x.text===P[cur][0]})})[0];if(s)s.value=P[cur][0]}});pk("windshield")}
})();