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

(function(){var W=[{"d":12,"name":"Barely there","say":"The lightest weight in the shop. Skin shows straight through.","items":[["MeMoi Crystal Sheer knee high","MS-709","$3.99"]],"a":"0.407"},{"d":20,"name":"Classic sheer","say":"Everyday sheer, with a little color.","items":[["Levante Silk Caresse 20","SLK20","$9.99"]],"a":"0.484"},{"d":25,"name":"Silky sheer","say":"Still sheer, a bit stronger on the leg.","items":[["MeMoi Silky Sheer knee high","MS-713","$3.80"]],"a":"0.526"},{"d":30,"name":"Soft sheer","say":"The tint is clear now, and the skin still shows.","items":[["MeMoi Basic Sheer tights","MK-303","$5.50"],["MeMoi Light Support knee high","MS-715","$3.99"]],"a":"0.565"},{"d":40,"name":"Semi-opaque","say":"Between sheer and solid. This pair is for girls, two in a pack.","items":[["MeMoi Children’s Winter Opaque tights","MKB-112, two pairs","$7.49"]],"a":"0.636"},{"d":60,"name":"Opaque","say":"Solid color, with only a hint of skin when it stretches.","items":[["MeMoi Microfiber Opaque tights","MM-2636, control top","$9.50"]],"a":"0.761"},{"d":80,"name":"Very opaque","say":"Solid and warm enough for most of a New York winter.","items":[["MeMoi Super Opaque tights","MO-648, control top, two pairs","$14.00"],["MeMoi Completely Opaque footless","MO-343, control top","$9.99"]],"a":"0.871"},{"d":100,"name":"Completely solid","say":"Nothing shows through. The fleece-lined pair is for the coldest days.","items":[["MeMoi Plush Fleece Lined tights","MO-340","$7.99"],["MeMoi Super Matte Opaque footless","MO-344","$11.99"]],"a":"0.970"}],r=document.getElementById('wt'),h=document.querySelector('.hero');if(!r)return;function go(){var w=W[+r.value];h.style.setProperty('--al',w.a);document.querySelector('[data-wt-n]').textContent=w.d;document.querySelector('[data-wt-name]').textContent=w.name;document.querySelector('[data-wt-say]').textContent=w.say;r.setAttribute('aria-valuetext',w.d+' denier, '+w.name);var u=document.querySelector('[data-wt-i]');u.innerHTML='';w.items.forEach(function(i){var l=document.createElement('li');['b','span','i'].forEach(function(t,k){var e=document.createElement(t);e.textContent=i[k];l.appendChild(e)});u.appendChild(l)})}r.addEventListener('input',go);go()})();