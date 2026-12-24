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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var B=document.querySelector('[data-shot]');if(!B)return;var go=B.querySelector('.es__go'),tm=B.querySelector('.es__t'),say=B.querySelector('.es__s'),nd=B.querySelector('.nd'),lv=B.querySelector('.lv'),st=B.querySelector('.st'),wet=B.querySelector('.wet'),I={"boiler":{"t":"The boiler","s":"Slow to heat, or weak steam. Scale has built up on the hot metal.","f":"Taken out and descaled."},"pump":{"t":"The pump","s":"Loud, or no push behind the water.","f":"Worn parts are replaced, then it’s tested under pressure."},"gasket":{"t":"The gasket","s":"Water creeps out around the handle.","f":"Resealed with new rings."},"screen":{"t":"The shower screen","s":"Bitter coffee, uneven flow. Old oils sit up here.","f":"Degreased until it runs clear."},"wires":{"t":"The wiring","s":"It trips the breaker, or it won’t turn on at all.","f":"New wiring contacts go in."},"gauge":{"t":"The gauge","s":"The needle should sit near nine while the coffee runs.","f":"Tested and calibrated before you get it back."}},card=B.querySelector('.es__p'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,run=0,t0=0,LEN=8400;
function bar(b){nd.setAttribute('transform','rotate('+(-135+b/16*270)+' 366 424)')}
function at(p){var s=p*28,b=s<4?9*Math.pow(s/4,1.600):s>27?9*(28-s):9+Math.sin(s*9)*.16;bar(b);tm.textContent=Math.round(s)+' s';wet.style.opacity=Math.min(1,s/5);var f=Math.max(0,Math.min(1,(s-5.500)/22));lv.style.transform='translateY('+(56-f*46)+'px)';st.style.opacity=s>5.500&&s<27.700?1:0;st.style.transform='scaleY(1)'}
function end(){run=0;B.classList.remove('run');at(1);go.textContent='Pull another';say.textContent="28 seconds. That’s how it should run."}
function f(t){if(!t0)t0=t;var p=(t-t0)/LEN;if(p>=1){end();return}at(p);run=requestAnimationFrame(f)}
go.addEventListener('click',function(){if(run)return;if(still){end();return}t0=0;B.classList.add('run');say.textContent='Water, heat, nine bars.';go.textContent='Pulling';run=requestAnimationFrame(f)});
function part(k){B.querySelectorAll('[data-q]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.q===k)});B.querySelectorAll('[data-p]').forEach(function(g){g.classList.toggle('hi',g.dataset.p===k)});card.innerHTML='<b></b><span></span><i></i>';card.children[0].textContent=I[k].t;card.children[1].textContent=I[k].s;card.children[2].textContent=I[k].f}
B.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){part(b.dataset.q)})});part('boiler');at(0);wet.style.opacity=0})();