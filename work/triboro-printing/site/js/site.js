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

(function(){var s=document.querySelector('[data-sc]');if(!s)return;var O={"card":[44,-57.1,3.5,2.2],"postcard":[35.5,-60,6,4],"poster":[2,-80,28,40],"banner":[-9,-131,102,42],"truck":[120,-122,282,130]},Z={"card":["Business card","3.5 × 2 inches"],"postcard":["Postcard","6 × 4 inches"],"poster":["Poster","2 × 3 feet"],"banner":["Banner","8 × 3 feet"],"truck":["Truck","16 feet long"]},Y={"card":"The one people keep. Business cards, folders and brochures.","postcard":"Direct mail and handouts. We can print them and mail them.","poster":"Store windows, events, galleries and job sites.","banner":"Vinyl banners for openings, sales and stadium walls.","truck":"Lettering, DOT numbers and full or partial wraps, installed."},I=[["Red and sand","#c5301a","#e8573a","#fff4e2"],["Blue and sky","#17357e","#3f7fd8","#ffffff"],["Green and lime","#14523c","#4fa05a","#fff7d9"],["Black and yellow","#17181b","#f0b51f","#ffffff"]],id="truck",raf,box=document.querySelector('.sz'),cur,n=document.querySelector('[data-zn]');
function fit(k){var b=O[k],r=box.clientWidth/Math.max(1,box.clientHeight),w=Math.max(b[2]*1.1,b[3]*1.12*r);return[k==='truck'&&w>424?Math.min(b[0]+b[2]/2,w/2-15):b[0]+b[2]/2,b[1]+b[3]/2,w]}
function set(c){var r=box.clientWidth/Math.max(1,box.clientHeight),h=c[2]/r;s.setAttribute('viewBox',(c[0]-c[2]/2)+' '+(c[1]-h/2)+' '+c[2]+' '+h)}
function fly(){var to=fit(id),fr=cur.slice(),t0;cancelAnimationFrame(raf);if(matchMedia('(prefers-reduced-motion:reduce)').matches){cur=to.slice();return set(cur)}(function f(t){t0=t0||t||performance.now();var q=Math.min(1,((t||t0)-t0)/1300),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2,lw=Math.exp(Math.log(fr[2])+(Math.log(to[2])-Math.log(fr[2]))*e),k=Math.abs(fr[2]-to[2])<1e-6?e:(lw-fr[2])/(to[2]-fr[2]);cur=[fr[0]+(to[0]-fr[0])*k,fr[1]+(to[1]-fr[1])*k,lw];set(cur);if(q<1)raf=requestAnimationFrame(f)})()}
function names(){var v=n.value||' ';s.querySelectorAll('[data-nm]').forEach(function(t){t.textContent=v;var F=+t.dataset.fs,M=+t.dataset.mw,w=v.length*F*.57;t.setAttribute('font-size',w>M?(F*M/w).toFixed(3):F)})}
document.querySelectorAll('[data-z]').forEach(function(b){b.addEventListener('click',function(){id=b.dataset.z;document.querySelectorAll('[data-z]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});document.querySelector('[data-zs]').textContent=Z[id][1];document.querySelector('[data-zl]').textContent=Y[id];fly()})});
document.querySelectorAll('[data-zi]').forEach(function(b){b.addEventListener('click',function(){var c=I[+b.dataset.zi];box.style.setProperty('--g',c[1]);box.style.setProperty('--s',c[2]);box.style.setProperty('--t',c[3]);document.querySelectorAll('[data-zi]').forEach(function(z){z.setAttribute('aria-pressed',z===b)})})});n.addEventListener('input',names);addEventListener('resize',function(){cur=fit(id);set(cur)});names();cur=fit(id);set(cur);})();