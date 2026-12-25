window.HOURS = [[["09:00","24:00"]],[["07:30","24:00"]],[["07:30","24:00"]],[["07:30","24:00"]],[["07:30","24:00"]],[["07:30","25:00"]],[["09:00","25:00"]]];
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
(function(){var f=document.querySelector('[data-pick=pie]');if(!f)return;var art=document.querySelector('.hero');
  f.addEventListener('change',function(e){var i=e.target;if(i.name!=='pie')return;art.querySelectorAll('[data-top]').forEach(function(g){if(g.getAttribute('data-top')===i.value)g.removeAttribute('hidden');else g.setAttribute('hidden','')});
    var s=f.querySelector('.ch__say');if(s){s.querySelector('[data-n]').textContent=i.dataset.n;s.querySelector('[data-p]').textContent=i.dataset.p;s.querySelector('[data-d]').textContent=i.dataset.d}})})();
(function(){var box=document.querySelector('.ad');if(!box)return;var lo=+box.dataset.lo,hi=+box.dataset.hi,k=["sun","mon","tue","wed","thu","fri","sat"],bt=box.querySelectorAll('[data-day]');function c(h){h=h%24===0&&h?24:h;if(h===24)return'midnight';var m=Math.round(h%1*60),q=Math.floor(h);return((q+11)%12+1)+(m?':'+m:'')+(q%24>=12?' PM':' AM')}
function ny(){return new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}))}
function go(i){var n=ny(),h=n.getHours()+n.getMinutes()/60,t=n.getDay()===i;bt.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.day===i)});box.querySelectorAll('.ad__r').forEach(function(r){var v=JSON.parse(r.dataset.days)[k[i]],e=r.querySelector('em'),b=r.querySelector('i'),u=r.querySelector('u');r.classList.toggle('off',!v);r.classList.toggle('now',!!(t&&v&&h>=v[0]&&h<v[1]));if(v){b.style.left=(v[0]-lo)/(hi-lo)*100+'%';b.style.width=(v[1]-v[0])/(hi-lo)*100+'%';e.textContent=c(v[0])+' to '+c(v[1])}else{b.style.width='0';e.textContent='Not today'}if(!t&&!v)e.textContent='Not this day';u.hidden=!(t&&h>=lo&&h<=hi);u.style.left=(h-lo)/(hi-lo)*100+'%'})}
bt.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.day)})});go(ny().getDay())})();
(function(){if(!matchMedia('(max-width:759px)').matches)return;var N=1,P={},G=[].slice.call(document.querySelectorAll('.mn__g')),I=document.querySelector('.mn__find input');G.forEach(function(g){var h=g.querySelector('h3');if(!h)return;var pt=g.closest('.mn__part'),k=pt?pt.id:'a';P[k]=(P[k]||0)+1;var first=P[k]<=N,b=document.createElement('button');b.type='button';b.className='q2f';b.textContent=h.textContent;h.textContent='';h.appendChild(b);function set(o){b.setAttribute('aria-expanded',o);g.classList.toggle('q2-shut',!o)}set(first);b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});g.q2=set;g.q1=first});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(t&&t.q2)t.q2(true)},true);if(I)I.addEventListener('input',function(){var q=I.value.trim();G.forEach(function(g){if(g.q2)g.q2(q?true:g.q1)})})})();