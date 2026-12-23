window.HOURS = [[["10:00","19:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","19:00"]]];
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

;(function(){document.querySelectorAll('[data-menu]').forEach(function(m){
  var gs=[].slice.call(m.querySelectorAll('details')),wide=matchMedia('(min-width:860px)'),sec=m.closest('section');
  function open(){if(wide.matches)gs.forEach(function(g){g.open=true;});}open();wide.addEventListener('change',open);
  var tabs=sec.querySelectorAll('.mn-tabs button');tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});m.classList.toggle('one',!!b.dataset.g);gs.forEach(function(g){var on=!b.dataset.g||g.dataset.k===b.dataset.g;g.hidden=!on;if(on&&b.dataset.g)g.open=true;});});});
  var q=sec.querySelector('.mn-find input'),none=sec.querySelector('.mn-none');if(q)q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),any=false;gs.forEach(function(g,i){var hit=0,t=g.querySelector('h3').textContent.toLowerCase().indexOf(v)>-1;g.querySelectorAll('li').forEach(function(l){var on=!v||t||l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!on;if(on)hit++;});g.hidden=!hit;if(hit)any=true;g.open=wide.matches||(v?hit>0:i===0);});none.hidden=any;});
});})();
(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
;(function(){var F=[{"k":"Hands","items":[["One nail fix",10,"$10"],["Polish change",20,"$15"],["Manicure",30,"$22"],["Dazzle Dry manicure",35,"$30"],["Buff manicure",40,"$25"],["Gel manicure",45,"$45"],["Powder gel",60,"$58"],["Russian manicure",75,"$95"]]},{"k":"Feet","items":[["Callus removal",15,"$15"],["Polish change",30,"$23"],["Pedicure",45,"$35"],["Gel pedicure",50,"$55"],["Orange spa pedicure",60,"$60"],["Honey milk spa pedicure",75,"$88"]]},{"k":"Massage","items":[["Massage",5,"$8"],["Massage",10,"$15"],["Massage",15,"$23"],["Table massage",30,"$50"]]},{"k":"Scalp","items":[["Mora signature scalp treatment",60,"$98"],["Advanced scalp treatment",75,"$128"],["Scalp treatment and mini facial",80,"$148"],["Scalp and back massage",90,"$138"],["Ultimate scalp treatment",100,"$188"]]}],R=document.querySelector('[data-fr]'),O=document.querySelector('[data-fo]'),L=document.querySelector('[data-fl]'),S=document.querySelectorAll('[data-st]');if(!R)return;
function dur(m){return m<60?m+' minutes':m===60?'1 hour':'1 hour '+(m-60)}
function up(){var t=+R.value;O.textContent=dur(t);R.setAttribute('aria-valuetext',dur(t));S.forEach(function(s){s.classList.toggle('up',+s.dataset.st<=t)});L.textContent='';F.forEach(function(g){var b=null;g.items.forEach(function(i){if(i[1]<=t&&(!b||i[1]>b[1]))b=i});if(!b)return;var l=document.createElement('li'),a=document.createElement('span'),m=document.createElement('small'),p=document.createElement('b');a.textContent=b[0];m.textContent=g.k+', '+b[1]+' min';a.appendChild(m);p.textContent=b[2];l.appendChild(a);l.appendChild(p);L.appendChild(l)})}
R.addEventListener('input',up);S.forEach(function(s){s.addEventListener('click',function(){R.value=s.dataset.st;up()})});
var c=document.querySelector('.pool');var g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!g)return;
var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',fs='precision highp float;uniform vec2 r;uniform float t,k;void main(){vec2 u=gl_FragCoord.xy/k;vec2 p=mod(u*6.2831,6.2831)-250.;vec2 i=p;float c=1.;for(int n=0;n<5;n++){float q=t*(1.-(3.5/float(n+1)));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}c/=5.;c=1.17-pow(c,1.4);float a=clamp(pow(abs(c),8.),0.,1.)*.62;gl_FragColor=vec4(vec3(1.)*a,a);}';
function sh(y,s){var o=g.createShader(y);g.shaderSource(o,s);g.compileShader(o);return o}var P=g.createProgram();g.attachShader(P,sh(35633,vs));g.attachShader(P,sh(35632,fs));g.linkProgram(P);if(!g.getProgramParameter(P,35714))return;g.useProgram(P);g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,5126,false,0,0);
var uk=g.getUniformLocation(P,'k'),ut=g.getUniformLocation(P,'t'),D=1,seen=true;function size(){D=Math.min(1.25,window.devicePixelRatio||1);c.width=c.clientWidth*D;c.height=c.clientHeight*D;g.viewport(0,0,c.width,c.height)}size();window.addEventListener('resize',function(){size();paint(last)});var last=9000;
function paint(ms){last=ms;g.uniform1f(uk,(c.clientWidth<900?330:560)*D);g.uniform1f(ut,ms*.00022+23.);g.drawArrays(4,0,3)}paint(9000);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(c);var q=0;(function loop(ms){if(seen&&ms-q>32){q=ms;paint(ms+9000)}requestAnimationFrame(loop)})(0);})();