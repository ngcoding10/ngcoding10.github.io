window.HOURS = [[["12:00","20:00"]],null,null,[["14:00","20:00"]],[["14:00","20:00"]],[["14:00","20:00"]],[["12:00","20:00"]]];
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

(function(){var w=document.querySelector('[data-strips]');if(!w)return;var D=[["#15338f","#f2b01e","#fbf3df","#c8201f","#121016","#17734a"],["#c8201f","#f2b01e","#fbf3df","#17734a","#121016","#15338f"],["#f2b01e","#17734a","#fbf3df","#121016","#c8201f","#15338f"],["#17734a","#f2b01e","#fbf3df","#c8201f","#121016","#15338f"]],Z=[["July 2019","Gabrielle Baker","A solo show by the Harlem artist opened the gallery."],["October 2019","Alejandro Garcia","Solo exhibition of photography."],["December 2019","Textile: A New Generation of Fine Art","With a hands-on quilting class for all levels."],["January 2020","William Porter Jr","An opening, then a live talk on agitprop art."],["September 2020","Harlem Girls Quilting Circle","Quilts, and the circle that sews them."],["October 2020","Colors of Youth","Young New York artists, shown together."],["December 2020","Fire & Soul","100 Years of Harlem."]],B=[].slice.call(w.querySelectorAll('button'));
function hx(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
/* one strip. T threads across; the pattern is a list of blocks down the strip. Returns the colour on top at thread x, pick y */
function weave(k){var y=D[k%D.length].map(hx),T=48,bl=[],n=0,o=k%2,i;for(i=0;i<14;i++){var h=(i+o)%2?46:58;bl.push([n,h,(i+o)%2,(i*3+k)%4]);n+=h}
return function(x,p){p%=n;var b=bl[0],i,q,m=Math.abs(x-T/2+.5),c;for(i=0;i<bl.length;i++)if(p>=bl[i][0]&&p<bl[i][0]+bl[i][1])b=bl[i];q=p-b[0];var h=b[1];
if(!b[2]){ /* warp faced: stripes run the length of the strip, with thin weft bars at both ends */
if(q<4||q>=h-4)return[y[4],0];if(q<8||q>=h-8)return[y[2],0];
c=x<3||x>=T-3?y[4]:x<7||x>=T-7?y[1]:x<9||x>=T-9?y[4]:m<3?y[2]:m<6?y[3]:m<8?y[1]:y[0];return[c,1]}
/* weft faced block: a solid ground with an extra weft floating over it in steps */
if(q<3||q>=h-3)return[y[1],0];if(q<6||q>=h-6)return[y[4],0];
var r=Math.floor((q-6)/4),R=Math.floor((h-12)/4),u=Math.floor(m/4),e=Math.abs(r-(R-1)/2);
if(b[3]===0)c=u+e<=1.5?y[2]:u+e<=3.5?y[3]:u+e<=5.5?y[1]:y[5];
else if(b[3]===1){var a=(Math.floor(x/4)+r)%6;c=a<2?y[1]:a<3?y[4]:a<5?y[3]:y[2]}
else if(b[3]===2)c=(Math.floor(x/8)+Math.floor(r/2))%2?y[1]:(Math.floor(x/4)+r)%2?y[4]:y[3];
else c=u>=5-Math.floor(Math.min(r,R-1-r)*1.2)?y[5]:Math.floor(r)%2?y[1]:y[4];
return[c,2]}}
function paint(){B.forEach(function(b,k){var c=b.firstChild,r=b.getBoundingClientRect();if(!r.width)return;var T=48,dp=Math.min(2,window.devicePixelRatio||1),s=Math.max(2,Math.round(r.width*dp/T)),P=Math.ceil(r.height*dp/s);c.width=T*s;c.height=P*s;var g=c.getContext('2d'),I=g.createImageData(c.width,c.height),a=I.data,f=weave(k),W=c.width,x,p,i,j;
for(p=0;p<P;p++)for(x=0;x<T;x++){var t=f(x,p),o=t[0],kd=t[1],n=((x*73+p*151+k*37)%17)/17*.12-.06,over=(x+p)%2;for(j=0;j<s;j++)for(i=0;i<s;i++){var u=(i+.5)/s-.5,q=(j+.5)/s-.5,l;if(kd===1)l=1-u*u*1.5-(over?0:.09)-(j===s-1?.05:0);else if(kd===2)l=1.02-q*q*1.7-((x+Math.floor(p/2))%6===0&&i===0?.16:0);else l=1-q*q*1.6-(over?0:.07);l+=n;if(x<1||x>T-2)l-=.16;var z=((p*s+j)*W+x*s+i)*4;a[z]=o[0]*l;a[z+1]=o[1]*l;a[z+2]=o[2]*l;a[z+3]=255}}
g.putImageData(I,0,0);b.style.setProperty('--o',([0,-26,10,-14,18,-32,4,-20,14][k%9])+'px');b.style.setProperty('--f',D[k%D.length][1])})}
paint();var rs;addEventListener('resize',function(){clearTimeout(rs);rs=setTimeout(paint,150)});
B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(z){z.setAttribute('aria-pressed',z===b)});document.querySelector('[data-ss]').textContent=Z[i][0];document.querySelector('[data-st]').textContent=Z[i][1];document.querySelector('[data-sd]').textContent=Z[i][2];});});})();