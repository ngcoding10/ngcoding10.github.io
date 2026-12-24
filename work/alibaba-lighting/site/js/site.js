window.HOURS = [[["09:30","19:00"]],[["09:30","19:00"]],[["09:30","19:00"]],[["09:30","19:00"]],[["09:30","19:00"]],[["09:30","19:00"]],[["09:30","19:00"]]];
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
(function(){var h=document.querySelector('[data-look]');if(!h)return;var D=[{"t":"Outdoor lights","d":"For the porch, the gate and the side door.","a":{"label":"Call about outdoor","href":"tel:+17188881815"}},{"t":"Pendants","d":"One over a counter, or a long one with four bulbs over the table.","a":{"label":"See the pendants","href":"https://www.alibabalighting.com/shop"}},{"t":"Bulbs","d":"The part that burns out. The shop sells those too.","a":{"label":"See the bulbs","href":"https://www.alibabalighting.com/shop-3"}},{"t":"Chandeliers","d":"Including crystal ones, some made to order for one room.","a":{"label":"See the chandeliers","href":"https://www.alibabalighting.com/shop"}},{"t":"Flush mounts","d":"Sits right against a low ceiling, so nobody bumps into it.","a":{"label":"See the flush mounts","href":"https://www.alibabalighting.com/shop"}},{"t":"Ceiling fans","d":"Air in the summer and a light all year.","a":{"label":"Call about fans","href":"tel:+17188881815"}},{"t":"Glass clusters","d":"Clear globes at different heights, good for a stairwell or a corner.","a":{"label":"See the lighting","href":"https://www.alibabalighting.com/shop"}}],G=h.querySelectorAll('.lm'),c=h.querySelector('.lc'),all=h.querySelector('[data-all]'),cl=h.querySelector('.cl');
function room(){var n=h.querySelectorAll('.lm.on').length;h.style.setProperty('--p',n/G.length);all.textContent=n===G.length?"All off":"All on"}
function show(i){c.querySelector('h2').textContent=D[i].t;c.querySelector('p').textContent=D[i].d;var a=c.querySelector('a');a.textContent=D[i].a.label;a.href=D[i].a.href}
G.forEach(function(g,i){function t(){var on=g.classList.toggle('on');g.setAttribute('aria-pressed',on);if(on)show(i);room()}g.addEventListener('click',t);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});
all.addEventListener('click',function(){var on=h.querySelectorAll('.lm.on').length<G.length;G.forEach(function(g){g.classList.toggle('on',on);g.setAttribute('aria-pressed',on)});room()});room();if(innerWidth<940){var s=G[1].getBoundingClientRect(),w=cl.getBoundingClientRect();cl.scrollLeft=s.left-w.left+s.width/2-w.width/2}})();
document.querySelectorAll('[data-fit]').forEach(function(f){var L=f.querySelector('[data-l]'),W=f.querySelector('[data-w]'),v=f.querySelector('svg'),S=JSON.parse(f.querySelector('[data-stock]').textContent),o=f.querySelectorAll('output');
function up(){var l=+L.value,w=+W.value,n=l+w;o[0].textContent=l+' ft';o[1].textContent=w+' ft';f.querySelector('[data-in]').textContent=n+' inches';var k=Math.min(460/l,340/w,34),x=260-l*k/2,y=200-w*k/2,r=n/12*k/2,s='<rect x="'+x+'" y="'+y+'" width="'+l*k+'" height="'+w*k+'" fill="#f4e8c6"/>';for(var i=1;i<w;i++)s+='<path d="M'+x+' '+(y+i*k)+'H'+(x+l*k)+'" stroke="#c9b67f" stroke-width="1"/>';s+='<defs><radialGradient id="ftg"><stop offset="0" stop-color="#fff6d5"/><stop offset=".5" stop-color="#ffe29a" stop-opacity=".7"/><stop offset="1" stop-color="#ffe29a" stop-opacity="0"/></radialGradient></defs>';
var tl=Math.min(l-5,6.500)*k,tw=3.200*k;s+='<rect x="'+(260-tl/2)+'" y="'+(200-tw/2)+'" width="'+tl+'" height="'+tw+'" rx="8" fill="#8a5a33"/><rect x="'+(260-tl/2+4)+'" y="'+(200-tw/2+4)+'" width="'+(tl-8)+'" height="'+(tw-8)+'" rx="5" fill="#a56e42"/>';var c=Math.max(2,Math.round(tl/k/2.2));for(i=0;i<c;i++){var cx=260-tl/2+tl*(i+.5)/c;[-1,1].forEach(function(g){s+='<rect x="'+(cx-.75*k)+'" y="'+(200+g*(tw/2+.95*k)-.72*k)+'" width="'+1.5*k+'" height="'+1.45*k+'" rx="7" fill="#2f6353"/>'})}
s+='<circle cx="260" cy="200" r="'+r*3.4+'" fill="url(#ftg)"/><circle cx="260" cy="200" r="'+r+'" fill="none" stroke="#6d4a0c" stroke-width="6"/><circle cx="260" cy="200" r="'+r+'" fill="none" stroke="#e7b94a" stroke-width="3.500"/>';for(i=0;i<8;i++){var a=i*.7854;s+='<path d="M260 200L'+(260+Math.cos(a)*r)+' '+(200+Math.sin(a)*r)+'" stroke="#a87d2c" stroke-width="2.500"/><circle cx="'+(260+Math.cos(a)*r)+'" cy="'+(200+Math.sin(a)*r)+'" r="5.500" fill="#fffbe9" stroke="#a87d2c" stroke-width="1.500"/>'}
s+='<circle cx="260" cy="200" r="7" fill="#a87d2c"/><path d="M'+(260-r)+' '+(200-r-15)+'v8M'+(260+r)+' '+(200-r-15)+'v8M'+(260-r)+' '+(200-r-11)+'H'+(260+r)+'" stroke="#14241f" stroke-width="2" fill="none"/><path d="M'+(x)+' '+y+'h'+l*k+'v'+w*k+'h'+(-l*k)+'z" fill="none" stroke="#fbf5e2" stroke-width="7"/>';v.innerHTML=s;
var b=S.reduce(function(m,q){return Math.abs(q[0]-n)<Math.abs(m[0]-n)?q:m}),e=f.querySelector('[data-near]');e.textContent='';if(b[0]>=n-4){e.append('Closest on the shop’s site: ');var a2=document.createElement('a');a2.href=b[3];a2.rel='noopener';a2.textContent=b[1];e.append(a2,', '+b[0]+' inches wide, '+b[2]+'.')}else e.textContent=f.dataset.big}
L.addEventListener('input',up);W.addEventListener('input',up);up()});