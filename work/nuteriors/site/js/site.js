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

(function(){
  function cover(root,id){root.querySelectorAll('[data-o]').forEach(function(e){e.setAttribute(e.dataset.s?'stroke':'fill','url(#fab-'+id+'-'+e.dataset.o+')');});root.querySelectorAll('[data-iso]').forEach(function(e){e.setAttribute('href','#fab-'+id+'-0');});}
  document.querySelectorAll('[data-recover]').forEach(function(s){
    var each=s.hasAttribute('data-each');
    s.querySelectorAll('[data-fab]').forEach(function(b){b.addEventListener('click',function(){
      s.querySelectorAll('[data-fab]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});
      var t=each?s.querySelectorAll('[data-seat][aria-pressed=true]'):s.querySelectorAll('[data-piece]');
      Array.prototype.forEach.call(t,function(p){cover(p,b.dataset.fab);p.dataset.now=b.dataset.fab;});
      s.querySelectorAll('[data-fabric-name]').forEach(function(n){n.textContent=b.getAttribute('aria-label');});
      document.querySelectorAll('input[name="Fabric idea"]').forEach(function(i){i.value=b.getAttribute('aria-label');});
    });});
    s.querySelectorAll('[data-seat]').forEach(function(b){b.addEventListener('click',function(){s.querySelectorAll('[data-seat]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});});});
    function group(sel,fn){s.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(){s.querySelectorAll(sel).forEach(function(x){x.setAttribute('aria-pressed',x===b);});fn(b);});});}
    group('[data-wood]',function(b){s.style.setProperty('--wood',b.dataset.wood);});
    group('[data-style-set]',function(b){s.dataset.style=b.dataset.styleSet;});
    group('[data-layout-set]',function(b){s.dataset.layout=b.dataset.layoutSet;});
    var r=s.querySelector('.ba__in');if(r)r.addEventListener('input',function(){r.parentNode.style.setProperty('--cut',r.value+'%');});
  });
})();
(function(){var f=document.querySelector('.ms__f');if(!f)return;var room=document.querySelector('.ms__room'),wall=document.querySelector('[data-wall]'),w=f.elements.w,h=f.elements.h,area=f.querySelector('[data-area]');
function go(){var W=+w.value,H=+h.value;w.nextElementSibling.textContent=W+' ft';h.nextElementSibling.textContent=H+' ft';area.textContent=Math.round(W*H*10)/10;var u=Math.min((room.clientWidth-28)/(W+3.2),(room.clientHeight-20)/Math.max(H,6.4));room.style.setProperty('--u',u+'px');wall.style.width=W*u+'px';wall.style.height=H*u+'px';}
[w,h].forEach(function(i){i.addEventListener('input',go);});addEventListener('resize',go);go();
document.querySelectorAll('.hw [data-fab]').forEach(function(b){b.addEventListener('click',function(){wall.querySelector('rect').setAttribute('fill','url(#fab-'+b.dataset.fab+'-0)');});});
f.addEventListener('submit',function(e){e.preventDefault();var q=function(s){var x=document.querySelector(s+'[aria-pressed=true]');return x?(x.getAttribute('aria-label')||x.textContent):'';};var l=['Wall: '+w.value+' ft wide by '+h.value+' ft high ('+area.textContent+' square feet)','Panels: '+q('[data-layout-set]'),'Material idea: '+q('[data-fab]'),'','Where it is and when I need it:','','My name and phone:'];location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Wall upholstery')+'&body='+encodeURIComponent(l.join(String.fromCharCode(10)));});})();