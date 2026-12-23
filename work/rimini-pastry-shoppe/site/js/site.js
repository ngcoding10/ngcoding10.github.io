window.HOURS = [[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]]];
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
(function(){var n=document.querySelector('.notice[data-until]');if(n&&new Date()>new Date(n.dataset.until+'T23:59:59-05:00'))n.remove();
var c=document.querySelector('[data-cakes]');if(c)document.querySelectorAll('[data-cake]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('[data-cake]').forEach(function(x){x.setAttribute('aria-checked',x===b)});c.setAttribute('style',b.dataset.vars);c.dataset.tops=b.dataset.tops;document.querySelectorAll('form.rq select').forEach(function(s){[].forEach.call(s.options,function(o){if(o.text===b.dataset.name)s.value=o.text})});if(innerWidth<960)c.scrollIntoView({block:'center',behavior:'smooth'})})});
var k=document.querySelector('[data-box]');if(!k)return;var q={},l=document.querySelector('.box__list');
function draw(){var ks=Object.keys(q).filter(function(x){return q[x]});l.innerHTML='';if(!ks.length)l.innerHTML='<li class="box__none">Nothing in it yet. Tap a pastry above.</li>';ks.forEach(function(x){var li=document.createElement('li');li.innerHTML='<span></span><button type="button" aria-label="One less">\u2212</button><b></b><button type="button" aria-label="One more">+</button>';li.querySelector('span').textContent=x;li.querySelector('b').textContent=q[x];var b=li.querySelectorAll('button');b[0].onclick=function(){q[x]--;draw()};b[1].onclick=function(){q[x]++;draw()};l.appendChild(li)});k.querySelectorAll('.pc').forEach(function(p){var i=p.querySelector('.pc__q'),v=q[p.dataset.n]||0;i.hidden=!v;i.textContent=v})}
k.querySelectorAll('.pc').forEach(function(p){p.addEventListener('click',function(){q[p.dataset.n]=(q[p.dataset.n]||0)+1;draw()})});
document.querySelector('[data-box-send]').addEventListener('click',function(){var t=Object.keys(q).filter(function(x){return q[x]}).map(function(x){return q[x]+' x '+x});var w=document.getElementById('box-when').value;if(!t.length)t=['(tell us what you would like)'];location.href='mailto:'+k.dataset.box+'?subject='+encodeURIComponent(k.dataset.subject)+'&body='+encodeURIComponent('Hello, I would like to order:\n\n'+t.join('\n')+(w?'\n\nPick up on: '+w:'')+'\n\nName:\nPhone:')})})();(function(){var c=document.querySelector('.case');if(c)c.id='case'})();