window.HOURS = [null,[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],null];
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
window.ASK=function(body){document.querySelectorAll('[data-ask]').forEach(function(a){if(a.dataset.ask)a.href='mailto:'+a.dataset.ask+'?subject='+encodeURIComponent(a.dataset.subj)+'&body='+encodeURIComponent(body)})};
(function(){document.querySelectorAll('[data-ah]').forEach(function(r){var i=r.querySelector('[data-ahd]');function up(){if(!i.value)return;var p=i.value.split('-'),now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));now.setHours(0,0,0,0);r.querySelectorAll('[data-ahn]').forEach(function(b){var d=new Date(+p[0],p[1]-1,+p[2]);d.setDate(d.getDate()-b.dataset.ahn);var late=d<now;b.className=late?'late':'';b.textContent=late?'Call first':'by '+d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})})}
var t=new Date();t.setDate(t.getDate()+21);i.value=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);i.addEventListener('input',up);i.addEventListener('change',up);up()})})();
(function(){var c=document.querySelector('[data-pcv]');if(!c)return;var J=JSON.parse(document.querySelector('[data-pj]').textContent),g=c.getContext('2d'),W=c.width,H=c.height,P=document.querySelector('[data-pl]'),V=document.querySelector('[data-pv]'),S=document.querySelector('[data-ph]'),kind=P.dataset.k,src=document.createElement('canvas'),sg=src.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,raf=0,ready=0;src.width=W;src.height=H;
function put(im,w,h){var k=Math.max(W/w,H/h),a=w*k,b=h*k;sg.clearRect(0,0,W,H);sg.drawImage(im,(W-a)/2,(H-b)/2,a,b);ready=1;paint(0)}
function paint(t){if(!ready)return;g.clearRect(0,0,W,H);if(kind!=='cloth'){g.drawImage(src,0,0);if(kind==='box'){g.globalCompositeOperation='soft-light';var b=g.createRadialGradient(W/2,H/2,60,W/2,H/2,W*.62);b.addColorStop(0,'rgba(255,255,255,.75)');b.addColorStop(1,'rgba(255,240,210,.12)');g.fillStyle=b;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}else{var m=g.createLinearGradient(0,0,0,H);m.addColorStop(0,'rgba(255,255,255,.08)');m.addColorStop(1,'rgba(10,14,24,.14)');g.fillStyle=m;g.fillRect(0,0,W,H)}return}
var step=4;for(var x=0;x<W;x+=step){var u=x/W,f=Math.sin(u*21+t)+.5*Math.sin(u*47-t*.7+1),q=Math.cos(u*21+t)+1.17*Math.cos(u*47-t*.7+1),sg2=Math.min(W-step,Math.max(0,x+q*5)),dy=6+f*7;g.drawImage(src,sg2,0,step,H,x,2,step+1,H-24+dy);g.fillStyle=q>0?'rgba(255,255,255,'+(q*.115).toFixed(3)+')':'rgba(12,8,24,'+(-q*.2).toFixed(3)+')';g.fillRect(x,2,step+1,H-24+dy)}}
function loop(t){paint(t/900);raf=requestAnimationFrame(loop)}
function pick(k){kind=k;P.dataset.k=k;S.classList.toggle('dim',k==='box');document.querySelector('[data-pd]').textContent=J.say[k];document.querySelectorAll('.pc__k [data-k]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});cancelAnimationFrame(raf);if(k==='cloth'&&!still)raf=requestAnimationFrame(loop);else paint(0)}
document.querySelectorAll('.pc__k [data-k]').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.k)})});
function tilt(a,b){P.style.setProperty('--ry',(a*13).toFixed(1)+'deg');P.style.setProperty('--rx',(-b*9).toFixed(1)+'deg');P.style.setProperty('--l',(50+a*62+b*16).toFixed(1)+'%');P.style.setProperty('--sx',(a*34).toFixed(0)+'px')}
V.addEventListener('pointermove',function(e){var r=V.getBoundingClientRect();tilt(((e.clientX-r.left)/r.width-.5)*2,((e.clientY-r.top)/r.height-.5)*2)});V.addEventListener('pointerdown',function(e){var r=V.getBoundingClientRect();tilt(((e.clientX-r.left)/r.width-.5)*2,((e.clientY-r.top)/r.height-.5)*2)});tilt(-.62,-.2);
document.querySelector('[data-pf]').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var u=URL.createObjectURL(f),im=new Image();im.onload=function(){put(im,im.naturalWidth,im.naturalHeight);URL.revokeObjectURL(u);c.setAttribute('aria-label','Your photo, printed')};im.src=u});
var a=new Image();a.onload=function(){put(a,1200,900)};a.src=J.art;
var R=document.querySelector('[data-rl]');if(R){var i=R.querySelector('[data-rli]'),s=R.querySelector('[data-rls]'),w=+R.dataset.rl;function up(){var L=+i.value,tot=L+6.5,k=Math.min(25,980/tot),h=w*k,x0=500-tot*k/2+5.2*k,y=392,top=y-h-14,o='',n,iw=h*4/3;o+='<path d="M0 392H1000V398H0Z" fill="#101210"/><clipPath id="rlc"><path d="M'+x0+' '+top+'H'+(x0+L*k)+'V'+(top+h)+'H'+x0+'Z"/></clipPath><path d="M'+(x0+6)+' '+(top+8)+'H'+(x0+L*k+8)+'V'+(top+h+8)+'H'+(x0+6)+'Z" fill="#101210" opacity=".22"/><g clip-path="url(#rlc)">';for(n=0;n*iw<L*k;n++)o+='<image href="'+J.art+'" x="0" y="0" width="'+(iw+1)+'" height="'+h+'" preserveAspectRatio="none" transform="translate('+(n%2?x0+(n+1)*iw:x0+n*iw)+' '+top+') scale('+(n%2?-1:1)+' 1)"/>';
o+='</g>';var r=Math.max(9,.95*k);o+='<rect x="'+(x0-r)+'" y="'+(top-9)+'" width="'+(r*1.5)+'" height="'+(h+18)+'" rx="5" fill="#fff" stroke="#101210" stroke-width="3"/><path d="M'+(x0-r*.55)+' '+(top-6)+'V'+(top+h+6)+'" stroke="#c9cfc2" stroke-width="'+(r*.4)+'"/>';
var u=5.6*k/100;o+='<g transform="translate('+(x0-3.3*k)+' 392) scale('+u+')" fill="#101210"><circle cx="0" cy="-92" r="8"/><path d="M-12 -80Q0 -87 12 -80L15 -46Q12 -42 10 -46L8 -70L8 0H1L0 -40L-1 0H-8L-8 -70L-10 -46Q-12 -42 -15 -46Z"/></g>';s.innerHTML=o;R.querySelector('[data-rlt]').textContent=w+' by '+L+' feet';R.querySelector('[data-rlu]').textContent=L<=8?'A wall in a small office.':L<=20?'The front of a wide shop.':L<=45?'About as long as a city bus, or a little more.':'Most of a side street of rowhouses.'}i.addEventListener('input',up);up()}})();