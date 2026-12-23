window.HOURS = [null,[["9:30","17:45"]],[["9:30","17:45"]],[["9:30","17:45"]],[["9:30","17:45"]],[["9:30","17:45"]],[["9:30","17:45"]]];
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

(function(){var s=document.querySelector('.su'),P=[["Ivory","#fbf4e4"],["White","#ffffff"],["Blush","#f7dcd8"],["Pale blue","#dbe6f1"]],L=["Garden","Marbled","Stripe","Dots","Plaid"],M=[["Engraved","engrave","Engraving: the letters are cut into a metal plate and stand up from the paper, crisp and fine."],["Thermography","thermo","Thermography: powder is melted onto wet ink, so the letters come up raised and a little glossy."],["Letterpress","press","Letterpress: the letters are pressed down into thick, soft paper."],["Foil","foil","Foil: a thin metallic layer is stamped on with heat."]],I=[["Plum","#4a1f66"],["Navy","#1b2f5c"],["Forest","#1f5040"],["Charcoal","#33303a"]],st={p:0,l:0,m:0,i:0},n=document.querySelector('[data-names-in]');if(s){
var names=function(){var a=n.value.split(/\s*(?:&|\band\b)\s*/i).filter(Boolean).slice(0,2);s.querySelectorAll('[data-names]').forEach(function(g){var A=g.querySelector('[data-n0]'),B=g.querySelector('[data-n1]'),am=g.querySelector('.a'),one=a.length<2;A.textContent=a[0]||'';B.textContent=a[1]||'';am.style.display=one?'none':'';A.setAttribute('y',one?300:238);[A,B].forEach(function(t){var l=t.textContent.length;t.setAttribute('font-size',l>14?34:l>10?42:l>7?52:62)})})};
var draw=function(){s.querySelectorAll('[data-pp]').forEach(function(e){e.style.fill=P[st.p][1]});s.querySelector('[data-ln]').setAttribute('fill','url(#sl'+st.l+')');var g=s.querySelector('[data-ink]');g.setAttribute('class','m-'+M[st.m][1]);g.style.setProperty('--i',I[st.i][1]);document.querySelector('[data-say]').textContent=M[st.m][2];
document.querySelector('[data-send]').href='mailto:info@blackerandkooby.com?subject='+encodeURIComponent('Invitation idea')+'&body='+encodeURIComponent('Hello,\n\nI tried this on your website:\nNames: '+n.value+'\nPaper: '+P[st.p][0]+'\nLiner: '+L[st.l]+'\nInk: '+(M[st.m][1]==='foil'?'gold foil':I[st.i][0])+'\nPrinting: '+M[st.m][0]+'\n\nThe event is on: \nHow many: ')};
document.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){st[b.dataset.k]=+b.dataset.i;document.querySelectorAll('[data-k='+b.dataset.k+']').forEach(function(z){z.setAttribute('aria-pressed',z===b)});draw()})});n.addEventListener('input',function(){names();draw()});names();draw();}
var t=document.querySelector('[data-dates]');if(t){var C=JSON.parse(t.dataset.dates),q=t.querySelector('#dt-d'),g=t.querySelector('#dt-g');var up=function(){var v=q.value.split('-'),E=new Date(+v[0],+v[1]-1,+v[2]);t.querySelectorAll('[data-dr]').forEach(function(b,i){if(isNaN(E)){b.textContent='Pick a date';return}var x=new Date(E);x.setDate(x.getDate()-C.w[i]*7);b.textContent=x.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})});var o=t.querySelector('[data-dg]');if(o)o.textContent=(Math.max(1,Math.round(+g.value)||1)+C.extra)+' or more'};q.addEventListener('input',up);if(g)g.addEventListener('input',up);up();}})();