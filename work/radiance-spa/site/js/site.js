window.HOURS = [[["10:00","18:00"]],null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","18:00"]]];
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

(function(){var D=["<h2>Facials</h2><p>Four kinds, an hour each.</p><ul><li><span>Rejuvenating facial <small>60 min</small></span><b>$120</b></li><li><span>Back facial <small>60 min</small></span><b>$120</b></li><li><span>Teenage facial <small>60 min</small></span><b>$120</b></li><li><span>Anti-acne facial <small>60 min</small></span><b>$120</b></li></ul>","<h2>Tightening facials</h2><p>The long ones, an hour and a half.</p><ul><li><span>Tightening facial <small>90 min</small></span><b>$250</b></li><li><span>With 24k gold collagen <small>90 min</small></span><b>$300</b></li></ul>","<h2>Diamond microdermabrasion</h2><p>A polish with diamond chips, with the facial included.</p><ul><li><span>Face and neck, with facial <small>60 min</small></span><b>$160</b></li></ul>","<h2>Lash extensions</h2><p>Priced by how many lashes go on.</p><ul><li><span>Faux mink or air <small>80 to 160</small></span><b>from $130</b></li><li><span>Cashmere <small>80 to 160</small></span><b>from $150</b></li><li><span>Hybrid, full set</span><b>$250</b></li></ul>","<h2>Waxing</h2><p>Quick ones start at ten dollars.</p><ul><li><span>Lip or chin</span><b>$10</b></li><li><span>Brow shaping</span><b>$25</b></li><li><span>Underarms</span><b>$20</b></li><li><span>Half leg</span><b>$40</b></li></ul>","<h2>Reiki and Theta Healing</h2><p>Quiet hours with Gat Gabriel.</p><ul><li><span>Reiki <small>60 min</small></span><b>$150</b></li><li><span>Theta Healing <small>60 min</small></span><b>$150</b></li></ul>"];var K=[].slice.call(document.querySelectorAll('[data-k]')),C=document.querySelector('.lcard'),A=document.querySelector('.all'),all=false,cur=0;if(!C)return;
function draw(){document.querySelectorAll('[data-lit]').forEach(function(g){g.classList.toggle('on',all||+g.dataset.lit===cur)});K.forEach(function(b,i){b.setAttribute('aria-pressed',i===cur)});A.textContent=all?'Just one, please':'Light all six'}
K.forEach(function(b,i){b.addEventListener('click',function(){cur=i;all=false;C.innerHTML=D[i];draw()})});A.addEventListener('click',function(){all=!all;draw()});draw();
var L=document.querySelector('.lsh');if(L){var S=JSON.parse(L.dataset.sets),W=JSON.parse(L.dataset.when),st={s:0,n:1,w:0},N=Object.keys(S[0].p);
var strip=function(n){var s='';for(var i=0;i<n;i++){var t=(i+.5)/n,u=1-t,x=116*u*u+900*t*u+784*t*t,y=246*u*u+692*t*u+246*t*t,h=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,l=128+Math.sin(Math.pow(t,1.2)*Math.PI)*66+(i%2?-30:0)+h*14,k=(t-.5)*2,a=k*.72,ex=x+Math.sin(a)*l,ey=y-Math.cos(a)*l;s+='M'+x.toFixed(1)+' '+y.toFixed(1)+'Q'+(x+Math.sin(a)*l*.72+k*14).toFixed(1)+' '+(y-Math.cos(a)*l*.34).toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)}return s};
var up=function(){var n=N[st.n],p=S[st.s].p[n],w=W[st.w];L.querySelector('[data-hair]').setAttribute('d',strip(+n));L.querySelector('[data-cnt]').textContent=n+' lashes, counted out';L.querySelector('[data-pr]').textContent='$'+p[w[1]];L.querySelector('[data-ln]').textContent=S[st.s].n+', '+n+' lashes. '+w[2];L.querySelectorAll('[data-g]').forEach(function(b){b.setAttribute('aria-pressed',st[b.dataset.g]===+b.dataset.v)})};
L.addEventListener('click',function(e){var b=e.target.closest('[data-g]');if(b){st[b.dataset.g]=+b.dataset.v;up()}});up()}})();