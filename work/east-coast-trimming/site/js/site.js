window.HOURS = [null,[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],null];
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
(function(){var h=document.querySelector('.hero');if(!h||!h.querySelector('.rod'))return;var L=[["Ribbon","Rows and rows of it. Say the color and the width and someone will take you to the shelf."],["Vintage brocade","Woven with metallic thread, the kind of trim that is hard to find new."],["Beading","Beaded trims for collars, cuffs, belts and gowns. Bring the garment if you can."],["Hyman Hendler ribbon","The house was established in 1900. Since 2014 its ribbons have been kept, shown and sold here."],["Edges and borders","For a hem, a lampshade, a hat or a cushion. Measure all the way around and add a little."],["Bridal trim","Something for the dress, the veil or the bouquet. Come in with the idea and see how it can be made."],["Vintage brocade, wide","Medallions and borders for a jacket front or a pillow."]],E=h.querySelectorAll('.rb'),out=h.querySelector('.yd__v'),nm=h.querySelector('.yd__n'),ds=h.querySelector('.yd__d'),go=h.querySelector('.yd__go'),cur=2,Y=[2.25,3.25,4.25,3,1.75,2.5,3.5],MAX=5,MIN=.25;
function words(y){var f=Math.floor(y),q={0:'',.25:'\u00bc',.5:'\u00bd',.75:'\u00be'}[y-f];return(f||'')+q+' yard'+(y>1?'s':'')}
function set(i,y){Y[i]=Math.max(MIN,Math.min(MAX,y));E[i].style.setProperty('--y',Y[i]);var w=Math.round(Y[i]*4)/4||.25;E[i].querySelector('.rb__tag').textContent=words(w).replace(/ yards?/,' yd');if(i===cur){out.textContent=words(w);go.href='mailto:eastcoasttrimming@gmail.com?subject='+encodeURIComponent('Looking for '+L[i][0].toLowerCase())+'&body='+encodeURIComponent('What: '+L[i][0]+'\nHow much: '+words(w)+'\nColor: \nWidth: \nWhat it is for: \nRetail or wholesale: \n\n(I can attach a photo of my swatch.)')}}
function pick(i){cur=i;E.forEach(function(e,k){e.classList.toggle('on',k===i);e.setAttribute('aria-pressed',k===i)});nm.innerHTML=L[i][0];ds.innerHTML=L[i][1];set(i,Y[i])}
E.forEach(function(e,i){var tag=e.querySelector('.rb__tag'),y0,v0,drag=0;tag.addEventListener('pointerdown',function(v){drag=1;pick(i);y0=v.clientY;v0=Y[i];tag.setPointerCapture(v.pointerId);e.classList.add('drag')});tag.addEventListener('pointermove',function(v){if(!drag)return;drag=2;set(i,v0+(v.clientY-y0)/(parseFloat(getComputedStyle(h).getPropertyValue('--px'))||62))});['pointerup','pointercancel'].forEach(function(n){tag.addEventListener(n,function(){if(!drag)return;e.classList.remove('drag');set(i,Math.round(Y[i]*4)/4);setTimeout(function(){drag=0},30)})});e.addEventListener('click',function(){if(drag===2)return;if(cur!==i)pick(i);else set(i,Y[i]>=MAX?.5:Math.round((Y[i]+.5)*4)/4)})});
h.querySelectorAll('[data-dy]').forEach(function(b){b.addEventListener('click',function(){set(cur,Math.round(Y[cur]*4)/4+ +b.dataset.dy)})});E.forEach(function(e,i){set(i,Y[i])});pick(cur)})();