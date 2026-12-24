window.HOURS = [[["14:00","17:00"]],[["14:00","20:30"]],[["14:00","20:30"]],[["14:00","20:30"]],[["14:00","22:00"]],[["14:00","22:00"]],[["14:00","22:00"]]];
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
(function(){var B=document.querySelector('[data-alley]');if(!B)return;var cans=B.querySelectorAll('.cn__r button'),say=B.querySelector('.cn__t span'),note=say.textContent,on=B.querySelector('.cn__r [aria-pressed=true]').dataset.h,NS='http://www.w3.org/2000/svg',n=0;
cans.forEach(function(b){b.addEventListener('click',function(){on=b.dataset.h;cans.forEach(function(x){x.setAttribute('aria-pressed',x===b)});say.textContent=b.getAttribute('aria-label')+'. Tap a part of any drawing.'})});
function mist(s,x,y,h){var o=s.querySelector('[data-ov]'),d=document.createElementNS(NS,'path'),t='';for(var i=0;i<46;i++){var a=Math.random()*6.283,r=26+Math.pow(Math.random(),.7)*74;t+='M'+(x+Math.cos(a)*r).toFixed(1)+' '+(y+Math.sin(a)*r).toFixed(1)+'h.1'}d.setAttribute('d',t);d.setAttribute('stroke',h);d.setAttribute('stroke-width',(2.500+Math.random()*2).toFixed(1));d.setAttribute('stroke-linecap','round');d.setAttribute('opacity','.8');o.appendChild(d);if(o.childNodes.length>14)o.removeChild(o.firstChild)}
B.querySelectorAll('li svg').forEach(function(s){s.addEventListener('click',function(e){var r=e.target.closest('.r');if(!r)return;var was=r.style.getPropertyValue('--f');if(was===on)r.style.removeProperty('--f');else{r.style.setProperty('--f',on);var m=s.getScreenCTM();if(m){var p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());mist(s,p.x,p.y,on)}}})});
B.querySelector('[data-buff]').addEventListener('click',function(){B.querySelectorAll('.r').forEach(function(r){r.style.removeProperty('--f')});B.querySelectorAll('[data-ov]').forEach(function(o){while(o.firstChild)o.removeChild(o.firstChild)});say.textContent=note})})();