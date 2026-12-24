window.HOURS = [null,[["08:00","20:00"]],[["08:00","20:00"]],[["08:00","20:00"]],[["08:00","20:00"]],[["08:00","20:00"]],[["09:00","19:00"]]];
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
(function(){var b=document.querySelector('[data-fs]');if(!b)return;var Q=function(k){return b.querySelector('[data-p='+k+']')},Z=JSON.parse(b.dataset.z),z=0,t=+b.dataset.t/100,R=document.querySelector('[data-fr]'),NS='http://www.w3.org/2000/svg',W=200,H=440,K=.17,al=b.querySelector('[data-all]'),ru=b.querySelector('[data-ruler]'),sh=b.querySelector('[data-shadow]'),nm=document.querySelector('[data-fn]'),cn=b.querySelector('[data-cn]'),vs=1;
function put(k,on,m,s){var g=Q(k);g.style.display=on?'':'none';if(on){g.setAttribute('transform','matrix('+m.join(' ')+')');g.querySelector('[data-sh]').setAttribute('opacity',s)}}
function flap(a){return{c:Math.cos(a),s:Math.sin(a)}}
function draw(){var u=Math.min(1,t/.55),v=Math.max(0,(t-.45)/.55),e=function(k){return k*k*(3-2*k)},a=flap(e(u)*Math.PI),r=flap(e(v)*Math.PI),X0=W,D=function(s){return s*W*K};
put('mid',1,[1,0,0,1,X0,0],0);
if(r.c>0.002)  {put('back',1,[r.c,D(r.s)/W,0,1,X0+W-W*r.c,D(r.s)],0);var g=Q('back');g.setAttribute('transform','matrix('+[r.c,-D(r.s)/W,0,1,X0+W-W*r.c,D(r.s)].join(' ')+')');g.querySelector('[data-sh]').setAttribute('opacity',.30*r.s);put('right',0)}else{put('back',0);put('right',r.c<-.002,[-r.c,D(r.s)/W,0,1,X0+W,0],.22*r.s)}
if(a.c>0.002){put('cover',1,[a.c,D(a.s)/W,0,1,X0,0],.30*a.s);put('left',0)}else{put('cover',0);put('left',a.c<-.002,[-a.c,-D(a.s)/W,0,1,X0+W*a.c,D(a.s)],.22*a.s)}
var l=Math.min(X0,X0+W*a.c),q=Math.max(X0+W,X0+W-W*r.c),mx=(l+q)/2,zz=Z[z],kx=Math.min(690/600,(500*zz[0]/zz[1])/600),ky=kx*(zz[1]/zz[0])*600/H;
al.setAttribute('transform','translate('+(380-mx*kx)+' '+(14+(506-H*ky)*.5)+')scale('+kx+' '+ky+')');sh.setAttribute('d','M'+(l+8)+' '+(H+4)+'H'+(q-4)+'L'+(q+16)+' '+(H+14)+'H'+(l+22)+'Z');
var h='',n=(q-l)/600*zz[0],per=600/zz[0],y=H+34/ky;h+='<g transform="translate('+l+' '+y+')scale('+1/kx+' '+1/ky+')"><rect width="'+(q-l)*kx+'" height="34" fill="#ffd21f" stroke="#1a1520" stroke-width="3"/>';for(var i=1;i<n-.05;i++)h+='<path d="M'+i*per*kx+' 1.500V'+13+'" stroke="#1a1520" stroke-width="2.200"/>'+(per*kx>30?'<text x="'+(i*per*kx-6)+'" y="28" font-size="14" text-anchor="end" style="font-family:var(--fb);font-weight:700;letter-spacing:0">'+i+'</text>':'');h+='<text x="'+(q-l)*kx/2+'" y="58" font-size="19" text-anchor="middle" style="font-family:var(--fb);font-weight:700;letter-spacing:0">'+(Math.abs(n-Math.round(n*2)/2)<.04||n<zz[0]/3+.1?(n<zz[0]/3+.1?'About '+(Math.round(zz[0]/3*10)/10):Math.round(n*2)/2):'About '+Math.round(n))+' inches wide</text></g>';ru.innerHTML=h;R.value=t*100}
function name(){var w=(nm.value.trim()||nm.defaultValue).split(/\s+/),L=[];w.forEach(function(x){if(L.length&&(L[L.length-1]+' '+x).length<=9)L[L.length-1]+=' '+x;else if(L.length<2)L.push(x);else L[1]+=' '+x});cn.innerHTML='';L.forEach(function(s,i){var e=document.createElementNS(NS,'text');e.textContent=s;e.setAttribute('x',100);e.setAttribute('y',L.length>1?72+i*27:86);var f=L.length>1?27:32;e.setAttribute('font-size',f);cn.appendChild(e);var g=Q('cover'),o=g.style.display;g.style.display='';var q=e.getComputedTextLength();g.style.display=o;if(q>172)e.setAttribute('font-size',f*172/q)})}
var on=0,sx,st;b.addEventListener('pointerdown',function(e){on=1;sx=e.clientX;st=t;try{b.setPointerCapture(e.pointerId)}catch(_){}});b.addEventListener('pointermove',function(e){if(!on)return;t=Math.max(0,Math.min(1,st-(e.clientX-sx)/b.clientWidth*1.200));draw()});['pointerup','pointercancel'].forEach(function(n){b.addEventListener(n,function(){on=0})});
R.addEventListener('input',function(){t=R.value/100;draw()});nm.addEventListener('input',function(){name();if(t>.2){t=0;draw()}});
document.querySelectorAll('.fk__z button').forEach(function(B){B.addEventListener('click',function(){z=+B.dataset.z;document.querySelectorAll('.fk__z button').forEach(function(x){x.setAttribute('aria-pressed',x===B)});document.querySelector('[data-zd]').textContent=Z[z][2];draw()})});var end=t;draw();name();if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&end>.2){t=0;draw();var q0=0,go=function(n){if(on||Math.round(R.value)!==Math.round(t*100))return;q0=q0||n;var k=Math.min(1,(n-q0)/1500);t=end*(k<.5?2*k*k:1-Math.pow(2-2*k,2)/2);draw();if(k<1)requestAnimationFrame(go)};setTimeout(function(){if(t===0&&!on)requestAnimationFrame(go)},1100)}if(document.fonts)document.fonts.ready.then(name)})();
document.querySelectorAll('[data-nu]').forEach(function(f){var I=f.querySelectorAll('input'),p=f.querySelector('[data-nl]'),w=f.querySelector('[data-w]'),e=f.querySelector('[data-e]');function up(){var L=[],N=[];I.forEach(function(x){if(x.checked){L.push(x.value);N.push(x.nextSibling.textContent)}});p.textContent=L.length?'Number '+N.join(', ')+': '+L.join(', '):f.dataset.none;var m=encodeURIComponent(L.length?'Hi, I would like a price for: '+L.join(', ')+'.':'Hi, I have a question about printing.');w.href='https://wa.me/'+f.dataset.wa+'?text='+m;e.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Print order')+'&body='+m}I.forEach(function(x){x.addEventListener('change',up)});up()});