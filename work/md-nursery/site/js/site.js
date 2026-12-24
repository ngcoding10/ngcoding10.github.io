window.HOURS = [null,[["9:00","17:30"]],[["9:00","17:30"]],[["9:00","17:30"]],[["9:00","17:30"]],[["9:00","17:30"]],[["9:00","17:30"]]];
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

(function(){var H=document.querySelector('[data-yard]');if(!H)return;var BD=JSON.parse(H.dataset.yard),svg=H.querySelector('.lot svg'),I={},O={},cur=0,q=function(s){return H.querySelector(s)};['l','w','d'].forEach(function(k){I[k]=q('[data-i='+k+']');O[k]=q('[data-o='+k+']')});
var seed;function R(){seed=(seed*16807)%2147483647;return seed/2147483647}var F=100;function P(x,y,z){return [(x-y)*.866*F,((x+y)*.5-(z||0))*F]}function n(v){return Math.round(v*10)/10}function pt(a){return n(a[0])+' '+n(a[1])}function poly(a){return 'M'+a.map(function(p){return pt(P(p[0],p[1],p[2]))}).join('L')+'Z'}function pa(d,f,x){return '<path d="'+d+'" fill="'+f+'"'+(x||'')+'/>'}function use(id,x,y,z,k){var p=P(x,y,z);return '<use href="#'+id+'" transform="translate('+pt(p)+')scale('+n(k*10)/10+')"/>'}
function bar(X,Y){function p(x,y,z){return pt(P(X+x,Y+y,z))}function ln(a,b,w,c){return '<path d="M'+p.apply(0,a)+'L'+p.apply(0,b)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>'}function qd(a,f){return pa('M'+a.map(function(v){return p.apply(0,v)}).join('L')+'Z',f)}
var A=[.9,-1.1,2.05],B=[4.1,-1.1,1.95],C=[4.1,1.1,1.95],D=[.9,1.1,2.05],a=[1.7,-.62,.95],b=[3.3,-.62,.95],c=[3.3,.62,.95],e=[1.7,.62,.95],s='',i,w='',w2='';var sp=P(X+2.6,Y+.2,0);s+='<ellipse cx="'+n(sp[0])+'" cy="'+n(sp[1])+'" rx="250" ry="105" fill="#7a4a10" opacity=".35"/>';
s+=ln([.8,-.3,.68],[5.7,-.85,2.15],13,'#8b5a2c')+ln([3.2,-.6,1],[3.5,-.72,.03],12,'#2f3437');for(i=0;i<=24;i++){var t=i/24*6.2832;w+=(i?'L':'M')+p(.8+Math.cos(t)*.67,0,.67+Math.sin(t)*.67);w2+=(i?'L':'M')+p(.8+Math.cos(t)*.34,.02,.67+Math.sin(t)*.34)}s+='<path d="'+w+'Z" fill="#23201e" stroke="#23201e" stroke-width="20" stroke-linejoin="round"/><path d="'+w2+'Z" fill="#c9ced0"/>';
s+=qd([A,B,C,D],'#0f3b23');var m=P(X+2.5,Y,2.02);s+='<path d="M'+p(1.15,-.8,2.02)+'Q'+n(m[0]-10)+' '+n(m[1]-150)+' '+p(3.9,-.2,1.98)+'L'+p(3.95,.95,1.97)+'L'+p(1.1,.95,2.03)+'Z" fill="url(#yh)"/>';s+=qd([D,C,c,e],'#1f7a45')+qd([C,B,b,c],'#155c33');s+='<path d="M'+p.apply(0,A)+'L'+p.apply(0,D)+'L'+p.apply(0,C)+'L'+p.apply(0,B)+'" fill="none" stroke="#46b06f" stroke-width="9" stroke-linejoin="round"/>';
s+=ln([.8,.3,.68],[5.7,.85,2.15],14,'#b87a3d')+ln([4.9,.76,1.92],[5.8,.86,2.18],24,'#21170f')+ln([4.9,-.76,1.92],[5.8,-.86,2.18],22,'#21170f')+ln([3.2,.6,1],[3.5,.72,.03],13,'#3a4044')+ln([3.5,-.72,.03],[3.5,.72,.03],10,'#3a4044');return s}
function heap(X,Y,r){var c=P(X,Y,0),rx=r*1.2247*F,ry=r*.7071*F,h=r*.72*F,x=c[0],y=c[1],s='<ellipse cx="'+n(x+rx*.14)+'" cy="'+n(y+ry*.1)+'" rx="'+n(rx*1.14)+'" ry="'+n(ry*1.08)+'" fill="#7a4a10" opacity=".35"/>',i;
s+='<path d="M'+n(x-rx)+' '+n(y)+'C'+n(x-rx*.62)+' '+n(y-ry*.35-h*.12)+' '+n(x-rx*.3)+' '+n(y-h-ry*.18)+' '+n(x)+' '+n(y-h-ry*.18)+'C'+n(x+rx*.28)+' '+n(y-h-ry*.18)+' '+n(x+rx*.6)+' '+n(y-ry*.35-h*.12)+' '+n(x+rx)+' '+n(y)+'A'+n(rx)+' '+n(ry)+' 0 0 1 '+n(x-rx)+' '+n(y)+'Z" fill="url(#yh)"/>';
seed=77;var N=Math.min(420,90+r*70);for(i=0;i<N;i++){var a=R()*6.283,t=Math.sqrt(R()),ex=Math.cos(a)*t,ey=Math.sin(a)*t,z=(1-t)*(1-t*.25);if(ey<-.55&&t>.6)continue;var k=5+R()*9*(i%9?1:2),lit=ex<-.1?0:1;s+='<ellipse cx="'+n(x+ex*rx)+'" cy="'+n(y+ey*ry-z*(h+ry*.18)*.96)+'" rx="'+n(k*1.2)+'" ry="'+n(k*.8)+'" fill="'+['#8f5d3c','#3a2013','#6a4029','#1d0f08'][Math.floor(R()*2)+lit*(R()>.4?2:0)]+'" opacity=".8"/>'}
for(i=0;i<22;i++){a=R()*3.4-.1;t=1.02+R()*.16;s+='<ellipse cx="'+n(x+Math.cos(a)*rx*t)+'" cy="'+n(y+Math.sin(a)*ry*t)+'" rx="'+n(5+R()*9)+'" ry="'+n(4+R()*5)+'" fill="#4a2b1a"/>'}return s}
function shovel(X,Y,r){var c=P(X,Y,0),h=(r*.72+r*.127)*F,x=c[0]+r*.2*F,y=c[1]-h*.72,s='<g transform="translate('+n(x)+' '+n(y)+')rotate(16)">';return s+'<path d="M0 10V-330" stroke="#c98a45" stroke-width="15" stroke-linecap="round"/><path d="M-4 0V-326" stroke="#efc07e" stroke-width="4"/><path d="M-34 -372H34M-30 -372L-6 -322M30 -372L6 -322" stroke="#b3321c" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M-13 -14H13L22 30Q0 44 -22 30Z" fill="#7d878c"/></g>'}
function bed(k,L,W,D){var z=Math.max(.12,D/12),s='',x,y,i;s+=pa(poly([[-.1,W+.6,0],[L+.9,W+.6,0],[L+.9,.3,0],[L,0,0],[0,W,0]]),'#7a4a10',' opacity=".3"');
var lawn=k==='lawn';if(!lawn){s+=pa(poly([[0,0,z],[L,0,z],[L,W,z],[0,W,z]]),'#4a2b1a');seed=5;for(i=0;i<Math.min(500,L*W*5);i++){var p=P(.2+R()*(L-.4),.2+R()*(W-.4),z),e=4+R()*8;s+='<ellipse cx="'+n(p[0])+'" cy="'+n(p[1])+'" rx="'+n(e*1.3)+'" ry="'+n(e*.7)+'" fill="'+['#6a4029','#2c180d','#7f5236'][i%3]+'"/>'}}
else{for(i=0;i<W;i+=2){s+=pa(poly([[0,i,z],[L,i,z],[L,Math.min(W,i+2),z],[0,Math.min(W,i+2),z]]),i%4?'#5fae45':'#4b9a3c')}seed=9;for(i=0;i<Math.min(900,L*W*9);i++){p=P(R()*L,R()*W,z);s+='<path d="M'+pt(p)+'l'+n(-4+R()*8)+' '+n(-9-R()*9)+'" stroke="'+(i%2?'#86c95b':'#367f30')+'" stroke-width="5" stroke-linecap="round"/>'}}
var b1=lawn?'#5b3520':'#c98a4a',b2=lawn?'#43261a':'#9c6330';s+=pa(poly([[0,W,z],[L,W,z],[L,W,0],[0,W,0]]),b1)+pa(poly([[L,0,z],[L,W,z],[L,W,0],[L,0,0]]),b2);if(!lawn){var t=.16;s+=pa(poly([[0,0,z],[L,0,z],[L,t,z],[0,t,z]]),'#e0a765')+pa(poly([[0,0,z],[t,0,z],[t,W,z],[0,W,z]]),'#e0a765');for(i=1;i<z*2;i++){var q=i/2;s+='<path d="M'+pt(P(0,W,q))+'L'+pt(P(L,W,q))+'L'+pt(P(L,0,q))+'" stroke="#5e3817" stroke-width="5" fill="none"/>'}}
var pl=[],sx,sy;function row(id,y,sp,k,o){var c=Math.max(1,Math.floor((L-.6)/sp)),g=(L-(c-1)*sp)/2;for(var i=0;i<c;i++)pl.push([id,g+i*sp,y,k*(.92+((i*7+o)%5)*.035)])}
if(k==='flowers'){y=.55;if(W>=5){row('yarb',1.25,2.9,.95,1);y=2.6}if(W>=3){for(;y<W-1.6;y+=2.9)row('yhyd',y+.75,3,.86,Math.round(y))}for(y=Math.max(.5,W-1.35);y<W-.2;y+=.85)row('yann',y,.95,.95,Math.round(y*3))}
if(k==='vegetables'){for(y=.9,i=0;y<W-.3;y+=i%2?1.5:1.9,i++)row(i%2||W<3&&i?'ylet':'ytom',y,i%2?1.15:1.9,i%2?.95:1,i);}
pl.sort(function(a,b){return a[1]+a[2]-b[1]-b[2]}).forEach(function(p){s+=use(p[0],p[1],p[2],z,p[3])});
if(!lawn){s+=pa(poly([[0,W-t,z],[L,W-t,z],[L,W,z],[0,W,z]]),'#e0a765')+pa(poly([[L-t,0,z],[L,0,z],[L,W,z],[L-t,W,z]]),'#d3965a')}return s}
function draw(){var L=+I.l.value,W=+I.w.value,D=+I.d.value,k=BD[cur].k,v=L*W*D/12,r=Math.cbrt(v/.75),yd=v/27,wide=svg.clientWidth/svg.clientHeight>1.5;O.l.textContent=L+' ft';O.w.textContent=W+' ft';O.d.textContent=D+' in';
var y=yd<9.95?(Math.ceil(yd*10-.001)/10).toFixed(1).replace('.0',''):String(Math.ceil(yd)),b=Math.max(1,Math.ceil(v/6-.001));q('[data-y]').textContent=y;q('[data-b]').textContent=b;q('[data-yl]').textContent=y==='1'?'cubic yard':'cubic yards';q('[data-bl]').textContent=b===1?'wheelbarrow load':'wheelbarrow loads';
var hx,hy,wx,wy;if(wide){hx=L+r+2.4;hy=-r*.4;wx=hx+r*.6+.5;wy=hy+r+2.4}else{hx=Math.max(r*.35,L*.18);hy=W+r+1.9;wx=hx+r+1.6;wy=W+2.6+r*.35}
var pad=1.1,xs=[],ys=[];function ad(p,l,rr,t,bt){xs.push(p[0]-l,p[0]+rr);ys.push(p[1]-t,p[1]+bt)}ad(P(0,0,0),0,0,k==='lawn'?30:k==='flowers'&&W>=5?470:k==='vegetables'?250:200,0);ad(P(L,0,0),0,0,k==='flowers'&&W>=5?300:100,0);ad(P(0,W,0),60,0,0,0);ad(P(L,W,0),0,0,0,60);ad(P(hx,hy,0),r*1.3*F,r*1.35*F,r*F*.8+330,r*.8*F);ad(P(wx+5.8,wy,0),0,40,0,40);ad(P(wx,wy,0),40,0,0,40);
var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys),cw=svg.clientWidth||390,chh=svg.clientHeight||330,K=Math.max((x1-x0)/(cw-96),(y1-y0)/(chh-30)),vw=cw*K,vh=chh*K,cx=(x0+x1)/2+(wide?0:34*K),cy=(y0+y1)/2;svg.setAttribute('viewBox',[n(cx-vw/2),n(cy-vh/2),n(vw),n(vh)].join(' '));
function dim(a,b,t,dx,dy,an){var p=P.apply(0,a),e=P.apply(0,b),m=[(p[0]+e[0])/2+dx*K,(p[1]+e[1])/2+dy*K];return '<path d="M'+pt(p)+'L'+pt(e)+'" stroke="#21170f" stroke-width="'+n(2.4*K)+'"/><circle cx="'+n(p[0])+'" cy="'+n(p[1])+'" r="'+n(4*K)+'" fill="#21170f"/><circle cx="'+n(e[0])+'" cy="'+n(e[1])+'" r="'+n(4*K)+'" fill="#21170f"/><text x="'+n(m[0])+'" y="'+n(m[1])+'" font-size="'+n(23*K)+'" text-anchor="'+an+'">'+t+'</text>'}
var g=14*K/F;var s=bed(k,L,W,D)+dim([L+g,0,0],[L+g,W,0],W+' ft',14,22,'start');var h=heap(hx,hy,r)+(r>.9?shovel(hx,hy,r):'');s+=h+bar(wx,wy);s=dim([0,-g,0],[L,-g,0],'',0,0,'start')+s;var e=P(L,-g,0);s+='<text x="'+n(e[0]+7*K)+'" y="'+n(e[1]-8*K)+'" font-size="'+n(23*K)+'">'+L+' ft</text>';svg.innerHTML=s}
var B=[].slice.call(H.querySelectorAll('.bt button'));function set(i){cur=i;var b=BD[i];I.l.value=b.l;I.w.value=b.w;I.d.value=b.d;B.forEach(function(z,j){z.setAttribute('aria-pressed',i===j)});draw()}B.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});['l','w','d'].forEach(function(k){I[k].addEventListener('input',draw)});addEventListener('resize',draw);set(0)})();