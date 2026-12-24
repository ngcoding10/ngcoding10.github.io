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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var g=document.querySelector('[data-g]');if(!g)return;var q=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},E=[["Purple","#3a2590","#291a6b"],["Navy","#16294f","#0d1a35"],["Forest","#1d4a3b","#123126"]],N=[["White","#ffffff","#f1ecff","#e4dcf7"],["Silver","#f4f7f9","#a9b4bd","#d5dde2"],["Gold","#ffe7a0","#d29f3a","#f1c96a"]],T=[g].concat(A('.ne text').filter(function(t){return t!==g}).slice(0,2)),R=A('[data-w]').sort(function(a,b){return a.dataset.w-b.dataset.w}),pen=q('[data-pen]'),fl=q('[data-fl]'),inp=q('[data-in]'),id=0,Y=[278,366,438],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fit(){g.textContent=inp.value.trim()||inp.defaultValue;g.setAttribute('font-size',104);var w=g.getComputedTextLength();if(w>620)g.setAttribute('font-size',104*620/w)}
function box(i){var L=T[i].getComputedTextLength();return[440-L/2-(i?14:34),440+L/2+(i?14:34)]}
function at(i,x,k){pen.setAttribute('transform','translate('+x+' '+(Y[i]-(still||k===1?0:(Math.sin(x/7)*.5+.5)*(i?24:50)))+')')}
function rest(){R.forEach(function(r){r.setAttribute('width',1100)});fl.setAttribute('opacity',1);var b=box(2);pen.setAttribute('transform','translate('+(b[1]+78)+' 486)')}
function write(){cancelAnimationFrame(id);fit();if(still)return rest();R.forEach(function(r){r.setAttribute('width',0)});fl.setAttribute('opacity',0);var B=[0,1,2].map(box),D=B.map(function(b,i){return (b[1]-b[0])*(i?1.7:2.600)}),s=performance.now();(function f(n){var t=n-s,i=0;while(i<3&&t>D[i]+160){t-=D[i]+160;R[i].setAttribute('width',1100);i++}if(i>2)return rest();var k=Math.min(1,t/D[i]),x=B[i][0]+(B[i][1]-B[i][0])*k;R[i].setAttribute('width',Math.max(0,x+40));at(i,x,k);id=requestAnimationFrame(f)})(s)}
inp.addEventListener('input',function(){cancelAnimationFrame(id);fit();rest();pen.setAttribute('transform','translate('+(box(0)[1]+4)+' 272)')});inp.addEventListener('change',function(){rest()});q('[data-again]').addEventListener('click',write);
function pick(s,f){A(s).forEach(function(b,i){b.addEventListener('click',function(){A(s).forEach(function(x){x.setAttribute('aria-pressed',x===b)});f(i)})})}
pick('[data-env]',function(i){q('[data-e1]').setAttribute('fill',E[i][1]);A('[data-e2]').forEach(function(p){p.setAttribute('fill',E[i][2])})});pick('[data-ink]',function(i){A('[data-i]').forEach(function(s){if(s.tagName==='stop')s.setAttribute('stop-color',N[i][+s.dataset.i+1])})});
fit();rest();if(document.fonts&&document.fonts.load)document.fonts.load('40px "Pinyon Script"').then(function(){fit();rest();if(!still)setTimeout(write,500)})})();
document.querySelectorAll('[data-re]').forEach(function(r){var W=JSON.parse(r.dataset.w),C={"flat":{"top":"M0 110H700","bot":"V270H0Z","ink":"M222 110V103Q222 101 226 101H474Q478 101 478 103V110Z"},"letterpress":{"top":"M0 110H214Q226 110 230 126L234 152Q236 158 244 158H456Q464 158 466 152L470 126Q474 110 486 110H700","bot":"V270H0Z","ink":"M234 150Q236 158 244 158H456Q464 158 466 150V149H234Z"},"engrave":{"top":"M0 110H196Q222 110 234 84T272 58H428Q454 58 466 84T504 110H700","bot":"V270H512Q488 270 474 246T432 222H268Q240 222 226 246T188 270H0Z","ink":"M228 90Q240 50 272 46H428Q460 50 472 90L466 84Q454 58 428 58H272Q246 58 234 84Z"},"foil":{"top":"M0 110H216Q224 110 227 116L230 122H470L473 116Q476 110 484 110H700","bot":"V270H0Z","ink":"M228 117L230 122H470L472 117V114H228Z"},"thermo":{"top":"M0 110H700","bot":"V270H0Z","ink":"M220 110Q218 74 262 68H438Q482 74 480 110Z"}},B=r.querySelectorAll('[data-i]'),ink=r.querySelector('[data-n]'),c0=ink.getAttribute('fill');B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var w=W[b.dataset.i],c=C[w[0]];r.querySelectorAll('[data-c]').forEach(function(p){p.setAttribute('d',c.top+c.bot)});r.querySelector('[data-e]').setAttribute('d',c.top);ink.setAttribute('d',c.ink);ink.setAttribute('fill',w[0]==='foil'?'url(#nf)':c0);r.querySelector('.re__t').dataset.k=w[0];r.querySelector('[data-d]').textContent=w[1]})})});