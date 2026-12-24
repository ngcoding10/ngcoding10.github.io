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
(function(){var h=document.querySelector('.hero');var G=["#4f86ff","#33c6d6","#79c35c","#ffc246","#f0454f","#a877e6","#fff0a8","#ffc2c4","#ffffff","#dff0ee"],N=["Cobalt","Peacock","Moss","Amber","Ruby","Violet","Straw","Rose","Opal","Clear"],PN=["Deco","Blocks","Skyline"],cur=0,pick=4;
var W=[].slice.call(h.querySelectorAll('.pn--w')),F=[].slice.call(h.querySelectorAll('.pn--f')),T=[].slice.call(h.querySelectorAll('.pk button')),C=[].slice.call(h.querySelectorAll('.rack button')),O=[[6,3,1,3,4,0,6,3,1,3,4,0,6,3,1,3,4,0,6,3,1,3,4,0,6,3,1,3,1,1,8,8,1,1,8,8,1,1,8,8,1,1,8,8,4,4,4,4],[8,9,0,8,4,9,8,3,8,9,8,0,9,9,3,8,4],[0,0,5,0,5,0,0,5,5,7,5,7,7,3,7,3,3,6,3,6,6,1,0,1,0,0,1,0,1,8,9,8,9,8,9,6,9,8,9,3,6,8]],S=JSON.parse(JSON.stringify(O)),send=h.querySelector('[data-send]');
function put(k,g){S[cur][k]=g;W[cur].querySelector('[data-k="'+k+'"]').setAttribute('fill','url(#g'+g+')');F[cur].querySelector('[data-k="'+k+'"]').setAttribute('fill',G[g]);mail()}
function mail(){if(!send)return;var c={};S[cur].forEach(function(g){c[g]=(c[g]||0)+1});var l=Object.keys(c).sort(function(a,b){return c[b]-c[a]}).slice(0,6).map(function(g){return N[g]});send.href='mailto:'+send.dataset.send+'?subject='+encodeURIComponent('A stained glass idea')+'&body='+encodeURIComponent('Hello,\n\nI tried the window on your site.\nDesign: '+PN[cur]+'\nMain colors: '+l.join(', ')+'\n\nWhere it would go:\nSize, roughly:\n')}
W.forEach(function(w){w.addEventListener('click',function(e){var k=e.target.getAttribute('data-k');if(k!==null)put(+k,pick)})});
C.forEach(function(b,i){b.addEventListener('click',function(){pick=i;C.forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});h.querySelector('[data-pick]').textContent=N[i]})});
function show(i){cur=i;W.forEach(function(w,j){w.toggleAttribute('hidden',j!==i)});F.forEach(function(w,j){w.toggleAttribute('hidden',j!==i)});T.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});mail()}
T.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});
h.querySelector('[data-mix]').addEventListener('click',function(){var a=O[cur],m={},u=[0,1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5});a.forEach(function(g,k){if(m[g]===undefined)m[g]=u.pop();put(k,m[g])})});
var s=h.querySelector('.sunr input'),f=h.querySelector('.flr'),sky=h.querySelector('[data-sky]');function sun(){var t=(s.value-50)/50,a=Math.abs(t);f.style.setProperty('--sk',(-t*38)+'deg');f.style.setProperty('--tx',(-t*17)+'%');f.style.setProperty('--sy',(1+a*.35));f.style.setProperty('--so',(.92-a*.22));sky.setAttribute('fill',t<0?'rgba(150,190,255,'+(-t*.2)+')':'rgba(255,120,30,'+(t*.3)+')')}
s.addEventListener('input',sun);sun();mail()})();