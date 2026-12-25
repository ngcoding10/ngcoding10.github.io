window.HOURS = [null,[["09:30","17:00"]],[["09:30","17:00"]],[["09:30","17:00"]],[["09:30","17:00"]],[["09:30","17:00"]],null];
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

(function(){var W=document.querySelector('[data-sun]');if(W){var r=W.querySelector('input'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,busy=false;
function hx(a,b,t){return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})+')'}
function go(v){var t=v/100,p=(t*2.5+.12)%1,k=Math.abs(p-.5)*2;W.style.setProperty('--t',Math.pow(t,.85).toFixed(3));W.style.setProperty('--x',((p-.5)*34).toFixed(1)+'%');W.style.setProperty('--sun',hx([255,232,184],[255,186,122],k*k));W.querySelectorAll('.lt').forEach(function(l){l.style.opacity=(l.classList.contains('lt--w')?.95:.7)*(1-Math.pow(k,5))})}
r.addEventListener('input',function(){busy=true;go(+r.value)});go(+r.value);
if(!still){var end=+r.value,t0;r.value=0;go(0);requestAnimationFrame(function f(t){if(busy)return;t0=t0||t;var u=Math.min(1,Math.max(0,(t-t0-500)/4200));var e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;r.value=end*e;go(end*e);if(u<1)requestAnimationFrame(f)})}}
// when someone answers the phone, in New York time
var q=document.querySelector('[data-q1e]'),H=window.HOURS;if(q&&H){var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],m=function(s){s=s.split(':');return s[0]*60+ +s[1]},c=function(s){s=s.split(':');return((+s[0]+11)%12+1)+(s[1]==='00'?'':':'+s[1])+'\u00a0'+(s[0]>=12?'PM':'AM')};
var say=function(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=n.getDay(),w=n.getHours()*60+n.getMinutes(),t=H[d]&&H[d][0],x='';if(t&&w>=m(t[0])&&w<m(t[1]))x='Phone and email open now, until '+c(t[1]);else if(t&&w<m(t[0]))x='Phone and email from '+c(t[0])+' today';else for(var i=1;i<8&&!x;i++){var y=H[(d+i)%7];if(y)x='Phone and email from '+c(y[0][0])+(i===1?' tomorrow':' '+D[(d+i)%7])}q.textContent=x};say();setInterval(say,60000)}
document.querySelectorAll('[data-cut]').forEach(function(C){var B=[].slice.call(C.querySelectorAll('[data-k]'));function on(k){C.dataset.on=k;B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)})}B.forEach(function(b){b.addEventListener('click',function(){on(b.dataset.k)})});C.querySelectorAll('[data-ly]').forEach(function(g){g.addEventListener('click',function(){on(g.dataset.ly)})})});
var s=document.querySelector('[data-rp]');if(s){var F=document.querySelectorAll('[data-f]'),g=document.querySelector('[data-rp-go]');var u=function(){var l=[];F.forEach(function(x){s.classList.toggle(x.dataset.f,x.checked);if(x.checked)l.push('- '+x.value)});g.href='mailto:info@eastframes.com?subject='+encodeURIComponent('Frame repair')+'&body='+encodeURIComponent('My frame needs some work:\n'+l.join('\n')+'\n\nSize of the frame: \n\n(Attach a photo if you can.)')};F.forEach(function(x){x.addEventListener('change',u)});u()}
})();