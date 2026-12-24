window.HOURS = [[["10:00","17:30"]],[["12:00","20:00"]],[["12:00","19:30"]],[["12:00","19:30"]],[["12:00","19:30"]],[["12:00","20:00"]],[["10:00","17:30"]]];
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
(function(){document.querySelectorAll('[data-tally]').forEach(function(f){var I=f.querySelectorAll('[data-a]'),n=f.querySelector('[data-tn]'),t=f.querySelector('[data-tt]');function up(){var k=f.querySelector('[name=ty]:checked').value==='1'?'b':'a',s=0,c=0;I.forEach(function(x){var v=+x.dataset[k];x.closest('label').querySelector('b').textContent='$'+v;if(x.checked){s+=v;c++}});t.textContent='$'+s;n.textContent=c?c+(c===1?' thing':' things')+' ticked':'Tick what you’re having'}f.addEventListener('change',up);up()})})();
(function(){var T=[["The Glow Up","35 min","$105",35,"The short one. Cleanse, enzyme exfoliation, face massage, mask and a collagen hand treatment. No extractions.","https://www.vagaro.com/beautytherapysessionllc","A"],["I Woke Up Like This","60 min","$185",60,"The full hour: skin analysis, enzyme exfoliation, massage, extractions, a mask and a collagen hand treatment.","https://www.vagaro.com/beautytherapysessionllc","A"],["Best Face Forward","90 min","$235",90,"The same steps as the hour with thirty more minutes to do them in.","https://www.vagaro.com/beautytherapysessionllc","A"],["New Face, Who This?","60 min","$285",60,"An hour with one to three extras already in the price, picked for your skin on the day.","https://www.vagaro.com/beautytherapysessionllc","A"],["Filter Free Forever","90 min","$335",90,"Ninety minutes, one to three extras in the price, and a neck and shoulder massage.","https://www.vagaro.com/beautytherapysessionllc","A"],["Sculpt and Release","90 min","$275",90,"Ninety minutes of face massage, including buccal technique, which works from inside the cheek too.","https://www.vagaro.com/beautytherapysessionllc","B"],["Baby’s Got Back","35 min","$115",35,"A facial for your back: cleanse, scrub or enzyme, a light massage, extractions if they’re needed, and a mask.","https://www.vagaro.com/beautytherapysessionllc","B"],["Wedding Facial Bliss","90 min","$350",90,"For brides and big days. Dermaplaning, a hydrodermabrasion cleanse and microcurrent in one visit.","https://www.vagaro.com/beautytherapysessionllc","B"],["Sandbox Shorty","35 min","$80",35,"For preteens and anyone under 16. Gentle exfoliation, extractions and a calming mask, with natural products.","https://www.vagaro.com/beautytherapysessionllc","B"],["Virtual Consultation","20 min","$75",20,"Send photos and a short form first. Then a 15 to 20 minute video call about what you use now and a routine for home.","https://www.vagaro.com/beautytherapysessionllc","B"]],B=document.querySelectorAll('[data-tk]'),q=function(s){return document.querySelector(s)},c=q('.cas'),z;
function go(i,run){var t=T[i],n=q('[data-ct]'),m=Math.min(t[3],90)/90;B.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.tk===i)});n.textContent=t[0];n.setAttribute('font-size',66);var w=n.getComputedTextLength?n.getComputedTextLength():0;if(w>740)n.setAttribute('font-size',Math.floor(66*740/w));q('[data-cm]').textContent=t[1]+', '+t[2];q('[data-cs]').textContent=t[6];q('[data-pa]').setAttribute('r',70+m*110);q('[data-pb]').setAttribute('r',176-m*100);q('[data-nd]').textContent=t[4];q('[data-nn]').textContent=t[0];q('[data-nh]').href=t[5];if(run){c.classList.add('play');clearTimeout(z);z=setTimeout(function(){c.classList.remove('play')},4200)}}
B.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.tk,1)})});document.fonts.ready.then(function(){go(1)});go(1,1)})();