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

(function(){var s=document.querySelector('.fs');if(!s)return;var CX=[250,400,550,700],R=46,CY=470,T=196,L=168,off=[0,.25,.75,.5],J={"diag":["Diagnostics","Cylinder three isn't firing","You feel a shake at the light. We see one beat missing on the screen, and which cylinder it belongs to."],"fix":["Repairs","New plug, four beats again","Out with the part that failed, in with a good one. Then we run it and look at the screen once more."],"keep":["Maintenance","Black oil out, gold oil in","The cheap visit that puts off the expensive one. Fresh oil, and a look at whatever is wearing out next."]},job='diag',th=1.1,fixAt=0,oil=0,rpm=document.querySelector('[data-rpm]'),tr=document.querySelector('[data-tr]'),C=[].map.call(s.querySelectorAll('[data-c]'),function(g,i){var q=function(k){return g.querySelector(k)};return{gas:q('[data-gas]'),b:q('[data-bang]'),i:q('[data-in]'),e:q('[data-ex]'),li:q('[data-lobe=i]'),le:q('[data-lobe=e]'),pl:q('[data-plug]'),rod:q('[data-rod]'),p:q('[data-pis]'),n:q('[data-num]'),w:s.querySelector('[data-w="'+i+'"]')}}),teeth=s.querySelectorAll('[data-tooth]'),oe=s.querySelector('[data-oil]'),os=s.querySelector('[data-oils]');
function mix(a,b,t){return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')'}var IN=[82,164,214],SQ=[150,120,190],HOT=[255,150,40],OUT=[122,96,88],GR=[112,116,120];
function bump(p,a,b){return p<a||p>b?0:Math.sin((p-a)/(b-a)*Math.PI)}
function draw(){C.forEach(function(c,i){var p=((th/12.566)+off[i])%1,a=p*12.566,cy=Math.cos(a),pin=CY-R*cy,top=pin-L-46+20,dead=job==='diag'&&i===2;top=Math.max(T+8,top-0);c.p.setAttribute('transform','translate(0 '+top+')');c.rod.setAttribute('y',top+40);c.rod.setAttribute('height',Math.max(10,pin-top-26));c.gas.setAttribute('height',Math.max(4,top-T+2));
var col=p<.25?mix(IN,IN,0):p<.5?mix(IN,SQ,(p-.25)*4):p<.75?(dead?mix(SQ,GR,Math.min(1,(p-.5)*8)):mix([255,236,150],HOT,Math.min(1,(p-.5)*6))):(dead?mix(GR,GR,0):mix(HOT,OUT,Math.min(1,(p-.75)*6)));c.gas.setAttribute('fill',col);
var b=p>.485&&p<.6&&!dead?1-Math.abs(p-.53)/.07:0;c.b.setAttribute('opacity',Math.max(0,b).toFixed(2));var li=bump(p,0,.26),le=bump(p,.73,1);c.i.setAttribute('transform','translate(0 '+li*15+')');c.e.setAttribute('transform','translate(0 '+le*15+')');c.li.setAttribute('transform','translate(0 '+li*11+')');c.le.setAttribute('transform','translate(0 '+le*11+')');
var w=c.w.children,m=Math.min(pin,CY)-16,h=Math.abs(pin-CY)+32;w[0].setAttribute('y',m);w[0].setAttribute('height',h);w[1].setAttribute('y',m);w[1].setAttribute('height',h);w[2].setAttribute('y',pin-13);c.n.setAttribute('opacity',0)});
for(var k=0;k<teeth.length;k++)teeth[k].setAttribute('y',354+((k*18+th*30)%232));
var pts=[],x;for(x=0;x<=600;x+=4){var ph=((x/600)*4+0)%4,n=Math.floor(ph),f=ph-n,ord=[0,2,3,1][n],y=70;if(!(job==='diag'&&ord===2)){if(f<.06)y=70-58*(f/.06);else if(f<.12)y=12+46*((f-.06)/.06);else if(f<.5)y=58-6*Math.sin((f-.12)*40)*(1-f*2)}else y=70-3*Math.sin(f*30);pts.push(x+','+y.toFixed(1))}tr.setAttribute('points',pts.join(' '));
oe.setAttribute('fill',mix([28,20,12],[222,158,40],oil));os.setAttribute('fill',mix([74,58,34],[255,214,110],oil))}
var vis=true,A,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches,last;function tick(t){var dt=Math.min(.05,((t-(last||t))/1000)||0);last=t;th+=dt*(.8+rpm.value*.16)*(job==='diag'?1+.28*Math.sin(th*.5):1);if(job==='keep')oil=Math.min(1,oil+dt*.8);draw();if(vis&&!quiet)A=requestAnimationFrame(tick)}
function set(j){job=j;document.querySelectorAll('[data-job]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.job===j)});document.querySelector('[data-jt]').textContent=J[j][1];document.querySelector('[data-jl]').textContent=J[j][2];var p=C[2].pl;if(j==='fix'){p.style.transform='translateY(-90px)';p.style.opacity=0;setTimeout(function(){p.style.transform='';p.style.opacity=1},quiet?0:650)}else{p.style.transform='';p.style.opacity=1}if(j==='diag')oil=0;if(quiet){if(j==='keep')oil=1;draw()}}
document.querySelectorAll('[data-job]').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.job)})});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){var n=e[0].isIntersecting;if(n&&!vis){vis=true;last=0;if(!quiet)A=requestAnimationFrame(tick)}else if(!n)vis=false}).observe(s);draw();if(!quiet)A=requestAnimationFrame(tick)})();
(function(){var b=document.querySelector('[data-tu]');if(!b)return;var P={},m=b.querySelector('[data-tm]'),a=b.querySelector('[data-ts]');function up(){var k=Object.keys(P),l=k.map(function(q){return q+' '+P[q].toLowerCase()+'.'});m.textContent=k.length?l.join(' '):m.dataset.e;a.href='mailto:'+b.dataset.mail+'?subject='+encodeURIComponent(b.dataset.subject)+'&body='+encodeURIComponent('Hello,\n\n'+(k.length?l.join('\n')+'\n\n':'')+'Year, make and model: \nMy name and phone: \n')}b.querySelectorAll('[data-tq]').forEach(function(x){x.addEventListener('click',function(){var on=x.getAttribute('aria-pressed')==='true';b.querySelectorAll('[data-tq="'+x.dataset.tq+'"]').forEach(function(z){z.setAttribute('aria-pressed','false')});if(on)delete P[x.dataset.q];else{x.setAttribute('aria-pressed','true');P[x.dataset.q]=x.textContent}up()})});up()})();