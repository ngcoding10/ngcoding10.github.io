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

(function(){var H=["https://www.flowersbyspecialarrangement.com/products/purple-vanda-orchids-and-calla-lilies","https://www.flowersbyspecialarrangement.com/products/red-orchids-and-roses","https://www.flowersbyspecialarrangement.com/products/blue-delphinium-and-tweedia","https://www.flowersbyspecialarrangement.com/products/hot-pink-roses-and-calla-lilies","https://www.flowersbyspecialarrangement.com/products/white-roses-freesia-and-tweedia","https://www.flowersbyspecialarrangement.com/products/magnolia-stars-of-bethlehem-and-thistle"],b=document.querySelectorAll('[data-rec]'),p=document.querySelectorAll('[data-rec-pic]'),g=document.querySelector('[data-rec-go]');b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i);p[k].toggleAttribute('hidden',k!==i)});if(g&&H[i])g.href=H[i];if(innerWidth<960){var r=p[i].getBoundingClientRect();if(r.bottom<120||r.top<0)p[i].scrollIntoView({block:'start'})}})})})();
(function(){var box=document.querySelector('[data-bq]');if(!box)return;var C={"red":{"a":"#c51a2b","b":"#f0626a","d":"#5f0614"},"hot":{"a":"#dd2476","b":"#ff83b5","d":"#7d0a45"},"white":{"a":"#fbf7ee","b":"#ffffff","d":"#b9b48e"},"peach":{"a":"#f9b98c","b":"#ffe0c6","d":"#cd6f45"},"orange":{"a":"#f08a24","b":"#ffc377","d":"#a8420b"},"pink":{"a":"#ee8fb0","b":"#ffc9dc","d":"#b02d68"},"coral":{"a":"#f2745c","b":"#ffb7a0","d":"#a62b26"},"blush":{"a":"#f6cfc9","b":"#ffeceb","d":"#c4707a"},"yellow":{"a":"#f7cb35","b":"#fff0a1","d":"#bd7c0c"},"blue":{"a":"#4f72cf","b":"#a4bcf5","d":"#1f2f7c"},"green":{"a":"#a9c45b","b":"#e0edaf","d":"#557029"},"purple":{"a":"#6f35a5","b":"#ab7fd6","d":"#31104f"},"sky":{"a":"#9cc3ea","b":"#dcedfc","d":"#4a78ae"}},M={"rose":{"t":"Roses","one":"Rose","c":[["Red","red"],["Hot pink","hot"],["White","white"],["Peach","peach"],["Orange","orange"]],"k":"h"},"calla":{"t":"Calla lilies","one":"Calla lily","c":[["White","white"],["Pink","pink"],["Orange","orange"]],"k":"h"},"tulip":{"t":"Tulips","one":"Tulip","c":[["Pink","pink"],["Orange","orange"],["White","white"]],"k":"h"},"ranunculus":{"t":"Ranunculus","one":"Ranunculus","c":[["Coral","coral"],["Pink","blush"],["Yellow","yellow"]],"k":"h"},"hydrangea":{"t":"Hydrangea","one":"Hydrangea","c":[["Blue","blue"],["White","white"],["Green","green"]],"k":"h"},"anemone":{"t":"Anemones","one":"Anemone","c":[["Purple","purple"],["White","white"]],"k":"h"},"delphinium":{"t":"Delphinium","one":"Delphinium","c":[["Blue","blue"],["Pale blue","sky"]],"k":"s"},"freesia":{"t":"Freesia","one":"Freesia","c":[["Orange","orange"],["Yellow","yellow"],["White","white"]],"k":"s"},"astilbe":{"t":"Astilbe","one":"Astilbe","c":[["Pink","pink"],["White","white"]],"k":"s"},"tweedia":{"t":"Tweedia","one":"Tweedia","c":[["Blue","sky"]],"k":"h"}},L=JSON.parse(box.dataset.bq),pick=null,MAX=30;
var q=function(s){return box.querySelector(s)},sty=function(c){var k=C[c],o='';for(var i in k)o+='--'+i+':'+k[i]+';';return o};
function u(n,x,y,a,s,c){return '<use href="#f-'+n+'" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')rotate('+a.toFixed(1)+')scale('+s+')" style="'+sty(c)+'"/>'}
function draw(){var h=L.filter(function(x){return M[x[0]].k==='h'}),t=L.filter(function(x){return M[x[0]].k!=='h'}),N=h.length,p=[],st='',o='';
 var sc=N<4?1.02:N<9?.92:N<16?.8:.7,R=N<4?.42:N<9?.68:N<16?.86:1;
 for(var i=0;i<N;i++){var r=Math.sqrt((i+.35)/N),a=i*2.39996+.6;p.push([300+Math.cos(a)*r*200*R,268+Math.sin(a)*r*150*R*(Math.sin(a)>0?.6:1),r,h[i]])}
 if(N===1)p[0][0]=300;
 p.sort(function(A,B){return B[2]-A[2]});p.forEach(function(k){st+='<path d="M'+k[0].toFixed(0)+' '+k[1].toFixed(0)+'Q300 420 300 560" stroke="#5b7f3e" stroke-width="5" fill="none"/>';var side=k[3][0]==='tulip'||k[3][0]==='calla';o+=u(k[3][0],k[0],k[1],(k[0]-300)*(side?.2:.12),sc,k[3][1])});
 var g='';[-46,-28,28,46].forEach(function(a,i){g+='<use href="#p-leaf" transform="translate('+(300+a*2.3)+' 392)rotate('+a*1.2+')scale(2.6)" style="--g:'+(i%2?'#3d6b34':'#2f5a2c')+'"/>'});
 t.forEach(function(x,i){var n=t.length,a=n===1?-8:-44+88*i/(n-1);g+=u(x[0],300+a*.5,440,a,1.62-Math.abs(a)*.006,x[1])});
 q('[data-bq-stems]').innerHTML=st;q('[data-bq-green]').innerHTML=g;q('[data-bq-heads]').innerHTML=o;
 var cnt={},ord=[];L.forEach(function(x){var m=M[x[0]],cn='';m.c.forEach(function(c){if(c[1]===x[1])cn=c[0]});var k=m.t+'|'+m.one+(cn&&m.c.length>1?' ('+cn.toLowerCase()+')':'');if(!cnt[k]){cnt[k]=0;ord.push(k)}cnt[k]++});
 var words=ord.map(function(k){var a=k.split('|'),b=a[1].split(' (');return cnt[k]+' '+(cnt[k]===1?a[1]:a[0]+(b[1]?' ('+b[1]:'')).toLowerCase()}).join(', ');q('[data-bq-say]').textContent=L.length?L.length+(L.length===1?' stem: ':' stems: ')+words:'Tap a flower to add one.';q('[data-bq-field]').value=words}
function colors(n){var m=M[n],w=q('[data-bq-cols]');w.innerHTML='';if(m.c.length<2)return;m.c.forEach(function(c){var b=document.createElement('button');b.type='button';b.innerHTML='<i style="--c:'+(C[c[1]].a||C[c[1]].g)+'"></i>'+c[0];b.setAttribute('aria-pressed',c[1]===pick[1]);b.onclick=function(){pick[1]=c[1];var s=q('[data-bq-add="'+n+'"]');s.dataset.c=c[1];s.querySelector('use').setAttribute('style',sty(c[1]));add();colors(n)};w.appendChild(b)})}
function add(){if(L.length>=MAX){q('[data-bq-say]').textContent='That is a full bouquet: '+MAX+' stems. Write the rest in the note.';return}L.push([pick[0],pick[1]]);draw()}
box.querySelectorAll('[data-bq-add]').forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){pick=[b.dataset.bqAdd,b.dataset.c];box.querySelectorAll('[data-bq-add]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});add();colors(pick[0])})});
q('[data-bq-undo]').onclick=function(){L.pop();draw()};q('[data-bq-clear]').onclick=function(){L=[];draw()};
var f=q('[data-bq-add]');pick=[f.dataset.bqAdd,f.dataset.c];colors(pick[0]);draw()})();