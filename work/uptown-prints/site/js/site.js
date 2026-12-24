window.HOURS = [null,[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],[["9:00","17:00"]],null];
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
(function(){var r=document.querySelector('[data-rn]');if(!r)return;var q=function(s){return document.querySelector(s)},R=[{"art":["stitch"],"t":"Embroidery","d":"No smallest order, so any number works. Up to 15 thread colors in a design."},{"art":["photo"],"to":23,"t":"Direct to garment","d":"No smallest order. Best on 100% cotton, up to 16 by 20 inches, and it keeps the fine detail in a photo."},{"art":["photo"],"from":24,"t":"Direct to garment","d":"It handles photos at any number. At this many, ask how the same picture would work as a screen print."},{"art":["logo"],"to":23,"t":"Direct to film","d":"Made for small orders of logos and lettering, on T-shirts, hoodies and more."},{"art":["logo"],"from":24,"t":"Screen print","d":"Starts at 24 pieces. The price depends on how many colors are in the art and which shirt you pick."}],T=["#ffffff","#101215","#ffe34d","#e4125f","#ffffff","#1f3fa8","#f0f1f3","#ff7a3d"],a="logo",B=q('[data-back]'),P='M110 40C126 56 174 56 190 40L228 55C247 63 258 77 266 100L293 180L247 197L233 160C230 220 232 290 236 352Q150 361 64 352C68 290 70 220 67 160L53 197L7 180L34 100C42 77 53 63 72 55Z';
function mix(h,k){var n=parseInt(h.slice(1),16),o=[n>>16,n>>8&255,n&255].map(function(v){return Math.round(k<0?v*(1+k):v+(255-v)*k)});return 'rgb('+o+')'}
function draw(){var n=+r.value,m=Math.min(n,46),s=n>1?Math.min(74,Math.max(8.500,(n<8?74:700/(m-1)))):0,h='';for(var i=m-1;i>0;i--){var c=T[i%T.length],x=74+i*s;h+='<g transform="translate('+x.toFixed(1)+' 58) scale(1.42)"><path d="M150 46V24C150 11 163 11 163 -2" stroke="#3a424e" stroke-width="3.5" fill="none"/><path d="'+P+'" fill="'+c+'" stroke="'+mix(c,-.28)+'" stroke-width="1.400"/><path d="M238 58C252 66 260 80 266 100L293 180L247 197L233 160C230 220 232 290 236 352L222 353C218 260 220 160 238 58Z" fill="#000" opacity="'+(s<30?.16:.1)+'"/></g>'}
if(n>1)h+='<path d="'+P+'" transform="translate(84 62) scale(1.42)" fill="#000" opacity=".2"/>';B.innerHTML=h;
q('[data-ro]').textContent=n===100?'100+':n;q('[data-ru]').textContent=n===1?'shirt':'shirts';r.style.setProperty('--v',(n-1)/99*100);r.setAttribute('aria-valuetext',n+(n===1?' shirt':' shirts'));
for(var k=0;k<R.length;k++){var u=R[k];if(u.art.indexOf(a)>-1&&n>=(u.from||1)&&n<=(u.to||999)){q('[data-rt]').textContent=u.t;q('[data-rd]').textContent=u.d;break}}
document.querySelectorAll('[data-pa]').forEach(function(g){if(g.dataset.pa===a)g.removeAttribute('hidden');else g.setAttribute('hidden','');g.style.display=g.dataset.pa===a?'':'none'})}
r.addEventListener('input',draw);var G=document.querySelectorAll('[data-ra]');G.forEach(function(b){b.addEventListener('click',function(){a=b.dataset.ra;G.forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()})});draw()})();