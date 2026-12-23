window.HOURS = [null,[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["08:00","18:00"]]];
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
  var r=document.querySelector('.rail');
  if(r){var s=r.querySelector('.rail__s'),b=[].slice.call(s.children),D=JSON.parse(r.querySelector('script').textContent),p=document.querySelector('.tkt__p'),cur=-1,last=0,bar=r.querySelector('.rail__t');
    function mid(){var c=s.scrollLeft+s.clientWidth/2,k=0,m=1e9;b.forEach(function(x,i){var q=Math.abs(x.offsetLeft+x.offsetWidth/2-c);if(q<m){m=q;k=i}});return k}
    function show(i){if(i===cur)return;cur=i;b.forEach(function(x,j){x.classList.toggle('on',i===j)});p.innerHTML='<strong>'+D[i][0]+'</strong><em>'+D[i][1]+'</em><span>'+D[i][2]+'</span>'}
    function go(i,j){i=(i+b.length)%b.length;var x=b[i],l=x.offsetLeft+x.offsetWidth/2-s.clientWidth/2;s.scrollTo({left:l,behavior:j?'auto':'smooth'})}
    var t;s.addEventListener('scroll',function(){var d=s.scrollLeft-last;last=s.scrollLeft;bar.style.setProperty('--run',-s.scrollLeft+'px');s.style.setProperty('--sw',Math.max(-7,Math.min(7,d*.35))+'deg');clearTimeout(t);t=setTimeout(function(){s.style.setProperty('--sw','0deg')},70);show(mid())},{passive:true});
    b.forEach(function(x,i){x.addEventListener('click',function(){go(i)})});var a=document.querySelectorAll('.tkt>button');a[0].addEventListener('click',function(){go(cur-1)});a[1].addEventListener('click',function(){go(cur+1)});
    var st=+r.dataset.start;function init(){go(st,true);show(st)}init();window.addEventListener('load',init);window.addEventListener('resize',function(){go(cur,true)})}
  var f=document.querySelector('.slip');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var l=[].slice.call(f.querySelectorAll('input:checked')).map(function(x){return '- '+x.value});location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent('Hello,\n\nI would like to bring in:\n'+(l.length?l.join('\n'):'- ')+'\n\nCan you tell me the price and when it would be ready?\n\nName:\nPhone:')})}
  document.querySelectorAll('.fix').forEach(function(x){var g=[].slice.call(x.querySelectorAll('.fix__g')),k=[].slice.call(x.querySelectorAll('.fix__k button')),t=x.querySelector('.fix__t');
    function pin(p){x.querySelectorAll('.pin').forEach(function(q){q.setAttribute('aria-pressed',q===p)});t.querySelector('strong').textContent=p.dataset.l;t.querySelector('p').textContent=p.dataset.t}
    x.querySelectorAll('.pin').forEach(function(p){p.addEventListener('click',function(){pin(p)})});k.forEach(function(b,i){b.addEventListener('click',function(){k.forEach(function(c){c.setAttribute('aria-pressed',c===b)});g.forEach(function(q,j){q.hidden=i!==j});pin(g[i].querySelector('.pin'))})})});
  document.querySelectorAll('.days').forEach(function(u){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay(),q=u.querySelector('[data-d="'+n+'"]');q.classList.add('now');u.parentNode.querySelector('.days__s').textContent=q.classList.contains('in')?u.dataset.yes:u.dataset.no.replace('{day}',(function(){for(var i=1;i<8;i++){var z=u.querySelector('[data-d="'+(n+i)%7+'"]');if(z.classList.contains('in'))return i===1?'tomorrow':z.dataset.n}})())});
})();