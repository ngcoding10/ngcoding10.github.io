window.HOURS = [[["07:00","17:00"]],[["07:00","22:00"]],[["07:00","22:00"]],[["07:00","22:00"]],[["07:00","22:00"]],[["07:00","22:00"]],[["07:00","22:00"]]];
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

(function(){var root=document.querySelector('.cm');if(!root)return;var $=function(s,e){return [].slice.call((e||root).querySelectorAll(s))};
  var tabs=$('.cm__tabs button'),parts=$('.cm__part'),find=root.querySelector('.cm__find input'),none=root.querySelector('.cm__none'),ck=root.querySelector('.ck'),list=root.querySelector('.ck__l'),order=[];
  function show(id,user){tabs.forEach(function(t){var on=t.dataset.part===id;t.setAttribute('aria-pressed',on);if(on){var n=t.parentNode;n.scrollLeft=t.offsetLeft-(n.clientWidth-t.offsetWidth)/2}});parts.forEach(function(p){p.hidden=p.id!=='c-'+id});if(user){var y=root.getBoundingClientRect().top;if(y<60)window.scrollBy({top:y-66})}}
  tabs.forEach(function(t){t.addEventListener('click',function(){find.value='';filter();show(t.dataset.part,1)})});
  var h=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));h=h.getHours()+h.getMinutes()/60;var first=tabs.filter(function(t){return t.dataset.until&&h< +t.dataset.until})[0]||tabs[0];show(first.dataset.part);
  function filter(){var q=find.value.trim().toLowerCase(),any=0;if(!q){parts.forEach(function(p){$('.cat',p).forEach(function(c){c.hidden=false;c.open=c.hasAttribute('data-open');$('li',c).forEach(function(l){l.hidden=false})})});none.hidden=true;show((tabs.filter(function(t){return t.getAttribute('aria-pressed')==='true'})[0]||first).dataset.part);return}
    parts.forEach(function(p){var ph=0;$('.cat',p).forEach(function(c){var t=c.querySelector('summary').textContent.toLowerCase().indexOf(q)>-1,n=0;$('li',c).forEach(function(l){var ok=t||l.textContent.toLowerCase().indexOf(q)>-1;l.hidden=!ok;n+=ok});c.hidden=!n;c.open=!!n;ph+=n});p.hidden=!ph;any+=ph});none.hidden=!!any}
  find.addEventListener('input',filter);
  function paint(){var sum=0,n=0;list.innerHTML='';order.forEach(function(o,i){sum+=o.p*o.q;n+=o.q;var li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('b'),x=document.createElement('button');s.textContent=(o.q>1?o.q+' ':'')+o.n;b.textContent=(o.p*o.q).toFixed(2);x.type='button';x.textContent='\u2212';x.setAttribute('aria-label','Take off one '+o.n);x.addEventListener('click',function(){o.q--;if(!o.q)order.splice(i,1);paint()});li.append(s,b,x);list.append(li)});
    if(!n){list.innerHTML='<li class="ck__e" style="display:block">Tap a price to add it.</li>'}
    $('.add').forEach(function(a){var o=order.filter(function(o){return o.b===a})[0];if(o)a.dataset.q=o.q;else delete a.dataset.q});
    $('[data-sum]').forEach(function(e){e.textContent='$'+sum.toFixed(2)});root.querySelector('[data-count]').textContent=n+(n===1?' item':' items')+' on your check';ck.classList.toggle('has',!!n);if(!n)ck.classList.remove('open')}
  $('.add').forEach(function(a){a.addEventListener('click',function(){var o=order.filter(function(o){return o.b===a})[0];if(o)o.q++;else order.push({b:a,n:a.dataset.n,p:+a.dataset.p,q:1});paint()})});
  root.querySelector('.ck__tog').addEventListener('click',function(){this.setAttribute('aria-expanded',ck.classList.toggle('open'))});paint();
})();