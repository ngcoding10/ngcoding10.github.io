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

(function(){var H=document.querySelector('.q1jn');if(!H)return;var S=H.querySelector('.q1jn-c'),U=S.querySelector('[data-under]'),O=S.querySelector('[data-over]'),say=H.querySelector('[data-say]'),T=JSON.parse(say.dataset.say),K=[].slice.call(H.querySelectorAll('[data-k]')),C=[].slice.call(H.querySelectorAll('[data-c]')),cur='f',tm,still=matchMedia('(prefers-reduced-motion:reduce)').matches,tx=H.querySelector('.q1jn-t');
function fit(){H.style.setProperty('--th',tx.offsetHeight+'px')}fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
function show(k){if(k===cur)return;clearTimeout(tm);S.classList.remove('go');O.innerHTML='<use href="#q1jn-'+cur+'"/>';U.setAttribute('href','#q1jn-'+k);cur=k;say.textContent=T[k];K.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});if(still){O.innerHTML='';return}void S.getBoundingClientRect();S.classList.add('go');tm=setTimeout(function(){S.classList.remove('go');O.innerHTML=''},1050)}
O.innerHTML='';K.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)})});
C.forEach(function(b){b.addEventListener('click',function(){H.dataset.cloth=b.dataset.c;H.toggleAttribute('data-stripe',b.hasAttribute('data-s'));C.forEach(function(z){z.setAttribute('aria-pressed',z===b)});show('f')})})})();
// the sofa from the front, to scale: 1 inch is 6.6 units, measured up from the floor
(function(){var M=document.querySelector('[data-measure]');if(!M)return;var g=M.querySelector('svg'),v={w:84,h:34,a:7,arm:'roll',back:'cush',base:'leg'},Z=6.9,FY=520;
function L(d,o){return '<path d="'+d+'" '+(o||'fill="none"')+'/>'}function ft(n){var f=Math.floor(n/12),i=n%12;return n+' in'+(n>=48?' ('+f+' ft'+(i?' '+i+' in':'')+')':'')}
var small=matchMedia('(max-width:759px)');small.addEventListener&&small.addEventListener('change',function(){draw()});function draw(){var W=v.w*Z,H=v.h*Z,a=v.a*Z,x0=600-W/2,x1=600+W/2,sk=v.base==='skirt',leg=sk?0:5.2*Z,seat=18*Z,rail=seat-5.2*Z,arm=Math.min(25*Z,H-2*Z),Y=function(u){return FY-u},s='',b='fill="#e3e9f6"',b2='fill="#cfd9ef"',b3='fill="#f1f4fb"',n=Math.max(1,Math.round((v.w-2*v.a)/27)),i,ix0=x0+a,ix1=x1-a,cw=(ix1-ix0)/n;
 s+='<g stroke="#ded9cc" stroke-width="1">';for(i=0;i<=100;i++){var X=600+(i-50)*12*Z/2;s+='<path d="M'+X+' -420V'+FY+'"/>'}for(i=1;i<20;i++)s+='<path d="M-300 '+(FY-i*6*Z)+'H1500"/>';s+='</g><path d="M-200 '+FY+'H1400" stroke="#14203c" stroke-width="2.5"/>';
 s+='<g stroke="#14203c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
 // legs
 if(!sk)[x0+a*.55,x1-a*.55].concat(v.w>96?[600]:[]).forEach(function(q){s+=v.base==='leg'?L('M'+(q-11)+' '+Y(leg)+'q-3 8 2 12q-5 4 0 9L'+(q-7)+' '+FY+'h14l'+(-2)+' '+(-leg+21)+'q5 -5 0 -9q5 -4 2 -12z','fill="#b98650"'):L('M'+(q-12)+' '+Y(leg)+'L'+(q-6)+' '+FY+'h12L'+(q+12)+' '+Y(leg)+'z','fill="#b98650"')});
 // back
 var r=v.back==='cush'?10:26,bt=Y(H),inn=v.arm==='slope'?a*.2:0;s+=L('M'+(ix0-inn-4)+' '+Y(seat)+'V'+(bt+r)+'q0 '+(-r)+' '+r+' '+(-r)+(v.back==='cush'?'H':'Q600 '+(bt-14)+' ')+(ix1+inn+4-r)+(v.back==='cush'?'':' '+bt)+'q'+r+' 0 '+r+' '+r+'V'+Y(seat)+'z',b);
 if(v.back==='cush')for(i=0;i<n;i++){var c0=ix0+i*cw+3,c1=ix0+(i+1)*cw-3;s+=L('M'+(c0+8)+' '+(bt+16)+'Q'+(c0+c1)/2+' '+(bt+2)+' '+(c1-8)+' '+(bt+16)+'q7 4 6 14Q'+(c1+4)+' '+(Y(seat)+bt)/2+' '+(c1-2)+' '+(Y(seat)-2)+'H'+(c0+2)+'Q'+(c0-4)+' '+(Y(seat)+bt)/2+' '+(c0+2)+' '+(bt+30)+'q-1 -10 6 -14z',b3)}
 if(v.back==='but'){var bw=Math.max(40,(ix1-ix0)/Math.round((ix1-ix0)/64)),rows=Math.max(1,Math.floor((H-seat-34)/38)),k;for(k=0;k<rows;k++)for(i=0;i<=Math.round((ix1-ix0)/bw);i++){var bx=ix0+i*bw+(k%2?bw/2:0),by=Y(seat)-26-k*38;if(bx<ix0+16||bx>ix1-16)continue;s+='<path d="M'+bx+' '+by+'l'+bw/2+' -38M'+bx+' '+by+'l'+(-bw/2)+' -38" stroke-width="1.6" fill="none" opacity="'+(k===rows-1?0:.6)+'"/><circle cx="'+bx+'" cy="'+by+'" r="4.500" fill="#1f3f8f" stroke="none"/>'}}
 // rail and seat cushions
 s+=L('M'+x0+' '+Y(rail)+'H'+x1+'V'+Y(sk?0:leg)+'H'+x0+'z',b2);if(sk)for(i=1;i<n+1;i++){var kx=x0+(x1-x0)*i/(n+1);s+=L('M'+kx+' '+Y(rail-10)+'V'+FY+'M'+(kx-7)+' '+Y(rail-14)+'V'+FY)}
 for(i=0;i<n;i++){var s0=ix0+i*cw+1,s1=ix0+(i+1)*cw-1;s+=L('M'+(s0+9)+' '+Y(seat+3)+'Q'+(s0+s1)/2+' '+Y(seat+10)+' '+(s1-9)+' '+Y(seat+3)+'q9 2 8 10V'+Y(rail+8)+'q0 8 -8 8H'+(s0+9)+'q-8 0 -8 -8V'+Y(seat-7)+'q-1 -8 8 -10z',b3)}
 // arms
 [[x0,1],[x1,-1]].forEach(function(q){var X=q[0],d=q[1],t=Y(sk?rail-6:leg),o=function(u){return X+d*u};if(v.arm==='roll'){var R=Math.min(a*.62,30);s+=L('M'+o(a)+' '+t+'V'+Y(arm-R*1.5)+'A'+R+' '+R+' 0 1 '+(d>0?0:1)+' '+o(a-2*R+4)+' '+Y(arm-R*1.5)+'Q'+o(Math.max(2,a-2*R+8))+' '+Y(arm-R*3)+' '+o(2)+' '+Y(arm-R*3.4)+'V'+t+'z',b);s+='<circle cx="'+o(a-R+2)+'" cy="'+Y(arm-R)+'" r="'+R*.42+'" fill="none" stroke-width="1.8"/>'}else if(v.arm==='square')s+=L('M'+o(0)+' '+t+'V'+Y(arm)+'H'+o(a)+'V'+t+'z',b);else s+=L('M'+o(0)+' '+t+'V'+Y(arm-26)+'Q'+o(a*.2)+' '+Y(arm)+' '+o(a)+' '+Y(arm)+'V'+t+'z',b)});s+='</g>';
 // measurements
 var dl='stroke="#1f3f8f" stroke-width="2.500" fill="none"',tx=function(x,y,t,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" font-size="'+Math.round(Math.max(small.matches?700:840,W+230)*(small.matches?.043:.028))+'" font-weight="600" fill="#1f3f8f" style="font-family:var(--fb)" paint-order="stroke" stroke="#fbfaf6" stroke-width="10">'+t+'</text>'};
 s+='<path '+dl+' d="M'+x0+' 562H'+x1+'M'+x0+' 548v28M'+x1+' 548v28"/>'+tx(600,610,ft(v.w));var hx=Math.min(1158,x1+34);s+='<path '+dl+' d="M'+hx+' '+FY+'V'+Y(H)+'m-13 0h26M'+(hx-13)+' '+FY+'h26"/>'+tx(hx,Y(H)-16,v.h+' in');
 s+='<path '+dl+' d="M'+x0+' '+Y(arm+14)+'h'+a+'m0 -9v18M'+x0+' '+Y(arm+23)+'v18"/>'+tx(x0+a*.7,Y(arm+34),v.a+' in','end');g.innerHTML=s;var vw=Math.max(small.matches?700:840,W+230),vh=Math.max(vw*(small.matches?.62:.8),H+190);g.setAttribute('viewBox',(600-vw/2)+' '+(FY+116-vh)+' '+vw+' '+vh);
 M.querySelectorAll('[data-m]').forEach(function(i){i.previousElementSibling.textContent=ft(+i.value);i.setAttribute('aria-valuetext',i.value+' inches')});
 var nm=function(k){return M.querySelector('[data-o="'+k+':'+v[k]+'"]').textContent.toLowerCase()};M.querySelector('[data-send]').href='mailto:'+M.dataset.mail+'?subject='+encodeURIComponent('A sofa, '+v.w+' inches wide')+'&body='+encodeURIComponent('Hello,\n\nI would like to talk about a sofa.\n\nWidth: '+ft(v.w)+'\nBack height: '+v.h+' in\nArm width: '+v.a+' in\nArms: '+nm('arm')+'\nBack: '+nm('back')+'\nBase: '+nm('base')+'\n\nCould we set up a visit to the showroom?\n\nThank you,\n')}
M.addEventListener('input',function(e){if(e.target.dataset.m){v[e.target.dataset.m]=+e.target.value;draw()}});M.addEventListener('click',function(e){var b=e.target.closest('[data-o]');if(!b)return;var p=b.dataset.o.split(':');v[p[0]]=p[1];M.querySelectorAll('[data-o^="'+p[0]+':"]').forEach(function(q){q.setAttribute('aria-pressed',q===b)});draw()});draw()})();