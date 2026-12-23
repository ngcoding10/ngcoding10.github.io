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
(function(){var H=document.querySelector('.zh');if(!H)return;var B=H.querySelector('.band'),R=B.querySelector('input'),T=H.querySelector('.fl--t'),L=H.querySelector('.fl--b'),S=B.querySelector('svg'),J=B.querySelectorAll('[data-job]'),NS='http://www.w3.org/2000/svg',W,Hh,G,teeth=[],tp=S.querySelectorAll('[data-tape]'),st=S.querySelectorAll('[data-st]'),pull=S.querySelector('[data-pull]'),tg=S.querySelector('[data-teeth]');
function size(){W=H.clientWidth;Hh=B.clientHeight;G=Hh/2-24;S.setAttribute('viewBox','0 0 '+W+' '+Hh);tg.textContent='';teeth=[];var n=Math.ceil(W/15)+2;for(var i=0;i<n;i++)[-1,1].forEach(function(k){var e=document.createElementNS(NS,'path');e.setAttribute('d','M-4.500 -7H4.500L3.500 5Q0 9 -3.500 5Z');e.setAttribute('fill','url(#ztm)');e.setAttribute('stroke','#4e545a');tg.appendChild(e);teeth.push([e,i*15+(k<0?0:7.500),k])});draw()}
function draw(){var s=(R.value/100)*(W-54)+16,mid=Hh/2,top=B.offsetTop;function e(x){return x<s?G*Math.pow(1-x/s,.72):0}var P=[],i,x,N=48;for(i=0;i<=N;i++){x=s*(i/N);P.push([x,e(x)])}P.push([W+4,0]);
var up=P.slice().reverse().map(function(p){return p[0].toFixed(1)+'px '+(top+mid-p[1]).toFixed(1)+'px'}).join(','),dn=P.map(function(p){return p[0].toFixed(1)+'px '+(mid+p[1]).toFixed(1)+'px'}).join(',');T.style.clipPath='polygon(0 0,'+(W+4)+'px 0,'+up+')';L.style.clipPath='polygon('+dn+','+(W+4)+'px 100%,0 100%)';
function line(k,o){return 'M'+P.map(function(p){return p[0].toFixed(1)+' '+(mid+k*(p[1]+o)).toFixed(1)}).join('L')}tp.forEach(function(t){t.setAttribute('d',line(+t.dataset.tape,9))});st.forEach(function(t){t.setAttribute('d',line(+t.dataset.st,30))});
teeth.forEach(function(t){var x=t[1],y=e(x),a=x<s?Math.atan2(e(x+3)-y,3)*57.3:0;t[0].setAttribute('transform','translate('+x+' '+(mid+t[2]*(y+(x<s?-1:3))).toFixed(1)+') rotate('+(t[2]*a+(t[2]>0?180:0)).toFixed(1)+')')});pull.setAttribute('transform','translate('+s+' '+mid+')');
var n=J.length,v=+R.value,k=v<30?-1:Math.min(n-1,Math.floor((v-30)/70*n));J.forEach(function(j,i){j.classList.toggle('on',i===k)});B.classList.toggle('shut',v<30)}
R.addEventListener('input',draw);window.addEventListener('resize',size);size();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size)})();