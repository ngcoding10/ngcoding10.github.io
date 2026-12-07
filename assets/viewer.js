/* Project viewer: switch the framed site between computer and phone size. */
(function () {
  'use strict';
  var stage = document.querySelector('.stage');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-view]'));
  if (!stage || !buttons.length) return;

  function set(mode, push) {
    stage.setAttribute('data-mode', mode);
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === mode ? 'true' : 'false'); });
    if (push && window.history && history.replaceState) {
      history.replaceState(null, '', mode === 'phone' ? '?view=phone' : location.pathname);
    }
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-view'), true); }); });
  set(/[?&]view=phone\b/.test(location.search) ? 'phone' : 'desktop', false);
})();
