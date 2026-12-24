window.HOURS = [null,[["13:30","18:30"]],[["13:30","18:30"]],[["13:30","18:30"]],[["13:30","18:30"]],[["13:30","18:30"]],[["13:30","17:30"]]];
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
(function(){var h=document.querySelector('.hero');if(!h||!h.querySelector('.gl'))return;var R=h.querySelector('.rx__r'),v=h.querySelector('.rx__v'),say=h.querySelector('.rx__s'),Z=h.querySelectorAll('.zm'),sec=h.querySelector('.rx__p'),S={"zero":"No power at all. What you see is what is there.","minus":"For seeing far away. The lens is thin in the middle and thicker at the edge, and things look a little smaller through it.","strongMinus":"A strong lens for distance, with a thick edge. The right frame and lens make a big difference here. This shop fits down to −22.","plus":"For seeing close up. The lens is thicker in the middle, and things look a little bigger through it.","strongPlus":"A strong lens for near, thick in the middle. This shop fits up to +16."},C=[["Teal","#0f6f78","#7fd0cf"],["Tortoise","#5a2d14","#d08a45"],["Raspberry","#b3214f","#ff9ab8"],["Cobalt","#2346b8","#9db8ff"],["Black","#1d1b20","#8d8a94"]];
function draw(){var p=+R.value,m=p<0?1/(1-p*.034):1/(1-p*.034),a=Math.abs(p);Z.forEach(function(z){var x=z.dataset.x,y=z.dataset.y;z.setAttribute('transform','translate('+x+' '+y+') scale('+m.toFixed(3)+') translate(-'+x+' -'+y+')')});v.textContent=(p>0?'+':p<0?'\u2212':'')+a.toFixed(2);R.setAttribute('aria-valuetext',v.textContent);
var H=58,c=p<0?5:5+a*2.3,e=p<0?5+a*2.1:4,b=10,f=p<0?b*.4:b+a*.5,k=[];/* front curve bulges left by f, back makes up the thickness */
var xf=60,ce=xf-0,x0e=xf+f,x1e=x0e+e,x0c=xf,x1c=xf+c;sec.setAttribute('d','M'+x0e+' '+(70-H)+'Q'+(2*x0c-x0e)+' 70 '+x0e+' '+(70+H)+'H'+x1e+'Q'+(2*x1c-x1e)+' 70 '+x1e+' '+(70-H)+'Z');
say.textContent=p===0?S.zero:p<-12?S.strongMinus:p<0?S.minus:p>9?S.strongPlus:S.plus}
R.addEventListener('input',draw);h.querySelectorAll('[data-rim]').forEach(function(b){b.addEventListener('click',function(){var c=C[+b.dataset.rim];document.documentElement.style.setProperty('--rim',c[1]);document.documentElement.style.setProperty('--rim2',c[2]);h.querySelectorAll('[data-rim]').forEach(function(q){q.setAttribute('aria-pressed',q===b)})})});draw()})();