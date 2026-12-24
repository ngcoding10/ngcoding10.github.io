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

(function(){var r=document.querySelector('[data-qs]');if(!r)return;var q=function(s){return document.querySelector(s)},all=function(s){return document.querySelectorAll(s)},N=8,at=0,cv='sky',nm=q('[data-pn]'),GC={sky:['#a9cbe4','#14304f'],roses:['#efc4ca','#7a3646'],scroll:['#ecd9a4','#6d4c12'],sunset:['#d98652','#fff6e2']},CN={"sky":"Sky","roses":"Roses","scroll":"Gold","sunset":"Sunset"};
function show(){var b=r.querySelector('[data-bo="'+N+'"]'),F=b.querySelectorAll('.lf'),m=F.length;all('[data-bo]').forEach(function(x){x.hidden=x!==b});F.forEach(function(f,i){var t=i<at;f.classList.toggle('tn',t);f.style.zIndex=t?i+1:m-i;});b.style.transform=at===0?'translateX(-50%)':at===m?'translateX(50%)':'translateX(0)';q('[data-where]').textContent=at===0?'Front cover':at===m?'Back page':'Pages '+(at*2)+' and '+(at*2+1);q('[data-go="-1"]').disabled=at===0;q('[data-go="1"]').disabled=at===m}
all('[data-go]').forEach(function(b){b.addEventListener('click',function(){at=Math.max(0,Math.min(N/2,at+ +b.dataset.go));show()})});r.addEventListener('click',function(e){var b=r.getBoundingClientRect();at=Math.max(0,Math.min(N/2,at+(e.clientX-b.left>b.width/2?1:-1)));show()});
all('[data-pp]').forEach(function(b){b.addEventListener('click',function(){N=+b.dataset.pp;at=Math.min(at,1);all('[data-pp]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});show();link()})});
function name(){var v=nm.value.trim(),a,b;if(!v){a='Your loved';b='one’s name'}else{var w=v.split(/\s+/);if(w.length<2||v.length<11){a=v;b=''}else{var k=1,best=99;for(var i=1;i<w.length;i++){var z=Math.max(w.slice(0,i).join(' ').length,w.slice(i).join(' ').length);if(z<best){best=z;k=i}}a=w.slice(0,k).join(' ');b=w.slice(k).join(' ')}}var fs=Math.min(17,17*13/Math.max(a.length,b.length,1));all('[data-n1]').forEach(function(t){t.textContent=a;t.setAttribute('font-size',fs)});all('[data-n2]').forEach(function(t){t.textContent=b;t.setAttribute('font-size',fs)});link()}nm.addEventListener('input',name);
all('[data-cb]').forEach(function(b){b.addEventListener('click',function(){cv=b.dataset.cb;all('[data-cb]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});all('[data-cv]').forEach(function(x){x.style.display=x.dataset.cv===cv?'':'none'});var g=q('[data-gs]');if(g){g.style.setProperty('--cv',GC[cv][0]);g.style.setProperty('--ci',GC[cv][1])}if(at===N/2)at=0;show();link()})});
function link(){var l=q('[data-gl]');if(!l)return;var a=[];all('[data-gs] input:checked').forEach(function(x){a.push('- '+x.value)});var v=nm.value.trim();l.href='mailto:info@kkimprinting.com?subject='+encodeURIComponent('Programs'+(v?' for '+v:''))+'&body='+encodeURIComponent('Hello,\n\nI would like to ask about:\n- Programs, '+N+' pages, cover like "'+CN[cv]+'"\n'+a.join('\n')+(a.length?'\n':'')+'\nName: '+v+'\nDate of the service: \nMy phone: \n')}
all('[data-gs] input').forEach(function(x){x.addEventListener('change',link)});name();show()})();