window.HOURS = [null,[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","18:00"]]];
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

(function(){var c=document.querySelector('[data-cal]');if(!c)return;var M=[{"m":"January","n":"Carnation","d":"One of the longest lasting flowers you can give."},{"m":"February","n":"Violet","d":"Small, and always better as a big handful."},{"m":"March","n":"Daffodil","d":"Keep them in their own vase. The sap is hard on other flowers."},{"m":"April","n":"Daisy","d":"Easy to like and hard to get wrong."},{"m":"May","n":"Lily of the valley","d":"A tiny flower that can scent a whole room."},{"m":"June","n":"Rose","d":"The one everybody knows. June’s babies get lucky."},{"m":"July","n":"Larkspur","d":"Tall and blue, for someone with a big vase."},{"m":"August","n":"Gladiolus","d":"Opens from the bottom up, so it keeps going for days."},{"m":"September","n":"Aster","d":"Named for the Greek word for star."},{"m":"October","n":"Marigold","d":"The brightest orange in the garden."},{"m":"November","n":"Chrysanthemum","d":"Comes in almost every color except blue."},{"m":"December","n":"Paperwhite","d":"A narcissus that blooms in the middle of winter."}],NO=[0],SH={"12-25":"Christmas","01-01":"New Year’s Day","07-04":"Independence Day"},RU=["memorial","labor"],BY="3 PM",W=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],q=function(s){return c.querySelector(s)};
var now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),y=now.getFullYear(),m=now.getMonth(),pick=null;if(m<now.getMonth())y++;
function rule(Y,k){var t;if(k==='memorial'){t=new Date(Y,5,0);while(t.getDay()!==1)t.setDate(t.getDate()-1);return[t,'Memorial Day']}if(k==='labor'){t=new Date(Y,8,1);while(t.getDay()!==1)t.setDate(t.getDate()+1);return[t,'Labor Day']}t=new Date(Y,10,1);while(t.getDay()!==4)t.setDate(t.getDate()+1);t.setDate(t.getDate()+21);return[t,'Thanksgiving']}
function shut(t){var k=('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);if(SH[k])return SH[k];for(var i=0;i<RU.length;i++){var r=rule(t.getFullYear(),RU[i]);if(+r[0]===+new Date(t.getFullYear(),t.getMonth(),t.getDate()))return r[1]}return NO.indexOf(t.getDay())>-1?1:0}
function say(D){var t=new Date(y,m,D),s=shut(t),n=W[t.getDay()]+', '+M[m].m+' '+D+'. ',b=new Date(t),e,td=new Date(now.getFullYear(),now.getMonth(),now.getDate());if(t<td){var nx=new Date(y+1,m,D);e='That one has passed. Next year '+M[m].m+' '+D+' is a '+W[nx.getDay()]+'.'}else if(!s){e=n+(BY?'Order by '+BY+' that day and it goes out the same day.':'')}else{do{b.setDate(b.getDate()-1)}while(shut(b));e=n+(s===1?'No deliveries on '+W[t.getDay()]+'s, so':'Closed for '+s+', so')+' send it for '+W[b.getDay()]+' the '+b.getDate()+(b.getDate()%10===1&&b.getDate()!==11?'st':b.getDate()%10===2&&b.getDate()!==12?'nd':b.getDate()%10===3&&b.getDate()!==13?'rd':'th')+'.'}q('[data-cal-s]').textContent=e}
function draw(){c.querySelectorAll('[data-cal-p]').forEach(function(p,i){p.toggleAttribute('hidden',i!==m)});q('[data-cal-n]').textContent=M[m].m;q('[data-cal-y]').textContent=y;q('[data-cal-f]').textContent=M[m].n;q('[data-cal-l]').textContent=M[m].d;var g=q('[data-cal-g]'),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),i;g.innerHTML='';for(i=0;i<f;i++)g.appendChild(document.createElement('i'));for(i=1;i<=n;i++)(function(D){var b=document.createElement('button'),wd=(f+D-1)%7;b.type='button';b.textContent=D;b.className=(wd===0?'s ':'')+(y===now.getFullYear()&&m===now.getMonth()&&D===now.getDate()?'t':'');b.setAttribute('aria-pressed','false');b.onclick=function(){g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});say(D)};g.appendChild(b)})(i);for(i=f+n;i<42;i++)g.appendChild(document.createElement('i'));q('[data-cal-s]').textContent='Tap the day.'}
c.querySelectorAll('[data-cal-go]').forEach(function(b){b.addEventListener('click',function(){m+=+b.dataset.calGo;if(m>11){m=0;y++}if(m<0){m=11;y--}draw()})});draw()})();
(function(){var i=document.querySelector('[data-pl]'),a=document.querySelector('[data-pl-a]'),l=document.querySelector('[data-pl-l]'),L=[].slice.call(l.children),n=function(s){return s.toLowerCase().replace(/[^a-z]/g,'')};i.addEventListener('input',function(){var v=n(i.value),h=[];L.forEach(function(x){var k=v.length>1&&n(x.textContent).indexOf(v)>-1;x.classList.toggle('hit',k);if(k)h.push(x)});l.toggleAttribute('data-on',h.length>0);a.textContent=v.length<2?"":h.length?"Yes, {p} is on the list.".replace('{p}',h[0].textContent):"Not on the list. Call (718) 263-3558 and ask."})})();