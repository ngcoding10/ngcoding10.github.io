window.HOURS = [[["08:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]],[["07:00","19:00"]]];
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
(function(){var I={"Mint":["Mint","#4f8a68","#8cc4a0","#b6dfc2","#dcf2e0","#7a3b22"],"Pink":["Pink","#b04a72","#ec91b0","#f8b8cc","#fde0e9","#8c1f45"],"Butter":["Butter","#a8842c","#ecd07c","#f7e6ac","#fdf5d8","#7a3b22"],"Sky":["Sky","#47789c","#8dbcdc","#b9d9ee","#e0f0fa","#1d3f66"],"Lilac":["Lilac","#74589c","#b39ad6","#d3c2ea","#ece3f7","#4a2a78"],"White":["White","#a99c90","#e4dbd0","#f8f3ec","#ffffff","#b5862a"],"Red":["Red","#7c0f1c","#c22a38","#dc4a55","#f08a8c","#fff2dc"]},S={"Vanilla":["Vanilla","#f3d798","#c99a4a","#fff0c4"],"Chocolate":["Chocolate","#5b3019","#2f160a","#8a5636"],"Orange":["Orange","#f2b04c","#c97a1c","#ffdc9a"],"Red velvet":["Red velvet","#a8202c","#6c0f18","#d4545a"],"Carrot":["Carrot","#c9833c","#8a4d18","#f0b268"]},h=document.querySelector('.hero'),w=document.getElementById('cw');if(!w)return;function v(n){return document.querySelector('[name='+n+']:checked').value}
document.querySelectorAll('[name=icing]').forEach(function(r){r.addEventListener('change',function(){var c=I[r.value];['i0','i1','i2','i3','iw'].forEach(function(k,j){h.style.setProperty('--'+k,c[j+1])})})});
document.querySelectorAll('[name=sponge]').forEach(function(r){r.addEventListener('change',function(){var c=S[r.value];['sp','spd','spl'].forEach(function(k,j){h.style.setProperty('--'+k,c[j+1])})})});
w.addEventListener('input',function(){document.querySelector('[data-words]').textContent=w.value});
function msg(){return'Hello, I would like a cake.\n\nIcing: '+v('icing')+'\nSponge: '+v('sponge')+'\nWords on it: '+(w.value||'none')+'\nFor how many people:\nFor what day:\n\nName:\nPhone:'}
document.querySelector('[data-mail]').addEventListener('click',function(){location.href='mailto:dliozbakery@gmail.com?subject='+encodeURIComponent('Cake order')+'&body='+encodeURIComponent(msg())});
var a=document.querySelector('[data-wa]');if(a)a.addEventListener('click',function(e){e.preventDefault();window.open('https://wa.me/19296583010?text='+encodeURIComponent(msg()),'_blank','noopener')})})();