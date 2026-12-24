window.HOURS = [[["11:00","24:00"]],[["11:00","24:00"]],[["11:00","24:00"]],[["11:00","24:00"]],[["11:00","24:00"]],[["11:00","24:00"]],[["11:00","24:00"]]];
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

document.querySelectorAll('.hours td').forEach(function(t){var p=t.textContent.split(', ');if(p.length>1)t.innerHTML='<span>'+p.join('</span><br><span>')+'</span>'});
(function(){
  var bars=[].slice.call(document.querySelectorAll('.mn__nav'));
  function centre(nav,el){nav.scrollLeft=el.offsetLeft-(nav.clientWidth-el.offsetWidth)/2}
  bars.forEach(function(nav){
    var tabs=[].slice.call(nav.querySelectorAll('[role=tab]'));
    if(tabs.length){
      var pick=function(t,user){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById('p-'+x.dataset.part).hidden=!on});centre(nav,t);
        if(user){var bar=nav.closest('.mn__bar'),y=bar.parentNode.querySelector('.mn__part:not([hidden])').getBoundingClientRect().top;if(y<100)window.scrollBy({top:y-bar.offsetHeight-66})}};
      tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t,1)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();pick(n,1)}})});
      var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=ny.getDay(),m=ny.getHours()*60+ny.getMinutes();
      var mins=function(s){s=s.split(':');return s[0]*60+ +s[1]};
      tabs.some(function(t){if(!t.dataset.when)return false;var w=JSON.parse(t.dataset.when);if(w.days.indexOf(d)>-1&&m>=mins(w.from)-60&&m<mins(w.to)){pick(t);return true}});
      return;
    }
    var links=[].slice.call(nav.querySelectorAll('a')),to=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}),now=-1,wait;
    function spy(){var best=0,top=-1e9;to.forEach(function(e,i){var q=e.getBoundingClientRect();if(q.top<190&&q.top>top+4){top=q.top;best=i}});if(best!==now){now=best;links.forEach(function(a,i){a.classList.toggle('on',i===best)});centre(nav,links[best])}}
    links.forEach(function(a,i){a.addEventListener('click',function(){clearTimeout(wait);wait=setTimeout(function(){now=i;links.forEach(function(x,j){x.classList.toggle('on',j===i)});centre(nav,a)},700)})});
    addEventListener('scroll',function(){requestAnimationFrame(spy)},{passive:true});spy();
  });
})();
(function(){document.querySelectorAll('.sec--menu').forEach(function(sec){var box=sec.querySelector('.mn__find input');if(!box)return;var parts=[].slice.call(sec.querySelectorAll('.mn__part')),none=sec.querySelector('.mn__none'),bar=sec.querySelector('.mn__bar'),was=null;
  var flat=function(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
  box.addEventListener('input',function(){var q=flat(box.value.trim()),any=0;sec.classList.toggle('finding',!!q);bar.hidden=!!q;
    if(q&&!was)was=parts.map(function(p){return p.hidden});
    parts.forEach(function(p,i){var n=0;p.querySelectorAll('.mn__g').forEach(function(g){var all=q&&flat(g.querySelector('h3').textContent).indexOf(q)>-1,k=0;g.querySelectorAll('li').forEach(function(l){var ok=!q||all||flat(l.textContent).indexOf(q)>-1;l.hidden=!ok;k+=ok});g.hidden=!k;n+=k});any+=n;if(q)p.hidden=!n});
    if(!q&&was){parts.forEach(function(p,i){p.hidden=was[i]});was=null}
    none.hidden=!q||!!any});
})})();
(function(){var H={"heel":58,"pickles":15,"lettuce":24,"tomato":24,"beef":66,"turkey":62,"beyond":64,"sweet":62,"cheddar":9,"swiss":9,"pepperjack":9,"american":9,"vegan":9,"bacon":20,"guac":24,"egg":30,"mushroom":24,"onion":22,"jalapeno":18,"crown":150},base=13,svg=document.querySelector('.brg');if(!svg)return;var pk=document.querySelector('.pk'),L=[].slice.call(svg.querySelectorAll('[data-lay]'));
function go(){var on={heel:1,crown:1},sum=base,w=[];["pickles","lettuce","tomato"].forEach(function(k){on[k]=1});pk.querySelectorAll('input:checked').forEach(function(i){if(i.value)on[i.value]=1;sum+=+i.dataset.c;if(i.value)w.push(i.dataset.n)});var y=0;L.forEach(function(g){var k=g.dataset.lay,o=!!on[k];g.classList.toggle('off',!o);g.style.transform='translateY('+y+'px)';if(o)y-=H[k]});document.querySelector('[data-sum]').textContent='$'+sum;document.querySelector('[data-what]').textContent=w.join(', ')}
pk.addEventListener('change',go);go()})();