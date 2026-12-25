window.HOURS = [null,[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","13:00"]],null];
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

(function(){var s=document.querySelector('[data-sign]');if(!s)return;var K={};
  function fit(){s.querySelectorAll('[data-fit]').forEach(function(f){var t=f.firstElementChild;t.style.transform='none';var bx=f.closest('.lb,.k,.ch__sign,.vn__in'),W=f.clientWidth*.94,H=bx?bx.clientHeight:0;if(!W)return;var k=W/t.offsetWidth,v=H?H*.78/t.offsetHeight:9;k=Math.min(k,v,f.closest('.k')?1.5:9);t.style.transform='scale('+k+')';f.style.height=t.offsetHeight*k+'px';});document.querySelectorAll('[data-echo]').forEach(function(e){var p=e.parentNode;e.style.transform='none';var q=Math.min(1.5,p.clientWidth/Math.max(1,e.scrollWidth));e.style.transform='scale('+q+')';});}
  var i=s.querySelector('[data-type]');function put(){var v=i.value.trim()||i.defaultValue;s.querySelectorAll('[data-t]').forEach(function(t){t.textContent=v;});document.querySelectorAll('[data-echo]').forEach(function(t){t.textContent=v;});document.querySelectorAll('input[name="Words on the sign"]').forEach(function(t){t.value=i.value.trim()===i.defaultValue?'':v;});fit();}
  i.addEventListener('input',put);i.addEventListener('keydown',function(e){if(e.key==='Enter')i.blur();});
  function group(sel,fn){var l=s.querySelectorAll(sel);l.forEach(function(b){b.addEventListener('click',function(){l.forEach(function(x){x.setAttribute('aria-pressed',x===b);});fn(b);fit();});});}
  function lum(c){var n=parseInt(c.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11;}
  group('[data-col]',function(b){document.documentElement.style.setProperty('--signc',b.dataset.col);s.style.setProperty('--c',b.dataset.col);s.style.setProperty('--aink',lum(b.dataset.col)>150?'#16181c':'#fff');});
  group('[data-light]',function(b){s.dataset.light=b.dataset.light;});group('[data-kind]',function(b){s.dataset.kind=b.dataset.kind;s.querySelector('[data-say]').textContent=K[b.dataset.kind];});group('[data-time]',function(b){s.dataset.time=b.dataset.time;});
  var p=s.querySelector('[data-peel]');if(p)p.addEventListener('input',function(){s.style.setProperty('--peel',(p.value*.94+3)+'%');});
  s.style.setProperty('--aink',lum(s.style.getPropertyValue('--c').trim())>150?'#16181c':'#fff');fit();if(document.fonts)document.fonts.ready.then(fit);window.addEventListener('resize',fit);
})();
(function(){var s=document.querySelector('[data-fc]');if(!s)return;var st={k:'v',f:'AI'};
var V={AI:1,EPS:1,CDR:1};function say(){var a,b;if(V[st.f]){a='That works.';b=st.k==='v'?'Vector art is what the cutting machines need. Turn the text into outlines before you save it.':'Good for print at any size. Turn the text into outlines before you save it.';}
else if(st.f==='PDF'){a='Maybe.';b=st.k==='v'?'Only if it is a true vector PDF. If you are not sure how it was made, send the original file your designer worked in.':'Yes if it is final, full size, with bleeds, and needs no changes. Otherwise send the original file.';}
else if(st.k==='v'){a='Not for this one.';b='Cut and built signs need vector art, such as AI, EPS or CDR. Ask whoever designed the logo for that version.';}
else if(st.f==='PNG'){a='Ask first.';b='PNG is not on the shop’s list. Send the layered original if there is one, or call.';}
else if(st.f==='JPG'){a='Sometimes.';b='A JPG is fine when it is a stock photo at full size. For a logo, send the original artwork.';}
else{a='That works.';b='Full size at 300 ppi, in CMYK, with the layers kept in a PSD.';}
s.querySelector('[data-a]').innerHTML='<b>'+a+'</b> <span>'+b+'</span>';}
s.querySelectorAll('[data-g]').forEach(function(g){var l=g.querySelectorAll('button');l.forEach(function(b){b.addEventListener('click',function(){l.forEach(function(x){x.setAttribute('aria-pressed',x===b);});st[g.dataset.g]=b.dataset.v;say();});});});})();
(function(){var i=document.querySelector('[data-type]');if(i)i.maxLength=24})();