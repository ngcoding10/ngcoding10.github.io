window.HOURS = [[["07:00","20:00"]],[["07:00","21:00"]],[["07:00","21:00"]],[["07:00","21:00"]],[["07:00","21:00"]],[["07:00","21:00"]],[["07:00","20:00"]]];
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
(function(){var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];function c(t){var p=t.split(':'),h=+p[0];return((h+11)%12+1)+(p[1]==='00'?'':':'+p[1])+(h>=12?' PM':' AM')}function m(t){t=t.split(':');return t[0]*60+ +t[1]}
function go(){var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=ny.getDay(),n=ny.getHours()*60+ny.getMinutes();document.querySelectorAll('[data-hrs]').forEach(function(e){var H=JSON.parse(e.dataset.hrs),t=H[d]&&H[d][0],s='closed',x='',i;if(t&&n>=m(t[0])&&n<m(t[1])){s='open';x='Open now, until '+c(t[1])}else if(t&&n<m(t[0]))x='Closed now, opens today at '+c(t[0]);for(i=1;i<8&&!x;i++){var q=H[(d+i)%7];if(q)x='Closed now, opens '+(i===1?'tomorrow':D[(d+i)%7])+' at '+c(q[0][0])}e.setAttribute('data-open-status',s);e.firstElementChild.textContent=x})}go();setInterval(go,60000)})();
(function(){var b=document.querySelector('.bw');if(!b)return;function pick(v){b.querySelector('.bw__c').setAttribute('mask','url(#b'+v+')');b.querySelectorAll('[data-crumbs]').forEach(function(c){c.style.display=c.dataset.crumbs===v?'':'none'});document.querySelectorAll('[data-side]').forEach(function(s){s.hidden=s.dataset.side!==v});document.querySelectorAll('[name=side]').forEach(function(r){r.checked=r.value===v})}
document.querySelectorAll('[name=side]').forEach(function(r){r.addEventListener('change',function(){pick(r.value)})});b.addEventListener('click',function(){pick(document.querySelector('[name=side]:checked').value==='l'?'r':'l')});
var S={"Chocolate":["#5b3019","#2f160a","#8a5636"],"Vanilla":["#f2d48f","#c99a4a","#fff0c4"]},I={"Chocolate":["#6d3d22","#47230f","#8a5434"],"Vanilla":["#fff5dc","#dcc692","#ffffff"]},m=document.querySelector('.mix');if(m)m.addEventListener('change',function(){var s=m.querySelector('[name=sponge]:checked').value,i=m.querySelector('[name=icing]:checked').value,e=m.querySelector('.mix__a').style;['sp','spd','spl'].forEach(function(k,j){e.setProperty('--'+k,S[s][j])});['ic','icd','icl'].forEach(function(k,j){e.setProperty('--'+k,I[i][j])});m.querySelector('[data-mixt]').textContent=s+' sponge, '+i.toLowerCase()+' buttercream'})})();