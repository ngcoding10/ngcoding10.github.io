window.HOURS = [[["10:00","22:00"]],[["10:00","22:00"]],[["10:00","22:00"]],[["10:00","22:00"]],[["10:00","22:00"]],[["10:00","22:00"]],[["10:00","22:00"]]];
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

(function(){var s=document.querySelector('[data-press]');if(s){var sv=s.querySelector('[data-sheet]');s.querySelectorAll('[data-ink]').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);s.querySelector('.plate--'+b.dataset.ink).classList.toggle('off',!on);sv.classList.toggle('off-'+b.dataset.ink,!on);});});}
var r=document.querySelector('[data-roll]');if(r){var l=r.querySelectorAll('[data-b]'),p=r.querySelector('.pr__ban');l.forEach(function(b){b.addEventListener('click',function(){l.forEach(function(x){x.setAttribute('aria-pressed',x===b);});p.style.setProperty('--b',b.dataset.b);p.style.setProperty('--bi',b.dataset.bi);});});}
var q=document.querySelector('[data-cq]');if(!q)return;var J=JSON.parse(document.getElementById('cq-data').textContent),j=0,o=0,n=q.querySelector('input'),os=q.querySelector('[data-opts]');
function m(v){return '$'+v.toFixed(2);}function row(a,b){return '<p><span>'+a+'</span><span>'+b+'</span></p>';}
function draw(){var J1=J[j],O=J1.opts[o],k=Math.max(1,Math.min(999,Math.round(+n.value)||1)),f=O.first==null?O.each:O.first,h='',tot;if(O.first!=null){tot=O.first+(k-(O.pack||1))*O.each;if(O.pack&&k<=O.pack)tot=O.first;h+=row(O.pack?'First '+O.pack:'First '+J1.unit,m(O.first));var rest=Math.max(0,k-(O.pack||1));if(rest)h+=row(rest+' more at '+m(O.each),m(rest*O.each));}else{tot=k*O.each;h+=row(k+' at '+m(O.each),m(tot));}
q.querySelector('[data-tk]').innerHTML='<p><span><b>'+J1.n+'</b>, '+O.n.replace(/^[A-Z](?=[a-z])/,function(c){return c.toLowerCase();})+'</span><span>x '+k+'</span></p>'+h+'<strong><span>Before tax</span><b>'+m(tot)+'</b></strong><small>'+(J1.bulk&&k>=50?J1.bulk:J1.note||'')+'</small>';}
function opts(){os.innerHTML=J[j].opts.map(function(x,i){return '<button type="button" data-o="'+i+'" aria-pressed="'+(i===o)+'">'+x.n+'</button>';}).join('');os.style.display=q.querySelector('[data-oh]').style.display=J[j].opts.length<2?'none':'';}
q.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.j){j=+b.dataset.j;o=0;q.querySelectorAll('[data-j]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});opts();}else if(b.dataset.o){o=+b.dataset.o;opts();}else if(b.dataset.d)n.value=Math.max(1,(+n.value||1)+ +b.dataset.d);draw();});n.addEventListener('input',draw);draw();})();
(function(){var k=document.querySelector('[data-kits]');if(!k)return;var B=k.querySelectorAll('[data-kt]'),L=k.querySelectorAll('[data-kl]'),g=k.querySelector('[data-kgo]'),n=0;function up(){var x=[].map.call(L[n].querySelectorAll('input:checked'),function(i){return'- '+i.value});g.href='mailto:'+k.dataset.kits+'?subject='+encodeURIComponent('Printing for '+B[n].textContent.toLowerCase())+'&body='+encodeURIComponent('Hello,\n\nI need a quote for:\n'+x.join('\n')+'\n\nMy name and phone: ')}
B.forEach(function(b,i){b.addEventListener('click',function(){n=i;B.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});L.forEach(function(x,j){x.hidden=i!==j});up()})});k.addEventListener('change',up);up()})();