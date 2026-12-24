window.HOURS = [null,[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]]];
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
(function(){var h=document.querySelector('.hero');if(!h||!h.querySelector('.tape'))return;var C=[{"k":"wood","t":"Wood","two":false,"a":"Length","b":"","v":[37.5],"d":"Drag the tape to your size. Boards, planks and custom shapes are cut in the store."},{"k":"glass","t":"Glass","two":true,"a":"Width","b":"Height","v":[16,20],"d":"Glass is cut to your width and height, for a window, a door or a frame. Measure twice."},{"k":"screen","t":"Window screen","two":true,"a":"Width","b":"Height","v":[28,34],"d":"Torn mesh or a loose frame can be repaired. Bring the screen in, or send the size first."}],S=34,MAX=96,m=0,side=0,list=[],T=h.querySelector('.tape'),out=h.querySelector('.tv'),sides=h.querySelector('.sides'),R=h.querySelector('.trg'),ul=h.querySelector('.cl ul'),go=h.querySelector('.cl .btn'),pc=h.querySelector('.pc'),say=h.querySelector('.tsay');
function fr(v){var w=Math.floor(v),e=Math.round((v-w)*8);if(e===8){w++;e=0}var f=['','1/8','1/4','3/8','1/2','5/8','3/4','7/8'][e];return(w||(f?'':'0'))+(w&&f?' ':'')+f}
function size(c){return fr(c.v[0])+(c.two?' x '+fr(c.v[1]):'')+' in'}
function draw(){var c=C[m],v=c.v[side];T.style.setProperty('--x',v*S+'px');out.innerHTML='<b>'+fr(v)+'</b> inches';R.value=v;R.setAttribute('aria-valuetext',fr(v)+' inches');sides.hidden=!c.two;if(c.two)sides.innerHTML=[c.a,c.b].map(function(n,i){return'<button type="button" data-s="'+i+'" aria-pressed="'+(i===side)+'">'+n+' <b>'+fr(c.v[i])+'</b></button>'}).join('')}
function set(v){C[m].v[side]=Math.max(2,Math.min(MAX,Math.round(v*8)/8));draw()}
function mode(i){m=i;side=0;h.querySelectorAll('[data-m]').forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});pc.dataset.k=C[i].k;say.innerHTML=C[i].d;draw()}
function paint(){ul.innerHTML=list.length?list.map(function(x,i){return'<li><span><b>'+x[0]+'</b> '+x[1]+'</span><button type="button" data-del="'+i+'" aria-label="Take off the list">Remove</button></li>'}).join(''):'<li class="no">Nothing on the list yet.</li>';var L=list.length?list:[[C[m].t,size(C[m])]];go.href='mailto:sv1450@yahoo.com?subject='+encodeURIComponent('Cut list')+'&body='+encodeURIComponent('Hello,\n\nCan you cut these for me?\n\n'+L.map(function(x){return x[0]+', '+x[1]}).join('\n')+'\n\nPickup or delivery: \nName: \nPhone: ')}
h.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){mode(+b.dataset.m);paint()})});sides.addEventListener('click',function(e){var b=e.target.closest('[data-s]');if(b){side=+b.dataset.s;draw()}});R.addEventListener('input',function(){set(+R.value);paint()});h.querySelectorAll('[data-d]').forEach(function(b){b.addEventListener('click',function(){set(C[m].v[side]+ +b.dataset.d);paint()})});
h.querySelector('.add').addEventListener('click',function(){list.push([C[m].t,size(C[m])]);paint();pc.classList.remove('drop');void pc.offsetWidth;pc.classList.add('drop')});ul.addEventListener('click',function(e){var b=e.target.closest('[data-del]');if(b){list.splice(+b.dataset.del,1);paint()}});
var x0,v0,on=0,z=1;T.addEventListener('pointerdown',function(e){on=1;x0=e.clientX;v0=C[m].v[side];T.setPointerCapture(e.pointerId);T.classList.add('drag')});T.addEventListener('pointermove',function(e){if(on)set(v0-(e.clientX-x0)/S)});['pointerup','pointercancel'].forEach(function(n){T.addEventListener(n,function(){on=0;T.classList.remove('drag');paint()})});mode(m);paint()})();