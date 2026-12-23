window.HOURS = [null,[["8:30","16:30"]],[["8:30","16:30"]],[["8:30","16:30"]],[["8:30","16:30"]],[["8:30","16:30"]],null];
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

(function(){var v=document.querySelector('.cy');if(!v)return;var PX=[410,484,558,632,706,780],CUT=[334,316,344,322,338,312],C=CUT,SH=270;var root=v.closest('.hero'),r=root.querySelector('.slide input'),o=root.querySelector('.slide output');
var P=(x) => { if (x > 838) return 384; let y = 300; for (let i = 0; i < 6; i++) { const dx = Math.max(0, Math.abs(x - PX[i]) - 9); y = Math.max(y, CUT[i] - dx * 1.1); } if (x > 806) y = Math.max(y, 300 + (x - 806) * 2.4); return Math.min(384, y); };
var key=v.querySelector('.cy-key'),sp=v.querySelectorAll('.cy-sp'),dr=v.querySelectorAll('.cy-dr'),kp=v.querySelectorAll('.cy-kp');
function draw(t){var off=-(1-t)*540;key.setAttribute('transform','translate('+off+' 0)');var ok=0;PX.forEach(function(x,i){var l=C[i]-SH,y=354;for(var q=-6;q<=6;q+=2){var kx=x+q-off;if(kx<=844&&kx>330)y=Math.min(y,P(kx)+Math.max(0,Math.abs(q)-6));}
var top=y-l;if(Math.abs(top-SH)<1.2)ok++;kp[i].setAttribute('transform','translate(0 '+top+')');var dt=top-49;dr[i].setAttribute('transform','translate(0 '+dt+')');var n=9,a=96,b=dt-1,s='M'+(x-15)+' '+a;for(var k=1;k<=n;k++)s+='L'+(x+(k%2?15:-15))+' '+(a+(b-a)*k/n).toFixed(1);sp[i].setAttribute('d',s);});
root.classList.toggle('free',t>.995&&ok===6);o.textContent=t>.995?'Every pin at the line. It turns.':t<.04?'Pins down. Locked.':'Pins are riding the cuts.';}
r.addEventListener('input',function(){stop=1;draw(r.value/100);});var stop=0;draw(1);r.value=100;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var t0;draw(0);r.value=0;requestAnimationFrame(function f(n){if(stop)return;t0=t0||n;var t=Math.min(1,Math.max(0,(n-t0-500)/2600));t=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;draw(t);r.value=t*100;if(t<1)requestAnimationFrame(f);});}})();
(function(){var w=document.querySelector('.ol');if(!w)return;var L=[],out=w.querySelector('[data-ol-out]'),em=w.querySelector('[data-ol-empty]'),s=w.querySelector('[data-ol-send]'),B=[].slice.call(w.querySelectorAll('details button'));
function paint(){out.innerHTML='';L.forEach(function(t){var l=document.createElement('li');l.textContent=t;var x=document.createElement('button');x.type='button';x.textContent='Remove';x.setAttribute('aria-label','Remove '+t);x.addEventListener('click',function(){tog(t);});l.appendChild(x);out.appendChild(l);});em.hidden=!!L.length;s.textContent=L.length?'Email this list ('+L.length+')':'Email this list';s.href='mailto:info.hcwolff@yahoo.com?subject='+encodeURIComponent('Price and availability')+(L.length?'&body='+encodeURIComponent('Hi, please send price and availability for:\n\n'+L.map(function(t){return t+': qty ';}).join('\n')+'\n\nName:\nCompany:\nPhone:'):'');var bar=document.querySelector('.bar a[href="#list"]');if(bar)bar.textContent=L.length?'Order list ('+L.length+')':'Order list';}
function tog(t){var i=L.indexOf(t);if(i>-1)L.splice(i,1);else L.push(t);B.forEach(function(b){if(b.textContent===t)b.setAttribute('aria-pressed',i<0);});paint();}
B.forEach(function(b){b.addEventListener('click',function(){tog(b.textContent);});});
var f=w.querySelector('[data-ol-find]'),D=[].slice.call(w.querySelectorAll('details')),no=w.querySelector('.ol__none');f.addEventListener('input',function(){var q=f.value.trim().toLowerCase().replace(/s$/,''),any=0;D.forEach(function(d,i){var c=0,head=d.querySelector('summary').textContent.toLowerCase().indexOf(q)>-1;d.querySelectorAll('button').forEach(function(b){var h=!q||head||b.textContent.toLowerCase().indexOf(q)>-1;b.hidden=!h;if(h)c++;});d.hidden=!c;d.open=q?!!c:i===0;any+=c;});no.hidden=!!any;});})();