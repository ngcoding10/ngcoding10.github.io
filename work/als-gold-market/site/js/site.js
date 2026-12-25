window.HOURS = [null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],null];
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

;(function(){var beam=document.getElementById('gsbeam');if(!beam)return;var bs=[].slice.call(document.querySelectorAll('[data-bring]')),load=document.querySelector('.gs-pan[data-side="-1"] .gs-load'),hang=[].slice.call(document.querySelectorAll('.gs-hang')),slip=document.querySelector('[data-slip]'),first=slip.textContent,call=document.querySelector('.hero .btn');
var spots=[[-104,152],[-20,148],[-66,164],[-6,166],[-92,134],[-34,126]];
function go(){var on=bs.filter(function(b){return b.getAttribute('aria-pressed')==='true'}),w=0;load.innerHTML='';on.map(function(b){w+=+b.dataset.w;return b}).forEach(function(b,i){var s=spots[i%6];var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform','translate('+s[0]+' '+s[1]+')');g.innerHTML=b.querySelector('svg').innerHTML;load.appendChild(g)});
var a=Math.max(-9,Math.min(9,9-w));beam.style.transform='rotate('+a+'deg)';hang.forEach(function(h){var sd=+h.dataset.side,r=a*Math.PI/180;h.style.transform='translate('+(450+sd*300*Math.cos(r))+'px,'+(168+sd*300*Math.sin(r))+'px)';h.removeAttribute('transform')});
slip.textContent=on.length?on.map(function(b,i){var t=b.dataset.l;return i?t.toLowerCase():t}).join(', ')+'. '+(on.length>1?'They get':'It gets')+' looked at while you wait, and you hear a number. Take cash, or take a loan.':first}
bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');go()})});go()})();
;(function(){var s=document.querySelector('[data-np]');if(!s)return;var inp=document.getElementById('np'),P=s.querySelector('[data-plate]'),C=s.querySelector('[data-chain]'),ask=document.querySelector('[data-npask]'),NS='http://www.w3.org/2000/svg',face=getComputedStyle(document.documentElement).getPropertyValue('--npf').trim();
function chain(a,b,sag){var pts=[],n=400,i,x,y;for(i=0;i<=n;i++){var t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t+sag*4*t*(1-t);pts.push([x,y])}var out='',step=11.5,acc=0,k=0;for(i=1;i<=n;i++){var dx=pts[i][0]-pts[i-1][0],dy=pts[i][1]-pts[i-1][1];acc+=Math.hypot(dx,dy);if(acc>=step){acc-=step;k++;var an=Math.atan2(dy,dx)*180/Math.PI,p=pts[i].map(function(v){return v.toFixed(1)});out+=k%2?'<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="9" ry="5.6" transform="rotate('+an.toFixed(0)+' '+p[0]+' '+p[1]+')" fill="none" stroke="#a8690f" stroke-width="4.4"/><ellipse cx="'+p[0]+'" cy="'+(p[1]-.7)+'" rx="9" ry="5.6" transform="rotate('+an.toFixed(0)+' '+p[0]+' '+p[1]+')" fill="none" stroke="#ffdc7d" stroke-width="1.8"/>':'<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="8.5" ry="2.6" transform="rotate('+an.toFixed(0)+' '+p[0]+' '+p[1]+')" fill="#8a540d"/><ellipse cx="'+p[0]+'" cy="'+(p[1]-1)+'" rx="6" ry="1.1" transform="rotate('+an.toFixed(0)+' '+p[0]+' '+p[1]+')" fill="#ffe9a6"/>'}}return out}
function draw(){var t=(inp.value||' ').trim()||' ',e=t.replace(/&/g,'&amp;').replace(/</g,'&lt;'),fs=210;P.innerHTML='<text font-family="'+face+'" font-size="'+fs+'" x="0" y="0">'+e+'</text>';var w=P.firstChild.getComputedTextLength();if(w>640){fs*=640/w;w=640}var x=500-w/2,y=250,T=' font-family="'+face.replace(/"/g,"'")+'" font-size="'+fs.toFixed(1)+'" x="'+x.toFixed(1)+'"',r=x+w,u=y+fs*.2,h=fs*.075,
bar='M'+(x-6)+' '+(u-h)+'C'+(x+w*.25)+' '+(u+h*.9)+' '+(x+w*.75)+' '+(u+h*.9)+' '+(r+6)+' '+(u-h)+'C'+(r+20)+' '+(u-h*2.6)+' '+(r+4)+' '+(u-h*3.4)+' '+(r-6)+' '+(u-h*2.2)+'C'+(x+w*.75)+' '+(u-h*.1)+' '+(x+w*.25)+' '+(u-h*.1)+' '+(x+6)+' '+(u-h*2.2)+'C'+(x-4)+' '+(u-h*3.4)+' '+(x-20)+' '+(u-h*2.6)+' '+(x-6)+' '+(u-h)+'Z';
P.innerHTML='<g transform="translate(5 9)" opacity=".28" fill="#000"><text'+T+' y="'+y+'" stroke="#000" stroke-width="7">'+e+'</text><path d="'+bar+'"/></g><g fill="#7a470a" stroke="#7a470a" stroke-width="9" stroke-linejoin="round"><text'+T+' y="'+(y+3)+'">'+e+'</text><path d="'+bar+'" transform="translate(0 3)"/></g><g fill="url(#npg)" stroke="url(#npg)" stroke-width="5" stroke-linejoin="round"><path d="'+bar+'"/><text'+T+' y="'+y+'">'+e+'</text></g><text'+T+' y="'+(y-1.6)+'" fill="none" stroke="#fff6d2" stroke-width="1.3" opacity=".75">'+e+'</text>';
var hy=y-fs*.42,L=[x-14,hy],R=[r+10,hy];try{var cx=document.createElement('canvas');cx.width=1000;cx.height=400;cx=cx.getContext('2d',{willReadFrequently:true});cx.font=fs.toFixed(1)+'px '+face;cx.fillText(t,x,y);var im=cx.getImageData(0,Math.round(hy)-9,1000,18).data,a=1e4,b=-1;for(var q=0;q<im.length/4;q++)if(im[q*4+3]>120){var px=q%1000;if(px<a)a=px;if(px>b)b=px}if(b>0){L[0]=a-9;R[0]=b+9}}catch(e){}C.innerHTML=chain([-30,-60],L,46)+chain(R,[1030,-60],46)+[L,R].map(function(q){return'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="11" fill="none" stroke="#a8690f" stroke-width="6"/><circle cx="'+q[0]+'" cy="'+(q[1]-1)+'" r="11" fill="none" stroke="#ffdc7d" stroke-width="2.4"/>'}).join('');
if(ask)ask.href=ask.href.split('?')[0]+'?subject='+encodeURIComponent('Nameplate: '+t)+'&body='+encodeURIComponent('Hi, I would like a nameplate that says '+t+'. ')}
inp.addEventListener('input',draw);draw();if(document.fonts)document.fonts.load('100px '+face,'Aa').then(draw)})();
(function(){var r=document.querySelector('[data-bring=ring]');if(r)r.click()})();
(function(){document.querySelectorAll('#visit *').forEach(function(e){if(!e.children.length&&e.textContent.trim()==='Closed')e.textContent='Call first'})})();