window.HOURS = [null,[["7:00","18:00"]],[["7:00","18:00"]],[["7:00","18:00"]],[["7:00","18:00"]],[["7:00","16:00"]],[["7:00","13:00"]]];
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
window.OH={cloth:function(c,S,b,fn){var x0=Math.floor(b[0]*S),y0=Math.floor(b[1]*S),w=Math.max(1,Math.ceil(b[2]*S)-x0),h=Math.max(1,Math.ceil(b[3]*S)-y0),k=document.createElement('canvas');k.width=w;k.height=h;var g=k.getContext('2d'),im=g.createImageData(w,h),d=im.data,i=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++,i+=4){var p=fn((x+x0+.5)/S,(y+y0+.5)/S);if(p&&p[3]>0){d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=p[3]*255}}g.putImageData(im,0,0);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k,x0,y0);c.restore()},
fit:function(cv,W,H,draw){var last=0,c=cv.getContext('2d');function go(force){var w=cv.clientWidth||W,S=Math.max(.7,Math.min(1.7,w*Math.min(2,window.devicePixelRatio||1)/W));S=Math.round(S*20)/20;if(!force&&S===last)return;if(S!==last){last=S;cv.width=Math.round(W*S);cv.height=Math.round(H*S)}c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);draw(c,S)}go(true);window.addEventListener('resize',function(){go(false)});return function(){go(true)}},
picks:function(root,fn){var B=[].slice.call(root.querySelectorAll('[data-p]'));function hit(b){B.forEach(function(x){if(x.dataset.p===b.dataset.p)x.setAttribute('aria-pressed',x===b)});var s=root.querySelector('[data-say="'+b.dataset.p+'"]');if(s)s.textContent=b.getAttribute('aria-label')||b.textContent}B.forEach(function(b){b.addEventListener('click',function(){hit(b);fn(b.dataset.p,b.dataset.v,b)})});return function(n,v){B.forEach(function(b){if(b.dataset.p===n&&b.dataset.v===String(v))hit(b)})}},
soft:function(c,S,blur,col,fn){c.save();c.shadowColor=col;c.shadowBlur=blur*S*2;c.shadowOffsetX=6000;c.fillStyle=c.strokeStyle='#000';c.translate(-6000/S,0);fn();c.restore()},
sat:function(a){return a<0?0:a>1?1:a},g:function(a){return Math.exp(-a*a)},rgb:function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}};

(function(){var h=document.querySelector('.hero--bi');if(!h)return;var D=[["shaker","Shaker"],["raised","Raised"],["reeded","Reeded"],["flat","Flat"]],F=[["Aubergine paint","#5b2f5e",""],["Oak stain","#b98246","wood"],["Walnut stain","#6d4227","wood"],["Sage paint","#7f9477",""],["White paint","#efe9dd",""]],C=[["Ochre velvet","#d3942b"],["Rust wool","#b5492d"],["Teal velvet","#1f6d72"],["Oatmeal linen","#d9c9ab"],["Black vinyl","#2c2a2d"]],V={door:'shaker',fin:0,cov:0};function put(n,v){document.querySelectorAll('form.rq [name="'+n+'"]').forEach(function(i){i.value=v})}
function up(){h.dataset.door=V.door;h.style.setProperty('--fin',F[V.fin][1]);h.style.setProperty('--gr',F[V.fin][2]==='wood'?1:0);h.style.setProperty('--cov',C[V.cov][1]);put('Doors',D.filter(function(x){return x[0]===V.door})[0][1]);put('Finish',F[V.fin][0]);put('Upholstery',C[V.cov][0])}
OH.picks(h,function(k,v){V[k]=v;up()});up()})();