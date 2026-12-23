window.HOURS = [null,[["10:00","17:30"]],[["10:00","17:30"]],[["10:00","17:30"]],[["10:00","17:30"]],[["10:00","14:30"]],null];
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

(function(){var b=document.querySelector('.wbox');if(!b)return;var G=function(i){return document.getElementById(i);},still=matchMedia('(prefers-reduced-motion:reduce)').matches,ids={};['gB','gC','gT','gF','gE','gK','gW','gS','hH','hM','hS'].forEach(function(i){ids[i]=G(i);});function R(i,a,x){ids[i].setAttribute('transform','rotate('+a.toFixed(3)+')'+(x||''));}
var off=0;try{off=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}))-new Date(new Date().toLocaleString('en-US'));}catch(e){}
function frame(){var ms=Date.now()+off,t=ms/1000,day=(function(){var d=new Date(ms);return d.getHours()*3600+d.getMinutes()*60+d.getSeconds()+(ms%1000)/1000;})(),bt=day*6,n=Math.floor(bt),p=bt-n,k=n+Math.min(1,p*5);var s=k/6;R('gF',s*6%360);R('gT',-(s*6/7.5)%360);R('gC',(s*6/60)%360+2);R('gB',-(s*6/400)%360);R('gE',-(k*12)%360);R('gK',(n%2?1:-1)*(p<.2?(p*10-1):1)*6);var w=Math.sin((bt)*Math.PI);R('gW',w*150);R('gS',w*16,' scale('+(1+w*.07).toFixed(3)+')');R('hS',s*6%360);R('hM',(day/60*6)%360);R('hH',(day/3600*30)%360);if(!still&&!document.hidden)requestAnimationFrame(frame);}
frame();if(!still)document.addEventListener('visibilitychange',function(){if(!document.hidden)requestAnimationFrame(frame);});else setInterval(frame,20000);
var W=window.WPARTS,B=[].slice.call(document.querySelectorAll('.wp button')),s=document.querySelector('.wp__s'),fl=b.querySelector('.flip button'),sv=b.querySelector('.wt'),home=s.innerHTML,cur=-1;function pick(i){if(i===cur)i=-1;cur=i;B.forEach(function(x,j){x.setAttribute('aria-pressed',j===i);});sv.setAttribute('class','wt'+(i>-1?' sel-'+W[i].k:''));if(i<0){s.innerHTML=home;return;}if(b.classList.contains('is-dial'))flip();s.innerHTML='';var q=document.createElement('b');q.textContent=W[i].t+'. ';s.appendChild(q);s.appendChild(document.createTextNode(W[i].d));}
function flip(){var d=b.classList.toggle('is-dial');fl.textContent=d?'Open the back':'Turn it over';if(d&&cur>-1)pick(cur);}fl.addEventListener('click',flip);B.forEach(function(x,i){x.addEventListener('click',function(){pick(i);});});sv.addEventListener('click',function(e){var g=e.target.closest('.jw,.pt');if(!g)return;for(var i=0;i<W.length;i++)if(W[i].k===g.dataset.k){pick(i);return;}});})();
(function(){var q=document.querySelector('.fnd');if(!q)return;var i=q.querySelector('input'),L=[].slice.call(q.querySelectorAll('li')),n=q.querySelector('.fnd__n'),m=q.querySelector('.fnd__m'),all=false,S=innerWidth<700?18:36;function nrm(s){return s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');}function go(){var v=nrm(i.value),c=0;L.forEach(function(l){var ok=nrm(l.textContent).indexOf(v)>-1;if(ok)c++;l.hidden=!ok||(!v&&!all&&c>S);});m.style.display=!v&&!all?'':'none';n.textContent=!v?'':c?(c===1?'Yes, that name is on the list. ':c+' names match. ')+'Call to ask what is in right now.':'Not on the list. Call and ask.';}i.addEventListener('input',go);m.addEventListener('click',function(){all=true;go();});go();})();
(function(){var H=window.HOURS;if(!H||!H[5])return;function ny(){return new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));}
function sunset(d){var r=Math.PI/180,lat=40.757,lon=-73.98,n=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1+.75),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),ha=Math.acos(Math.cos(90.833*r)/(Math.cos(lat*r)*Math.cos(de))-Math.tan(lat*r)*Math.tan(de))/r;var utc=720-4*(lon-ha)-eq;
var noon=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),17)),h=+noon.toLocaleString('en-US',{timeZone:'America/New_York',hour:'numeric',hour12:false});return utc+(h-17)*60;}
var t=ny(),f=new Date(t);f.setDate(t.getDate()+(5-t.getDay()+7)%7);var m=Math.floor(sunset(f)-120),hh=Math.floor(m/60),mm=('0'+m%60).slice(-2);H[5][0][1]=hh+':'+mm;var tx=((hh+11)%12+1)+':'+mm+' PM';
document.querySelectorAll('.hours tr').forEach(function(r){if(r.dataset.days==='5')r.querySelector('td').textContent='10 AM to about '+tx+(t.getDay()===5?' today':' this week');});
if(t.getDay()===5){var now=t.getHours()*60+t.getMinutes();document.querySelectorAll('[data-open-status]').forEach(function(e){var o=e.querySelector('[data-open-text]');if(now>=600&&now<m){e.setAttribute('data-open-status','open');o.textContent='Open now, until about '+tx;}else if(now>=m){e.setAttribute('data-open-status','closed');o.textContent='Closed now, opens Monday at 10 AM';}});}})();