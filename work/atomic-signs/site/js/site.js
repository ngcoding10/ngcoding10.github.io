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

(function(){var sv=document.querySelector('[data-wall]');if(!sv)return;var q=function(s){return document.querySelector(s)},g=q('[data-words]'),dm=q('[data-dim]'),tx=q('[data-wt]'),rg=q('[data-wh]'),o=q('[data-wo]'),I=[["Black on white","#141210","#f6f4ee"],["Red on white","#d3121a","#f6f4ee"],["White on blue","#ffffff","#1d4fa3"],["Black on yellow","#141210","#ffd91a"]],F={sans:['"Archivo",sans-serif',700,.686,-.02],serif:['"Bodoni Moda",serif',600,.70,-.01],tall:['"League Gothic",sans-serif',400,.72,0]},f='sans',c=document.createElement('canvas').getContext('2d'),NS='http://www.w3.org/2000/svg';
var X0=16,XW=W0(),TOP=24,BOT=186;function W0(){return 298}
function fit(words,h){var F0=F[f],fs=h/F0[2];c.font=F0[1]+' 100px '+F0[0];var w=function(s){return (c.measureText(s).width/100+s.length*F0[3])*fs};var L=[],cur='';words.forEach(function(x){var t=cur?cur+' '+x:x;if(w(t)<=XW||!cur)cur=t;else{L.push(cur);cur=x}});if(cur)L.push(cur);var wide=Math.max.apply(null,L.map(w)),lead=h*1.32,tall=h+lead*(L.length-1);return{L:L,fs:fs,lead:lead,w:wide,tall:tall,ok:wide<=XW&&tall<=BOT-TOP}}
function draw(){var words=(tx.value.trim()||' ').split(/\s+/),h=+rg.value,r=fit(words,h);while(!r.ok&&h>2){h--;r=fit(words,h)}
var ey=154,y=Math.min(BOT-r.tall+h,Math.max(TOP+h,ey-r.tall/2+h*.5));if(y+r.lead*(r.L.length-1)>BOT)y=BOT-r.lead*(r.L.length-1);g.textContent='';r.L.forEach(function(l,i){var t=document.createElementNS(NS,'text');t.setAttribute('x',X0);t.setAttribute('y',y+i*r.lead);t.setAttribute('font-size',r.fs);t.setAttribute('style','font-family:'+F[f][0].replace(/"/g,"'")+';font-weight:'+F[f][1]+';letter-spacing:'+F[f][3]+'em');t.textContent=l;g.appendChild(t)});
dm.innerHTML='<path d="M8 '+y+'V'+(y-h)+'M5.500 '+y+'h5M5.500 '+(y-h)+'h5" fill="none"/>';o.textContent=h<24?h+' in':(Math.floor(h/12)+' ft'+(h%12?' '+(h%12)+' in':''));if(h!==+rg.value&&!draw.b){o.textContent+=' max'}document.querySelectorAll('[data-wm]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.wm===+rg.value)});var mk=q('[data-mark]');mk.style.opacity=y-h<26?0:1}
var qw=q('#quote [name="The words"]'),qs=q('#quote [name="Letter height or overall size"]');function fill(){if(qw)qw.value=tx.value.trim();if(qs)qs.value=o.textContent.replace(' max','')+' letters'}rg.addEventListener('input',function(){draw();fill()});tx.addEventListener('input',function(){draw();fill()});document.querySelectorAll('[data-wm]').forEach(function(b){b.addEventListener('click',function(){rg.value=b.dataset.wm;draw();fill()})});
document.querySelectorAll('[data-wf]').forEach(function(b){b.addEventListener('click',function(){f=b.dataset.wf;document.querySelectorAll('[data-wf]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()})});
document.querySelectorAll('[data-wi]').forEach(function(b){b.addEventListener('click',function(){var i=I[+b.dataset.wi];g.setAttribute('fill',i[1]);q('[data-wbg]').setAttribute('fill',i[2]);var mc=+b.dataset.wi<2?'#c8161d':i[1];['[data-mark] path','[data-dim]'].forEach(function(s){q(s).setAttribute('stroke',mc)});q('[data-mark] text').setAttribute('fill',mc);document.querySelectorAll('[data-wi]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});
draw();if(document.fonts){Promise.all([document.fonts.load('700 20px Archivo'),document.fonts.load('600 20px "Bodoni Moda"'),document.fonts.load('400 20px "League Gothic"')]).then(draw,draw)}
})();