/* Before-and-after page: pick a business, switch computer/phone, drag to compare, load the new site on demand. */
(function () {
  'use strict';
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var tabs = $$('.ba-pick [role="tab"]');
  var sites = $$('.ba-site');

  function show(slug, push) {
    var found = sites.some(function (s) { return s.id === slug; });
    if (!found && sites[0]) slug = sites[0].id;
    sites.forEach(function (s) { s.hidden = s.id !== slug; });
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t.getAttribute('aria-controls') === slug ? 'true' : 'false'); t.tabIndex = t.getAttribute('aria-controls') === slug ? 0 : -1; });
    if (push && history.replaceState) history.replaceState(null, '', '#' + slug);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(t.getAttribute('aria-controls'), true); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); n.click();
    });
  });
  show((location.hash || '').slice(1), false);

  $$('.ba-slider').forEach(function (box) {
    var input = box.querySelector('input');
    var set = function (v) { box.style.setProperty('--pos', v + '%'); };
    input.addEventListener('input', function () { box.classList.remove('is-hint'); set(input.value); });
    set(input.value);
    // a short nudge so people see the picture can be dragged
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        box.classList.add('is-hint');
        setTimeout(function () { set(70); }, 300);
        setTimeout(function () { set(input.value); }, 1100);
        setTimeout(function () { box.classList.remove('is-hint'); }, 1800);
      }, { threshold: .6 });
      io.observe(box);
    }
  });

  $$('.ba-views').forEach(function (group) {
    var site = group.closest('.ba-site');
    var box = site.querySelector('.ba-slider');
    var cap = site.querySelector('.ba-cap');
    $$('button', group).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-view');
        $$('button', group).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        box.setAttribute('data-view', v);
        box.querySelector('.ba-before').src = box.getAttribute('data-before-' + v);
        box.querySelector('.ba-after').src = box.getAttribute('data-after-' + v);
        if (cap) cap.textContent = cap.getAttribute('data-' + v);
      });
    });
  });

  $$('[data-load-site]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = b.getAttribute('data-load-site');
      f.title = b.getAttribute('data-title') || 'New website';
      f.loading = 'lazy';
      b.parentNode.replaceChild(f, b);
    });
  });
})();
