window.HOURS = [[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]]];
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

(function(){var box=document.querySelector('.deckbox'),S=box&&box.querySelector('.deck');if(!S)return;var arm=S.querySelector('.arm'),R=S.dataset.r.split(',').map(Number),B=window.BANDS,say=document.querySelector('.tl__say'),btns=[].slice.call(document.querySelectorAll('.tl button')),cur=-1,home=say.innerHTML;
var P=[690,120],C=[330,320],L=425,D=Math.hypot(360,200),base=Math.atan2(200,-360);function ang(r){return (base-Math.acos((D*D+L*L-r*r)/(2*D*L)))*180/Math.PI;}
function set(i,quiet){cur=i;S.querySelectorAll('.bd').forEach(function(b){b.classList.toggle('on',+b.dataset.i===i);});btns.forEach(function(b,k){b.setAttribute('aria-pressed',k===i);});box.classList.toggle('is-on',i>-1);arm.style.transform='rotate('+(i<0?95:ang(R[i]))+'deg)';if(i<0){say.innerHTML=home;stop();return;}say.innerHTML='';var t=document.createElement('b');t.textContent=B[i].t+'. ';say.appendChild(t);say.appendChild(document.createTextNode(B[i].d));if(!quiet)play(B[i].k);}
btns.forEach(function(b,i){b.addEventListener('click',function(){set(cur===i?-1:i);});});
S.querySelectorAll('.bd').forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;set(cur===i?-1:i);});});
var h=S.querySelector('.arm__hit'),dg=false;function pt(e){var m=S.getScreenCTM().inverse(),p=S.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m);}
h.addEventListener('pointerdown',function(e){dg=true;h.setPointerCapture(e.pointerId);arm.classList.add('drag');stop();e.preventDefault();});
function near(e){var p=pt(e),a=Math.atan2(p.y-P[1],p.x-P[0])*180/Math.PI;a=Math.max(94,Math.min(ang(R[R.length-1])+1,a));return a;}
h.addEventListener('pointermove',function(e){if(dg)arm.style.transform='rotate('+near(e)+'deg)';});
function drop(e){if(!dg)return;dg=false;arm.classList.remove('drag');var a=near(e),best=-1,d=9;R.forEach(function(r,i){var q=Math.abs(ang(r)-a);if(q<d){d=q;best=i;}});set(a<ang(252)-1?-1:best);}h.addEventListener('pointerup',drop);h.addEventListener('pointercancel',drop);
/* small made-up grooves: 16 steps, k kick, s snare, h hat, b bass (midi, 0 rest), c chords [step, notes, length] */
var G={rock:{t:122,w:'sawtooth',k:'x.....x.x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:[40,0,40,0,40,0,40,0,43,0,43,0,45,0,45,0],c:[[0,[52,59,64],6],[8,[55,62,67],3],[12,[57,64,69],3]]},pop:{t:112,w:'triangle',k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:[41,0,0,41,0,0,41,0,48,0,0,48,0,0,48,0],c:[[0,[65,69,72],3],[6,[65,69,72],2],[8,[64,67,72],3],[14,[67,72,76],2]]},cont:{t:92,w:'sine',k:'x......x..x.....',s:'....x.......x..x',h:'xxx.xxx.xxx.xx.x',b:[38,0,0,0,0,0,0,38,0,0,41,0,0,0,0,0],c:[[0,[62,65,69,72],8],[8,[60,64,67,71],8]]},jazz:{t:148,w:'sine',sw:.33,k:'x.......x.......',s:'......x........x',h:'x...x.x.x...x.x.',b:[43,0,0,0,46,0,0,0,50,0,0,0,49,0,0,0],c:[[2,[65,69,72,76],2],[10,[64,68,71,74],2]]},class:{t:96,w:'triangle',k:'................',s:'................',h:'................',b:[48,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0],c:[[0,[64],2],[2,[67],2],[4,[72],2],[6,[71],1],[7,[72],1],[8,[74],2],[10,[71],2],[12,[67],2],[14,[65],2]]},funk:{t:104,w:'square',k:'x..x......x..x..',s:'....x..x.x..x...',h:'xxxxxxxxxxxxxxxx',b:[40,0,0,52,0,0,50,0,0,40,0,43,0,45,46,47],c:[[2,[68,71,74],1],[6,[68,71,74],1],[11,[68,71,74],1]]},wave:{t:138,w:'square',k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:[45,45,57,45,45,57,45,45,41,41,53,41,43,43,55,43],c:[[0,[69,76],7],[8,[65,72],4],[12,[67,74],4]]},metal:{t:160,w:'sawtooth',k:'xx.xx.xxxx.xx.xx',s:'....x.......x...',h:'x...x...x...x...',b:[28,28,0,28,28,0,28,28,29,29,0,29,31,0,31,0],c:[[0,[40,47],1],[1,[40,47],1],[3,[40,47],1],[4,[40,47],1],[6,[40,47],2],[8,[41,48],2],[12,[43,50],4]]},folk:{t:108,w:'triangle',k:'................',s:'................',h:'................',b:[48,0,0,0,43,0,0,0,48,0,0,0,43,0,0,0],c:[[2,[64],2],[3,[67],2],[5,[72],2],[6,[67],2],[7,[64],2],[10,[65],2],[11,[69],2],[13,[72],2],[14,[67],2],[15,[62],2]]},soul:{t:88,w:'sine',k:'x......x.x......',s:'....x.......x...',h:'x.x.x.x.x.x.x.xx',b:[36,0,0,0,0,0,0,40,41,0,0,0,0,43,0,0],c:[[0,[64,67,71],6],[8,[65,69,72],6]]}};
var A,out,noise,tm,step=0,next=0,g;function init(){A=new (window.AudioContext||window.webkitAudioContext)();out=A.createGain();out.gain.value=0;var c=A.createDynamicsCompressor();var lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=7200;out.connect(lp);lp.connect(c);c.connect(A.destination);noise=A.createBuffer(1,A.sampleRate*2,A.sampleRate);var d=noise.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;var cr=A.createBuffer(1,A.sampleRate*3,A.sampleRate),q=cr.getChannelData(0);for(i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*.006+(Math.random()<.00016?(Math.random()*2-1)*.35:0);var s=A.createBufferSource();s.buffer=cr;s.loop=true;s.connect(out);s.start();}
function env(v,t,a,d){var e=A.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+a);e.gain.exponentialRampToValueAtTime(.0008,t+a+d);e.connect(out);return e;}
function nz(t,v,d,fr,ty){var s=A.createBufferSource(),fl=A.createBiquadFilter();s.buffer=noise;fl.type=ty;fl.frequency.value=fr;s.connect(fl);fl.connect(env(v,t,.001,d));s.start(t,Math.random());s.stop(t+d+.05);}
function tone(w,m,t,v,d,cut){var o=A.createOscillator(),fl=A.createBiquadFilter();o.type=w;o.frequency.value=440*Math.pow(2,(m-69)/12);fl.type='lowpass';fl.frequency.value=cut;o.connect(fl);fl.connect(env(v,t,.006,d));o.start(t);o.stop(t+d+.1);}
function tick(){if(!g)return;var st=60/g.t/4;while(next<A.currentTime+.18){var t=next+(step%4===2&&g.sw?st*g.sw*2:0),i=step%16;if(g.k[i]==='x'){var o=A.createOscillator();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(44,t+.11);o.connect(env(.55,t,.002,.2));o.start(t);o.stop(t+.3);}if(g.s[i]==='x')nz(t,.2,.13,1700,'bandpass');if(g.h[i]==='x')nz(t,.07,g.sw?.12:.04,7000,'highpass');if(g.b[i])tone('triangle',g.b[i],t,.34,st*2.4,700);g.c.forEach(function(c){if(c[0]===i)c[1].forEach(function(m){tone(g.w,m,t,(g.w==='sawtooth'||g.w==='square'?.05:.11),st*c[2]+.12,g.w==='sawtooth'?1500:2300);});});next+=st;step++;}}
function play(k){try{if(!A)init();if(A.state==='suspended')A.resume();g=G[k];step=0;next=A.currentTime+.65;out.gain.cancelScheduledValues(A.currentTime);out.gain.setTargetAtTime(.7,A.currentTime+.4,.08);clearInterval(tm);tm=setInterval(tick,45);}catch(x){}}
function stop(){g=null;clearInterval(tm);if(out)out.gain.setTargetAtTime(0,A.currentTime,.05);}document.addEventListener('visibilitychange',function(){if(document.hidden&&cur>-1)set(-1);});})();
(function(){var s=document.querySelector('.sell');if(!s)return;var a=s.querySelector('.sl input'),n=s.querySelector('[data-n]'),y=s.querySelector('.sl__say'),sp=[].slice.call(s.querySelectorAll('.sp'));function go(){var v=+a.value;n.textContent=v>60?'A wall':v;sp.forEach(function(q,i){q.classList.toggle('out',i>=v);});var t=v<20?['Walk right in.','Fewer than twenty needs no call.']:v<=60?['Call first.','Twenty or more, so make sure a buyer is in: (212) 874-1588.']:['Ask about a house call.','With five feet of records or more, the shop can come to you.'];y.innerHTML='';var b=document.createElement('b');b.textContent=t[0];y.appendChild(b);y.appendChild(document.createTextNode(t[1]));}a.addEventListener('input',go);go();var c=s.querySelector('.off input');c.addEventListener('input',function(){s.querySelector('[data-cash]').textContent='$'+c.value;s.querySelector('[data-cred]').textContent='$'+c.value*2;});})();