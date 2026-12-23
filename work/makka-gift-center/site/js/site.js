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

(function(){var h=document.querySelector('.hero--gb');if(!h)return;var B=[["Crimp hijab box","$28","https://makkagift.com/product/crimp-hijab-gift-box","crimp"],["Plumetis chiffon box","$28","https://makkagift.com/product/crimp-hijab-gift-box-yztj7","dots"],["Jersey hijab box","$35","https://makkagift.com/product/crimp-hijab-gift-box-yztj7-3zngg-z9dmh","plain"],["Gift of Ramadan box","$55","https://makkagift.com/product/crimp-hijab-gift-box-yztj7-3zngg-z9dmh-xqzkw","crimp"]],T=[["Rust","--ha:#a9512c;--hal:#c68c74;--had:#6d341d","--hb:#a9512c;--hbl:#c68c74;--hbd:#6d341d"],["Nude","--ha:#dcb9a0;--hal:#e8d1c0;--had:#8b7160","--hb:#dcb9a0;--hbl:#e8d1c0;--hbd:#8b7160"],["Tan","--ha:#b98d63;--hal:#d1b498;--had:#76573d","--hb:#b98d63;--hbl:#d1b498;--hbd:#76573d"],["Camel","--ha:#c9995a;--hal:#dbbc92;--had:#805e38","--hb:#c9995a;--hbl:#dbbc92;--hbd:#805e38"],["Rose","--ha:#c77f86;--hal:#daabaf;--had:#7e4f51","--hb:#c77f86;--hbl:#daabaf;--hbd:#7e4f51"],["Beige","--ha:#e6d6bd;--hal:#efe4d3;--had:#908271","--hb:#e6d6bd;--hbl:#efe4d3;--hbd:#908271"]],H={"hijabs":["Two hijabs.","You can ask for your colors. Tap any other thing in the box to see what it is."],"scrunchie":["A volumizer scrunchie.","It goes under the hijab. Colors may vary."],"magnets":["A pair of hijab magnets.","They hold the fabric with no pins and no snags. Colors may vary."],"book":["Fortress of the Muslim.","A small book of duas from the Quran and Sunnah."],"beads":["A tasbeeh.","Prayer beads."],"card":["A dua card.","It comes in the box with the rest."]},b=0,x=0,y=1,q=function(s){return h.querySelector(s)};
function on(a,i){h.querySelectorAll('['+a+']').forEach(function(e){e.setAttribute('aria-pressed',+e.getAttribute(a)===i)})}
function put(){h.setAttribute('style',T[x][1]+';'+T[y][2]);h.querySelectorAll('[data-tex]').forEach(function(g){g.style.display=g.getAttribute('data-tex')===B[b][3]?'inline':'none'});on('data-gb-b',b);on('data-gb-1',x);on('data-gb-2',y);q('[data-gb-n1]').textContent=T[x][0];q('[data-gb-n2]').textContent=T[y][0];q('[data-gb-go]').href=B[b][2];q('[data-gb-mail]').href='mailto:makkatravelbest@gmail.com?subject='+encodeURIComponent(B[b][0])+'&body='+encodeURIComponent('Hello, is this box in the shop?\n\n'+B[b][0]+', '+B[b][1]+'\nScarf colors: '+T[x][0]+' and '+T[y][0]+'\nPickup day: \nMy name and phone: ')}
h.querySelectorAll('[data-gb-b]').forEach(function(e){e.onclick=function(){b=+e.getAttribute('data-gb-b');put()}});h.querySelectorAll('[data-gb-1]').forEach(function(e){e.onclick=function(){x=+e.getAttribute('data-gb-1');put()}});h.querySelectorAll('[data-gb-2]').forEach(function(e){e.onclick=function(){y=+e.getAttribute('data-gb-2');put()}});
var g=h.querySelectorAll('[data-gb]');g.forEach(function(e){var k=e.getAttribute('data-gb');e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',H[k][0]);function go(){g.forEach(function(z){z.classList.toggle('on',z===e)});q('[data-gb-t]').textContent=H[k][0];q('[data-gb-l]').textContent=H[k][1]}e.addEventListener('click',go);e.addEventListener('keydown',function(v){if(v.key==='Enter'||v.key===' '){v.preventDefault();go()}})});put()})();