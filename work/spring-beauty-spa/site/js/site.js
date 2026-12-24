window.HOURS = [[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]]];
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
(function(){var R=document.querySelector('[data-wr-r]'),H=[].slice.call(document.querySelectorAll('[data-wh]')),T=document.querySelector('[data-wr-t]'),L=document.querySelector('[data-wr-l]'),O=document.querySelector('[data-wr-o]'),hh=document.querySelector('[data-wr-hh]'),mh=document.querySelector('[data-wr-mh]'),Z=1260,D=[{"n":"Swedish massage","m":90,"p":"$120","k":"a"},{"n":"GM Collin collagen facial","m":90,"p":"$189","k":"b"},{"n":"Hydra facial","m":80,"p":"$149","k":"b"},{"n":"Hot stone massage","m":60,"p":"$99","k":"a"},{"n":"Signature facial","m":60,"p":"$85","k":"b"},{"n":"Body scrub","m":45,"p":"$99","k":"c"},{"n":"Mini facial","m":45,"p":"$75","k":"b"},{"n":"Anti-stress massage","m":30,"p":"$49","k":"a"},{"n":"Mini facial, short","m":30,"p":"$49","k":"b"},{"n":"Head and scalp massage","m":30,"p":"$65","k":"c"},{"n":"Eye treatment","m":20,"p":"$60","k":"d"}];
function ck(m){var h=Math.floor(m/60);return((h+11)%12+1)+(m%60?':'+('0'+m%60).slice(-2):'')+(h>=12?' PM':' AM')}
function go(){var t=+R.value,left=Z-t,s='';T.textContent=ck(t);R.setAttribute('aria-valuetext',ck(t));L.textContent=(left>=60?Math.floor(left/60)+(left<120?' hour':' hours')+(left%60?' and a half':''):left+' minutes')+' before closing';hh.style.transform='rotate('+t/2+'deg)';mh.style.transform='rotate('+t*6+'deg)';
H.forEach(function(e){var h=+e.dataset.wh,ok=false;for(var m=Math.floor(t/60)*60;m<=Z;m+=60)if(((m/60+11)%12+1)===h)ok=true;e.classList.toggle('off',!ok)});
var fit=D.filter(function(x){return x.m<=left}),seen={},pick=[];fit.sort(function(a,b){return b.m-a.m});fit.forEach(function(x){if(pick.length<4&&(seen[x.k]=(seen[x.k]||0)+1)<=2)pick.push(x)});pick.forEach(function(x){s+='<li>'+x.n+'<span>'+x.m+' min</span><b>'+x.p+'</b></li>'});O.innerHTML=s}
R.addEventListener('input',go);go()})();(function(){var r=document.querySelector('[data-lw]'),B=r.querySelectorAll('[data-lwi]');B.forEach(function(x,i){x.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});r.querySelectorAll('[data-p]').forEach(function(p){p.textContent=p.dataset.p.split('|')[i]})})})})();