window.HOURS = [null,[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","17:00"]]];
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
(function(){var B=document.querySelector('[data-glue]');if(!B)return;var c=B.querySelector('canvas'),x=c.getContext('2d',{willReadFrequently:true}),H=document.querySelector('.hero'),inp=H.querySelector('.gl__i'),go=H.querySelector('.gl__go'),jb=[].slice.call(H.querySelectorAll('[data-jar]')),bot=B.querySelector('.gb'),J=[["#ffcf4a","#f2a81d","#ffe9a0"],["#dfe6ee","#aab6c4","#ffffff"],["#ff3b4e","#c8102e","#ff8a80"],["#39d36a","#0f8a3f","#a9f59b"],["#ff6fb5","#e0318b","#ffc2e0"],["#ffd23f","#ff4f9a","#36c5f0"]],P='#1c2b63',still=matchMedia('(prefers-reduced-motion:reduce)').matches,W,HH,S,base,out,G=[],col=0,pr=1,la=.6,run=0,vis=1,seed=7;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}function rgb(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function blur(a,w,h,r){var t=new Float32Array(a.length),i,j,s,n=2*r+1;for(j=0;j<h;j++){s=0;for(i=-r;i<=r;i++)s+=a[j*w+Math.max(0,Math.min(w-1,i))];for(i=0;i<w;i++){t[j*w+i]=s/n;s+=a[j*w+Math.min(w-1,i+r+1)]-a[j*w+Math.max(0,i-r)]}}for(i=0;i<w;i++){s=0;for(j=-r;j<=r;j++)s+=t[Math.max(0,Math.min(h-1,j))*w+i];for(j=0;j<h;j++){a[j*w+i]=s/n;s+=t[Math.min(h-1,j+r+1)*w+i]-t[Math.max(0,j-r)*w+i]}}}
function layout(){var cw=B.clientWidth,ch=B.clientHeight;if(cw<40||ch<40)return;var d=Math.min(2,window.devicePixelRatio||1);S=Math.min(d,Math.sqrt(1000000/(cw*ch)));W=Math.round(cw*S);HH=Math.round(ch*S);c.width=W;c.height=HH;
var t=(inp.value.trim()||'glue').slice(0,9),fs=HH*.66;x.font=fs+'px "Pacifico"';var m=x.measureText(t).width,max=W*.74;if(m>max){fs*=max/m;m=max}var tx=W*.07+(max-m)/2,ty=HH*.60+fs*.16;
x.clearRect(0,0,W,HH);x.save();x.translate(tx,ty);x.rotate(-.045);x.font=fs+'px "Pacifico"';x.lineJoin='round';x.lineCap='round';x.lineWidth=Math.max(2,fs*.028);x.strokeStyle=x.fillStyle='#000';x.fillText(t,0,0);x.strokeText(t,0,0);x.restore();
var id=x.getImageData(0,0,W,HH),A=id.data,N=W*HH,al=new Float32Array(N),h=new Float32Array(N),i,j,k;for(i=0;i<N;i++)al[i]=h[i]=A[i*4+3]/255;var r=Math.max(2,Math.round(fs*.026));blur(h,W,HH,r);blur(h,W,HH,Math.max(1,r>>1));
var sh=new Float32Array(h);blur(sh,W,HH,r);var p=rgb(P);seed=77;base=new Uint8ClampedArray(N*4);
var fib=new Float32Array(N);for(k=0;k<N/900;k++){var fx=rnd()*W,fy=rnd()*HH,fa=rnd()*6.28,fl=6+rnd()*22,fv=(rnd()-.45)*20;for(j=0;j<fl*S;j++){i=(fy|0)*W+(fx|0);if(i>=0&&i<N)fib[i]+=fv;fx+=Math.cos(fa);fy+=Math.sin(fa);fa+=(rnd()-.5)*.16}}
var off=Math.round(fs*.03);for(j=0;j<HH;j++)for(i=0;i<W;i++){k=j*W+i;var n=(rnd()-.5)*13+fib[k],s=1-.62*Math.min(1,sh[Math.max(0,j-off)*W+Math.max(0,i-off)]*1.25),R=(p[0]+n)*s,g=(p[1]+n)*s,b=(p[2]+n)*s,a=al[k];if(a>0){var hx=(h[Math.min(N-1,k+1)]-h[Math.max(0,k-1)])*fs*.075,hy=(h[Math.min(N-1,k+W)]-h[Math.max(0,k-W)])*fs*.075,l=1/Math.sqrt(1+hx*hx+hy*hy),q=(-hx*-.5-hy*-.62+.62)*l*-1;q=((hx*.5+hy*.62)+.62)*l;var v=150+q*150,sp=Math.pow(Math.max(0,((hx*.36+hy*.5)+.86)*l/1.06),26)*120;R=R*(1-a)+(v+sp)*a;g=g*(1-a)+(v+3+sp)*a;b=b*(1-a)+(v+8+sp)*a}base[k*4]=R;base[k*4+1]=g;base[k*4+2]=b;base[k*4+3]=255}
out=x.createImageData(W,HH);G=[];var gs=Math.max(1.4,1.55*S),pts=0;for(i=0;i<N;i++)if(al[i]>.55)pts++;var want=Math.min(52000,pts/(gs*gs)*1.7),tries=0;while(G.length<want&&tries<want*30){tries++;i=(rnd()*N)|0;if(al[i]>.55)add(i%W,(i/W)|0,gs*(.8+rnd()*.75),0)}
for(k=0;k<620;k++){var o=G[(rnd()*want)|0];if(!o)break;var dd=(rnd()*rnd())*fs*.5,an=rnd()*6.28;add(o.x+Math.cos(an)*dd,o.y+Math.sin(an)*dd*.8,gs*(.8+rnd()*.5),1)}
var ex=tx+m*Math.cos(.045)+fs*.05,ey=ty-m*Math.sin(.045)-fs*.06;bot.style.left=ex/W*100+'%';bot.style.top=ey/HH*100+'%'}
function add(X,Y,s,st){G.push({x:X,y:Y,s:Math.max(1,Math.round(s)),c:(rnd()*3)|0,a:rnd()*6.28,b:rnd()*6.28,t:X/W*.72+rnd()*.28,o:st})}
function draw(){if(!out)return;var D=out.data,p=J[col].map(rgb),i,o,a,X,Y,q,w,k;D.set(base);for(i=0;i<G.length;i++){o=G[i];if(o.t>pr)continue;var f=(pr<1.15&&!o.o)?Math.max(0,1-(pr-o.t)*9):0;X=o.x|0;Y=(o.y-f*f*HH*.75)|0;var l=Math.pow(Math.abs(Math.cos(o.a+la)),7)*Math.pow(Math.abs(Math.cos(o.b+la*.6)),2),v=.64+l*.62,sp=l>.72?(l-.72)*850:0;a=p[o.c];for(q=0;q<o.s;q++)for(w=0;w<o.s;w++){if(X+w<0||X+w>=W||Y+q<0||Y+q>=HH)continue;k=((Y+q)*W+X+w)*4;D[k]=a[0]*v+sp;D[k+1]=a[1]*v+sp;D[k+2]=a[2]*v+sp}}x.putImageData(out,0,0)}
function pour(){cancelAnimationFrame(run);if(still){pr=2;draw();return}pr=-.05;B.classList.add('up');var t0=0;(function f(t){if(!t0)t0=t;pr=(t-t0)/1500;draw();if(pr<1.25)run=requestAnimationFrame(f);else{pr=2;draw()}})(performance.now())}
function wet(){cancelAnimationFrame(run);pr=-1;B.classList.remove('up');layout();draw()}
var tm;inp.addEventListener('input',function(){wet();clearTimeout(tm);tm=setTimeout(pour,900)});go.addEventListener('click',function(){clearTimeout(tm);seed=seed+13;layout();pour()});
jb.forEach(function(b){b.addEventListener('click',function(){clearTimeout(tm);col=+b.dataset.jar;jb.forEach(function(q){q.setAttribute('aria-pressed',q===b)});pour()})});
B.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect();la=.6+(e.clientX-b.left)/b.width*1.6+(e.clientY-b.top)/b.height*.8;if(pr>=2)draw()});
if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);if(!still)setInterval(function(){if(vis&&!document.hidden&&pr>=2){la+=.035;draw()}},140);
function start(){pr=2;B.classList.add('up');layout();draw()}var w0;addEventListener('resize',function(){if(B.clientWidth&&B.clientWidth!==w0){w0=B.clientWidth;layout();draw()}});w0=B.clientWidth;(document.fonts&&document.fonts.load?document.fonts.load('60px "Pacifico"','Cook'):Promise.resolve()).then(start,start)})();
(function(){document.querySelectorAll('[data-stock]').forEach(function(S){var f=S.querySelector('input'),D=[].slice.call(S.querySelectorAll('details')),bar=S.querySelector('.st__b'),none=S.querySelector('.st__none'),was=D.map(function(q){return q.open}),pick=[];
f.addEventListener('input',function(){var v=f.value.trim().toLowerCase(),any=0;D.forEach(function(q,i){var n=0;q.querySelectorAll('li').forEach(function(l){var ok=!v||l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!ok;if(ok)n++});q.hidden=!n;any+=n;q.open=v?true:was[i]});none.hidden=!!any});
function tell(){bar.hidden=!pick.length;bar.querySelector('b').textContent=pick.length;bar.querySelector('span').textContent=pick.length===1?'thing on your list':'things on your list';bar.querySelector('a').href='mailto:'+S.dataset.mail+'?subject='+encodeURIComponent(S.dataset.sub)+'&body='+encodeURIComponent('Hello, do you have these in?\n\n'+pick.join('\n')+'\n\nThank you!')}
S.querySelectorAll('li button').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);if(on)pick.push(b.textContent);else pick.splice(pick.indexOf(b.textContent),1);tell()})});S.querySelector('.st__x').addEventListener('click',function(){pick=[];S.querySelectorAll('li button').forEach(function(b){b.setAttribute('aria-pressed',false)});tell()})})})();