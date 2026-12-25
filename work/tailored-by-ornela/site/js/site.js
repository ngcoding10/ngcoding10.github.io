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

(function(){var q=function(s,r){return (r||document).querySelector(s)},qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},press=function(l,b){l.forEach(function(x){x.setAttribute('aria-pressed',x===b)})};
var P=q('[data-ptabs]');if(P)qa('[data-pt]',P).forEach(function(b){b.addEventListener('click',function(){press(qa('[data-pt]',P),b);qa('[data-pp]',P).forEach(function(x){x.hidden=x.dataset.pp!==b.dataset.pt})})});
var C=q('[data-credits]');if(C){var g=-1,open=false,more=q('[data-call]',C),lim=+C.dataset.first;if(innerWidth<800)lim=Math.min(lim,10);var draw=function(){var n=0,t=0;qa('li',C).forEach(function(l){var y=g<0||+l.dataset.c===g;if(y){t++;if(open||n<lim)n++;else y=false}l.hidden=!y});more.hidden=n>=t;more.textContent='Show all '+t};qa('[data-cg]',C).forEach(function(b){b.addEventListener('click',function(){press(qa('[data-cg]',C),b);g=+b.dataset.cg;open=false;draw()})});more.addEventListener('click',function(){open=true;draw()});draw()}
var N=q('[data-pinup]'),A=JSON.parse(q('[data-pin0]').textContent),G=['dress','trousers','jacket'],now=+N.dataset.first||0,Z=[function(x,y){return y<.44?'Bodice':y<.5?'Waist':y>.88?'Hem':'Skirt'},function(x,y){return y<.24?'Waistband':y<.42?'Seat and hips':y>.88?'Hem':'Leg'},function(x,y){var o=Math.abs(x-.5);return y<.22?(o<.2?'Collar':'Shoulder'):o>.27?(y>.62?'Cuff':'Sleeve'):y>.64?'Hem':y>.42&&y<.56?'Waist':'Chest'}],W=['Shorter','Longer','Take in','Let out','Repair','New zipper','Something else'];
var box=q('[data-cloth]'),L=q('[data-pinl]'),O=q('[data-notes]');
function paint(){L.textContent='';O.textContent='';var mine=A.filter(function(a){return a[0]===now});mine.forEach(function(a,i){var p=document.createElement('span');p.className='pin';p.textContent=i+1;p.style.left=a[1]+'%';p.style.top=a[2]+'%';L.appendChild(p);var li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('select'),z=document.createElement('button'),nm=Z[now](a[1]/100,a[2]/100);b.textContent=(i+1)+'. '+nm;W.forEach(function(w){var o=document.createElement('option');o.textContent=w;if(w===a[3])o.selected=true;s.appendChild(o)});s.setAttribute('aria-label',nm+', what should change');s.addEventListener('change',function(){a[3]=s.value;send()});z.type='button';z.textContent='\u00d7';z.setAttribute('aria-label','Remove pin '+(i+1));z.addEventListener('click',function(){A.splice(A.indexOf(a),1);paint()});li.appendChild(b);li.appendChild(z);li.appendChild(s);O.appendChild(li)});send()}
function send(){var mine=A.filter(function(a){return a[0]===now}),n=N.dataset.name,t='Hi'+(n?' '+n:'')+',\n\nI have '+(now===1?'a pair of trousers':'a '+G[now])+' to alter.\n'+mine.map(function(a){return '- '+Z[now](a[1]/100,a[2]/100)+': '+a[3].toLowerCase()}).join('\n')+'\n\nWhen could I come by?\n';q('[data-pinsend]').href='mailto:'+N.dataset.to+'?subject='+encodeURIComponent('Alterations for a '+(now===1?'pair of trousers':G[now]))+'&body='+encodeURIComponent(t)}
qa('[data-gar]').forEach(function(b){b.addEventListener('click',function(){press(qa('[data-gar]'),b);now=+b.dataset.gar;qa('.pn__g').forEach(function(g){g.hidden=+g.dataset.g!==now});paint()})});
box.addEventListener('click',function(e){var r=box.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(x<3||x>97||y<8||y>98||A.filter(function(a){return a[0]===now}).length>=5)return;A.push([now,+x.toFixed(1),+y.toFixed(1),y>85?'Shorter':'Take in']);paint()});paint();})();