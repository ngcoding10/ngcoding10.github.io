window.HOURS = [null,[["09:30","17:00"]],[["09:30","17:00"]],[["09:30","17:00"]],[["09:30","17:00"]],[["09:30","17:00"]],null];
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

window.REFRAME={"l":[{"id":"back","n":"Backing","d":"Backing and hanging hardware. When they wear out they can be replaced without a new frame."},{"id":"art","n":"Your picture","d":"Held by small hinges at the top. If an old hinge has let go and the picture has slipped, it can be rehinged."},{"id":"mat","n":"Mat","d":"Mat and glue without acid or lignin, so the paper they touch does not get damaged."},{"id":"glass","n":"Glazing","d":"UV-filtering glazing holds back the light that fades a picture for good."},{"id":"frame","n":"Frame","d":"Made to order for your picture. Older frames can be repaired too."}]};
(function(){
  var X=window.REFRAME,U=window.MOULD,s=document.querySelector('[data-reframe]');if(!s)return;var kind=s.dataset.reframe;
  function $(q){return s.querySelectorAll(q);}function press(l,on){l.forEach(function(x){x.setAttribute('aria-pressed',x===on);});}
  function hide(sel,v){document.querySelectorAll(sel).forEach(function(i){i.value=v;});}
  if(kind==='single'){var st={m:0,t:0,p:0,w:0};
    var draw=function(){var m=X.m[st.m],t=X.t[st.t],o=JSON.parse(JSON.stringify(X.p[st.p].o));o.id='rf'+st.m+st.t+st.p;o.p=m.p;o.m=m.m;o.rail=Math.round(560*(m.r||.08));o.mat=t[1]?{c:t[1],w:t[3]||52,c2:t[2]}:null;s.querySelector('[data-hang]').innerHTML=U.framed(o);var w=X.w[st.w];s.style.setProperty('--wall',w[1]);s.style.setProperty('--wallink',w[2]);
      var n={m:m.n,t:t[0],p:X.p[st.p].n,w:w[0]};for(var k in n)s.querySelector('[data-o='+k+']').textContent=n[k];hide('input[name="Frame idea"]',m.n+' frame, '+t[0].toLowerCase());};
    ['m','t','p','w'].forEach(function(k){var l=$('[data-'+k+']');l.forEach(function(b){b.addEventListener('click',function(){st[k]=+b.dataset[k];press(l,b);draw();});});});}
  if(kind==='layers'){var g=s.querySelector('[data-gap]'),iso=s.querySelector('.rl__iso'),bs=$('.rl__list [data-l]');g.addEventListener('input',function(){iso.style.setProperty('--open',g.value/100);if(g.value<8){s.classList.remove('pick');press(bs,null);}});
    bs.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')==='true';s.classList.toggle('pick',!on);press(bs,on?null:b);$('.pl').forEach(function(p){p.classList.toggle('on',p.dataset.l===b.dataset.l);});s.querySelector('[data-say]').textContent=X.l[+b.dataset.l].d;if(+g.value<40){g.value=100;iso.style.setProperty('--open',1);}});});}
  if(kind==='salon'){var ps=$('[data-i]');ps.forEach(function(b){b.addEventListener('click',function(){press(ps,b);var q=X.l[+b.dataset.i];s.querySelector('[data-n]').textContent=q.n;s.querySelector('[data-d]').textContent=q.d;hide('input[name="What is it?"]',q.n);});});}
  if(kind==='window'){var ts=$('[data-i]');ts.forEach(function(b){b.addEventListener('click',function(){press(ts,b);var q=X.l[+b.dataset.i];s.querySelector('[data-hang]').innerHTML=U.framed(q.o);s.querySelector('[data-d]').textContent=q.d;hide('input[name="What is it?"]',q.n);});});}
})();
(function(){var s=document.querySelector('[data-rp]');if(!s)return;var c=document.querySelectorAll('[data-f]'),g=document.querySelector('[data-rp-go]');function u(){var l=[];c.forEach(function(x){s.classList.toggle(x.dataset.f,x.checked);if(x.checked)l.push('- '+x.value);});g.href='mailto:info@eastframes.com?subject='+encodeURIComponent('Frame repair')+'&body='+encodeURIComponent('My frame needs some work:\n'+l.join('\n')+'\n\nSize of the frame: \n\n(Attach a photo if you can.)');}c.forEach(function(x){x.addEventListener('change',u);});u();})();