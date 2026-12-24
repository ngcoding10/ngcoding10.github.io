window.HOURS = null;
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

(function(){var g=document.querySelector('[data-sk]');if(!g)return;var Y=document.querySelector('[data-ys]'),S={"left":"It is good through #. Nothing to do yet, so put it in your calendar.","last":"It is good through #. This is the time to call.","today":"It is good through #, which is today. Call now.","gone":"It ran out on #. Call first and we'll tell you when to bring the car."},C=["#1f6fb5","#2c8a4e","#7a3fa0"],MN=['January','February','March','April','May','June','July','August','September','October','November','December'],n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),y0=n.getMonth()>9?n.getFullYear():n.getFullYear()-1,def=new Date(n.getFullYear(),n.getMonth()+1,1),m=def.getMonth(),y=def.getFullYear(),i,q=function(k){return document.querySelector(k)};
for(i=0;i<3;i++){var b=document.createElement('button');b.type='button';b.textContent=y0+i;b.dataset.yr=y0+i;Y.appendChild(b)}
function up(){var e=new Date(y,m+1,0),k=Math.round((e-t0)/864e5),z=k<0?'gone':k===0?'today':k<=31?'last':'left',s=S[z],a=Math.abs(k);q('[data-sm]').textContent=m+1;q('[data-sy]').textContent=y;q('[data-sc]').setAttribute('fill',C[((y%C.length)+C.length)%C.length]);q('[data-sx]').setAttribute('opacity',k<0?.92:0);q('.sm__r').classList.toggle('bad',k<0);q('[data-sd]').textContent=k===0?'Today':a+(a===1?' day ':' days ')+(k<0?'over':'left');q('[data-sl]').textContent=s.replace('#',MN[m]+' '+e.getDate());
document.querySelectorAll('[data-mo]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.mo===m)});document.querySelectorAll('[data-yr]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.yr===y)});
q('[data-sg]').href='mailto:dnlautorepairshop@gmail.com?subject='+encodeURIComponent("NYS inspection")+'&body='+encodeURIComponent('Hello,\n\nMy inspection sticker '+(k<0?'ran out on ':'is good until ')+MN[m]+' '+e.getDate()+', '+y+'. When can I bring the car in?\n\nYear, make and model: \nMy name and phone: \n')}
function tap(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||!g.animate)return;g.animate([{transform:'translate(0,0) rotate(0)'},{transform:'translate(-16px,-10px) rotate(-7deg)'},{transform:'translate(0,0) rotate(0)'}],{duration:320,easing:'ease-out'})}
document.querySelectorAll('[data-mo]').forEach(function(b){b.addEventListener('click',function(){m=+b.dataset.mo;up();tap()})});document.querySelectorAll('[data-yr]').forEach(function(b){b.addEventListener('click',function(){y=+b.dataset.yr;up();tap()})});up()})();