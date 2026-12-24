window.HOURS = [[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]]];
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
;(function(){document.querySelectorAll('[data-menu]').forEach(function(m){
  var gs=[].slice.call(m.querySelectorAll('details')),wide=matchMedia('(min-width:860px)'),sec=m.closest('section');
  function open(){if(wide.matches)gs.forEach(function(g){g.open=true;});}open();wide.addEventListener('change',open);
  var tabs=sec.querySelectorAll('.mn-tabs button');tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});m.classList.toggle('one',!!b.dataset.g);gs.forEach(function(g){var on=!b.dataset.g||g.dataset.k===b.dataset.g;g.hidden=!on;if(on&&b.dataset.g)g.open=true;});});});
  var q=sec.querySelector('.mn-find input'),none=sec.querySelector('.mn-none');if(q)q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),any=false;gs.forEach(function(g,i){var hit=0,t=g.querySelector('h3').textContent.toLowerCase().indexOf(v)>-1;g.querySelectorAll('li').forEach(function(l){var on=!v||t||l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!on;if(on)hit++;});g.hidden=!hit;if(hit)any=true;g.open=wide.matches||(v?hit>0:i===0);});none.hidden=any;});
});})();
(function(){var Q={"kinds":[{"n":"Mink","sizes":[["70","natural",70,1],["90","glamorous",90,1],["120","dramatic",120,1]],"p":[[90,45,70],[100,50,75],[140,70,100]]},{"n":"Silk","sizes":[["70","natural",70,1],["90","glamorous",90,1],["120","dramatic",120,1]],"p":[[100,50,75],[110,55,85],[150,75,110]]},{"n":"Cashmere","sizes":[["70","natural",70,1],["90","glamorous",90,1],["120","dramatic",120,1]],"p":[[110,55,80],[120,60,90],[160,80,120]]},{"n":"Volume","sizes":[["2D","and 2.5D",72,2],["3D","and 3.5D",72,3],["4D","and 4.5D",72,4]],"p":[[180,100,135],[200,120,155],[220,140,175]]}],"visits":["New set","2-week refill","3-week refill"]},S=[0,1,0],bars=function bars(n, fan, kind) {
  var W = 900, H = 330, p = '', f = function (v) { return v.toFixed(1); }, seed = n * 7 + fan * 131 + kind * 977, r = function () { seed = (seed * 16807) % 2147483647; return (seed & 0xfffff) / 0x100000; };
  var w = [], tot = 0, i; for (i = 0; i < n; i++) { var a = 1 + Math.floor(r() * 2.99), g = 1 + Math.floor(r() * 2.4); w.push([a, g]); tot += a + g; }
  var u = W / tot, x = 0, thin = [0.86, 0.94, 0.72, 0.6][kind];
  for (i = 0; i < n; i++) { var bw = w[i][0] * u * thin, t = (x + bw / 2) / W, m = t * 2 - 1; var env = 118 * Math.pow(Math.sin(Math.PI * (0.12 + 0.76 * t)), 0.8) + 46 * t; 
    for (var j = 0; j < fan; j++) { var s = fan > 1 ? j / (fan - 1) - 0.5 : 0; var L = env * (0.9 + r() * 0.14) * (1 - Math.abs(s) * 0.16); var dx = m * 40 + s * 34 + (r() - 0.5) * 3; var y0 = 178, y1 = y0 - L, l = x, q = x + bw; if (fan > 1) { l = x + bw * (0.5 + s * 0.6) - bw * 0.2; q = l + bw * 0.4; }
      p += 'M' + f(j ? l : x) + ' ' + (j ? y0 + 6 : H) + 'L' + f(j ? l : x) + ' ' + y0 + 'C' + f(l) + ' ' + f(y0 - L * 0.5) + ' ' + f(l + dx * 0.25) + ' ' + f(y0 - L * 0.82) + ' ' + f(l + bw * 0.4 + dx) + ' ' + f(y1) + 'C' + f(q + dx * 0.3) + ' ' + f(y0 - L * 0.78) + ' ' + f(q) + ' ' + f(y0 - L * 0.46) + ' ' + f(j ? q : x + bw) + ' ' + y0 + 'L' + f(j ? q : x + bw) + ' ' + (j ? y0 + 6 : H) + 'Z'; }
    x += (w[i][0] + w[i][1]) * u; }
  return p;
};
var $=function(q){return document.querySelector(q)},las=$('[data-las]');function mark(g,i){g.querySelectorAll('button').forEach(function(b,k){b.setAttribute('aria-pressed',k===i)})}
function up(){var A=Q.kinds[S[0]],z=A.sizes[S[1]];$('[data-bars]').setAttribute('d',bars(z[2],z[3],S[0]));$('[data-nm]').textContent=A.n+', '+z[0];$('[data-vs]').textContent=Q.visits[S[2]];$('[data-pr]').textContent='$'+A.p[S[1]][S[2]];las.classList.remove('go');void las.offsetWidth;las.classList.add('go')}
function sizes(){var g=$('[data-sg=s]');g.querySelectorAll('button').forEach(function(b,i){var z=Q.kinds[S[0]].sizes[i];b.querySelector('b').textContent=z[0];b.querySelector('small').textContent=z[1]})}
['k','s','v'].forEach(function(n,at){var g=$('[data-sg='+n+']');g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;S[at]=+b.dataset.i;mark(g,S[at]);if(!at)sizes();up()})});
var r=$('[data-si]');if(r){var T=[[14,1,"You are inside 14 days, so it is a 2-week refill."],[21,2,"You are inside 21 days, so it is a 3-week refill."],[99,-1,"Past 21 days. Call and ask whether you need a refill or a new set."]],s=r.querySelector('select'),i=r.querySelector('input');function go(){var v=+i.value,a=s.value.split('-').map(Number),t=T.find(function(q){return v<=q[0]});r.querySelector('[data-sd]').textContent=v;r.querySelector('[data-su]').textContent=v===1?'day':'days';r.querySelector('[data-sp]').textContent=t[1]<0?'Ask':'$'+Q.kinds[a[0]].p[a[1]][t[1]];r.querySelector('[data-sl]').textContent=t[2]}i.addEventListener('input',go);s.addEventListener('change',go);go()}})();