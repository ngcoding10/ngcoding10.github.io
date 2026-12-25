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

(function(){function lathe(r,clay,glaze,id){var n=r.length;while(n&&!r[n-1])n--;var S=26,E=.17,p=[],i,j;for(i=0;i<n;i++)p.push([r[i],-i*S]);
var side=function(s,rev){var a=p.map(function(q){return[q[0]*s,q[1]]});if(rev)a.reverse();var d='';for(var i=0;i<a.length-1;i++){var A=a[Math.max(0,i-1)],B=a[i],C=a[i+1],D=a[Math.min(a.length-1,i+2)];d+='C'+(B[0]+(C[0]-A[0])/6).toFixed(1)+' '+(B[1]+(C[1]-A[1])/6).toFixed(1)+' '+(C[0]-(D[0]-B[0])/6).toFixed(1)+' '+(C[1]-(D[1]-B[1])/6).toFixed(1)+' '+C[0].toFixed(1)+' '+C[1].toFixed(1)}return d};
var top=p[n-1],R=top[0],y=top[1],b=p[0][0],body='M'+(-b)+' 0'+side(-1)+'A'+R+' '+(R*E)+' 0 0 0 '+R+' '+y+side(1,1)+'A'+b+' '+(b*E)+' 0 0 1 '+(-b)+' 0Z';
var rings='';for(i=0;i<n-1;i++)for(j=0;j<3;j++){var t=j/3,q=p[i][0]+(p[i+1][0]-p[i][0])*t,yy=p[i][1]-t*S;rings+='M'+(-q).toFixed(1)+' '+yy.toFixed(1)+'A'+q.toFixed(1)+' '+(q*E).toFixed(1)+' 0 0 0 '+q.toFixed(1)+' '+yy.toFixed(1)}
var gl='';if(glaze){var gy=-(n-1)*S*.34,k=Math.min(n-2,Math.floor(-gy/S)),t2=(-gy/S)-k,gr=(p[k][0]+(p[k+1][0]-p[k][0])*t2)+3;var d='M'+(-gr)+' '+gy;for(i=0;i<8;i++){var x1=-gr+gr*2*(i+.5)/8,x2=-gr+gr*2*(i+1)/8,c=Math.sqrt(Math.max(0,1-Math.pow(x2/gr,2)))*gr*E;d+='Q'+x1.toFixed(1)+' '+(gy+c+[22,9,30,12,25,8,19,10][i]).toFixed(1)+' '+x2.toFixed(1)+' '+(gy+c+[4,-2,5,0,3,-3,2,0][i]).toFixed(1)}
gl='<g clip-path="url(#'+id+'c)"><path d="'+d+'V'+(y-60)+'H'+(-400)+'V'+gy+'Z" fill="'+glaze+'"/><path d="'+d+'" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/><path d="'+d+'V'+(y-60)+'H'+(-400)+'V'+gy+'Z" fill="url(#'+id+'s)" opacity=".55"/></g>'}
return '<defs><clipPath id="'+id+'c"><path d="'+body+'"/></clipPath><linearGradient id="'+id+'g" x1="0" x2="1"><stop offset="0" stop-color="#1d0b06" stop-opacity=".5"/><stop offset=".2" stop-color="#fff" stop-opacity=".12"/><stop offset=".36" stop-color="#fff" stop-opacity=".42"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1d0b06" stop-opacity=".62"/></linearGradient><linearGradient id="'+id+'s" x1="0" x2="1"><stop offset=".12" stop-color="#fff" stop-opacity="0"/><stop offset=".24" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
+'<ellipse cx="0" cy="'+y+'" rx="'+R+'" ry="'+(R*E)+'" fill="'+(glaze||clay)+'"/><ellipse cx="0" cy="'+y+'" rx="'+R+'" ry="'+(R*E)+'" fill="#1d0b06" fill-opacity=".52"/><ellipse cx="0" cy="'+(y+5)+'" rx="'+(R*.9)+'" ry="'+(R*E*.8)+'" fill="#1d0b06" fill-opacity=".3"/><path d="'+body+'" fill="'+clay+'"/>'+gl+'<path d="'+body+'" fill="url(#'+id+'g)"/><g clip-path="url(#'+id+'c)" class="rings"><path d="'+rings+'" fill="none" stroke="#3a1409" stroke-opacity=".13" stroke-width="2"/><path d="'+rings+'" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.600" stroke-dasharray="30 150" class="spin"/></g><path d="M'+(-R)+' '+y+'A'+R+' '+(R*E)+' 0 0 0 '+R+' '+y+'" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>'}
var S=document.querySelector('[data-pw]'),P=document.querySelector('[data-pw-pot]'),say=document.querySelector('[data-pw-say]'),SH={"vase":[62,78,96,108,112,106,92,72,54,44,44,54],"bowl":[58,70,88,108,126,142,154,162,0,0,0,0],"mug":[72,80,82,82,81,81,82,84,0,0,0,0],"bottle":[70,92,104,106,98,80,56,38,28,26,28,36],"plate":[70,120,172,184,0,0,0,0,0,0,0,0]},T={"vase":"That’s a vase. The next beginner wheel classes start in January.","bowl":"That’s a bowl, and a good first pot.","mug":"That’s a mug. It still needs a handle.","plate":"That’s a plate. Flatter is harder than it looks.","bottle":"That’s a bottle. Narrow necks take a few weeks of practice."},start=[62,78,96,108,112,106,92,72,54,44,44,54],r=start.slice(),clay='#c47a55',gl='';
function kind(){var n=r.length;while(n&&!r[n-1])n--;var mx=Math.max.apply(0,r),h=n*26,mn=1e9;for(var i=n>>1;i<n;i++)mn=Math.min(mn,r[i]);if(h<120&&mx>120)return'plate';if(mn<34)return'bottle';for(i=1;i<n;i++)if(r[i]<mx*.68&&i>n*.3)return'vase';if(r[n-1]>=mx*.92&&mx*2>h*1.25)return'bowl';if(r[n-1]>mx*.86)return'mug';return'vase'}
function paint(){P.innerHTML=lathe(r,clay,gl,'p')}
function pt(e){var m=S.getScreenCTM();return[(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d-6]}
var on=false;function move(e){var q=pt(e),x=Math.min(196,Math.max(18,Math.abs(q[0]))),k=-q[1]/26;for(var i=0;i<r.length;i++){if(!r[i])continue;var w=Math.exp(-Math.pow((i-k)/1.25,2));r[i]=Math.max(i<1?34:18,Math.min(196,r[i]+(x-r[i])*w*.55))}paint()}
S.addEventListener('pointerdown',function(e){var q=pt(e);if(q[1]>14||Math.abs(q[0])>250)return;on=true;S.classList.add('used');try{S.setPointerCapture(e.pointerId)}catch(z){}move(e)});S.addEventListener('pointermove',function(e){if(on)move(e)});['pointerup','pointercancel'].forEach(function(n){S.addEventListener(n,function(){if(!on)return;on=false;say.textContent=T[kind()]||say.textContent})});
document.querySelectorAll('[data-gl]').forEach(function(b){b.addEventListener('click',function(){gl=b.dataset.gl;document.querySelectorAll('[data-gl]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});paint()})});
var nx=['bowl','bottle','mug','vase'],ni=0;document.querySelector('[data-pw-new]').addEventListener('click',function(){r=SH[nx[ni++%4]].slice();paint();say.textContent=T[kind()]||''});document.querySelectorAll('[data-pw-shape]').forEach(function(b){b.addEventListener('click',function(){r=SH[b.dataset.pwShape].slice();paint();say.textContent=T[kind()]||''})});
document.querySelectorAll('[data-wk]').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.wk;document.querySelectorAll('[data-wk]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('[data-wk-day]').forEach(function(l){var any=false;l.querySelectorAll('[data-k]').forEach(function(c){var ok=!k||(' '+c.dataset.k+' ').indexOf(' '+k+' ')>-1;c.hidden=!ok;any=any||ok});l.hidden=!any})})});
var B=document.querySelector('.ki__b'),w=B.querySelector('[data-ki-w]'),h=B.querySelector('[data-ki-h]');function ki(){var W=+w.value,H=+h.value;B.querySelector('[data-ki-wo]').textContent=W+' inches';B.querySelector('[data-ki-ho]').textContent=H+' inches';B.querySelector('[data-ki-p]').textContent='$'+(W*W*H*+B.dataset.rate).toFixed(2);var n=Math.max(3,Math.round(H*12.5/26)+1),a=[];for(var i=0;i<n;i++)a.push(W*9.200*(.74+.26*Math.sin(Math.PI*(i+.6)/(n+.2))));var y=H*12.5/((n-1)*26);B.querySelector('[data-ki-pot]').innerHTML='<g transform="scale(1 '+y.toFixed(3)+')">'+lathe(a,'#d9835a','','k')+'</g>'}w.oninput=h.oninput=ki;ki();})();
(function(){var n=new Date();document.querySelectorAll('.wk__c').forEach(function(a){a.querySelectorAll('span').forEach(function(s){var m=s.textContent.match(/Jan (\d+) to|Feb (\d+) to/);if(!m)return;var d=new Date(2027,m[1]?0:1,+(m[1]||m[2])+1);if(n>d&&s.textContent.indexOf('started')<0)s.textContent=s.textContent.replace(/(Jan|Feb) (\d+) to/,'started $1 $2, to')})})})();