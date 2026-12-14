/*!
 * Storefront walkthrough — a small wrapper around Pannellum (MIT) that turns a
 * handful of photos into a click-through tour of a shop.
 *
 * Usage:
 *   <link rel="stylesheet" href="tour/tour.css">
 *   <div class="sf-tour" data-tour>
 *     <script type="application/json">{ ...config... }</script>
 *   </div>
 *   <script src="tour/tour.js" defer></script>
 *
 * (or <div class="sf-tour" data-tour-src="tour.json"></div> when served over http)
 *
 * Config:
 *   {
 *     "poster": "img/hero.jpg",            // still shown before the visitor clicks
 *     "cta": "Step inside",
 *     "sub": "5 photos · drag to look around",   // optional line under the button (default: "N rooms · drag…")
 *     "start": "dining",
 *     "scenes": [
 *       { "id": "dining", "title": "Dining room",
 *         "type": "360",                    // full 360 photo (2:1 equirectangular)
 *         "image": "tour/dining.jpg",
 *         "yaw": 0, "pitch": 0, "hfov": 100,
 *         "hotspots": [
 *           { "yaw": -110, "pitch": -2, "to": "bar", "label": "To the bar" },
 *           { "yaw": 40, "pitch": 5, "label": "Wood-fired hearth", "text": "Lit every evening." }
 *         ] },
 *       { "id": "patio", "title": "Patio",
 *         "type": "pano", "haov": 180,      // phone panorama: how many degrees it sweeps
 *         "image": "tour/patio.jpg" },
 *       { "id": "counter", "title": "Counter",
 *         "type": "photo",                  // ordinary photo, gently pannable
 *         "image": "tour/counter.jpg" }
 *     ]
 *   }
 *
 * Add ?tour-edit to the page URL to get a crosshair that prints yaw/pitch for
 * placing hotspots.
 */
(function () {
  'use strict';

  var SCRIPT_BASE = (function () {
    var s = document.currentScript;
    return s && s.src ? s.src.replace(/[^/]*$/, '') : 'tour/';
  })();
  var EDIT = /[?&]tour-edit\b/.test(location.search);
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vendorPromise = null;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function loadVendor() {
    if (window.pannellum) return Promise.resolve();
    if (vendorPromise) return vendorPromise;
    vendorPromise = new Promise(function (resolve, reject) {
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = SCRIPT_BASE + 'vendor/pannellum.css';
      document.head.appendChild(css);
      var js = document.createElement('script');
      js.src = SCRIPT_BASE + 'vendor/pannellum.js';
      js.onload = function () { resolve(); };
      js.onerror = function () { reject(new Error('Could not load the tour viewer')); };
      document.head.appendChild(js);
    });
    return vendorPromise;
  }

  function imageSize(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve({ w: img.naturalWidth, h: img.naturalHeight }); };
      img.onerror = function () { reject(new Error('Missing tour image: ' + src)); };
      img.src = src;
    });
  }

  var ICON = {
    go: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m0 0l-6 6m6-6l6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    drag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function mount(root, cfg) {
    if (root.__sfTour) return root.__sfTour;
    var scenes = cfg.scenes || [];
    if (!scenes.length) return null;
    var byId = {};
    scenes.forEach(function (s) { byId[s.id] = s; });
    var startId = cfg.start && byId[cfg.start] ? cfg.start : scenes[0].id;
    var viewer = null;
    var current = startId;

    root.classList.add('sf-tour');
    root.setAttribute('role', 'region');
    root.setAttribute('aria-label', cfg.label || 'Virtual walkthrough');

    // --- chrome -----------------------------------------------------------
    var stage = el('div', 'sf-tour__stage');
    var poster = el('button', 'sf-tour__poster');
    poster.type = 'button';
    if (cfg.poster) poster.style.backgroundImage = 'url("' + cfg.poster + '")';
    poster.appendChild(el('span', 'sf-tour__cta',
      '<span class="sf-tour__cta-ring">' + ICON.drag + '</span>' +
      '<span class="sf-tour__cta-text">' + (cfg.cta || 'Step inside') + '</span>' +
      '<span class="sf-tour__cta-sub">' + (cfg.sub || (scenes.length + (scenes.length === 1 ? ' view' : ' rooms') + ' · drag to look around')) + '</span>'));

    var bar = el('div', 'sf-tour__bar');
    var title = el('div', 'sf-tour__title');
    var fullBtn = el('button', 'sf-tour__icon', ICON.full);
    fullBtn.type = 'button';
    fullBtn.setAttribute('aria-label', 'Full screen');
    bar.appendChild(title);
    bar.appendChild(fullBtn);

    var hint = el('div', 'sf-tour__hint', ICON.drag + '<span>Drag to look around</span>');
    var chips = el('div', 'sf-tour__chips');
    chips.setAttribute('role', 'tablist');
    chips.setAttribute('aria-label', 'Rooms');
    var chipEls = {};
    scenes.forEach(function (s) {
      var b = el('button', 'sf-tour__chip');
      b.type = 'button';
      b.textContent = s.title || s.id;
      b.setAttribute('role', 'tab');
      b.addEventListener('click', function () { go(s.id); });
      chipEls[s.id] = b;
      chips.appendChild(b);
    });
    var status = el('div', 'sf-tour__status');
    status.setAttribute('aria-live', 'polite');

    root.appendChild(stage);
    root.appendChild(poster);
    root.appendChild(bar);
    root.appendChild(hint);
    if (scenes.length > 1) root.appendChild(chips);
    root.appendChild(status);

    function setCurrent(id) {
      current = id;
      var s = byId[id];
      title.textContent = s.title || '';
      Object.keys(chipEls).forEach(function (k) {
        var on = k === id;
        chipEls[k].classList.toggle('is-on', on);
        chipEls[k].setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    setCurrent(startId);

    // --- hotspots ---------------------------------------------------------
    function hotspotTooltip(div, hs) {
      div.classList.add('sf-hs', hs.to ? 'sf-hs--go' : 'sf-hs--info');
      div.setAttribute('role', 'button');
      div.setAttribute('tabindex', '0');
      div.setAttribute('aria-label', hs.label || (hs.to ? 'Go to ' + (byId[hs.to] ? byId[hs.to].title : hs.to) : 'More'));
      div.innerHTML =
        '<span class="sf-hs__dot">' + (hs.to ? ICON.go : ICON.info) + '</span>' +
        '<span class="sf-hs__label"><b></b><i></i></span>';
      div.querySelector('b').textContent = hs.label || '';
      var i = div.querySelector('i');
      if (hs.text) i.textContent = hs.text; else i.remove();
      div.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); div.click(); }
      });
      if (!hs.to) {
        div.addEventListener('click', function () {
          div.classList.toggle('is-open');
          requestAnimationFrame(function () { placeLabels([div]); });
        });
      }
      // keep the label inside the frame as the view turns (Pannellum moves the hotspot by rewriting its style)
      if (labelWatch) labelWatch.observe(div, { attributes: true, attributeFilter: ['style'] });
      ['mouseenter', 'focus'].forEach(function (ev) {
        div.addEventListener(ev, function () { requestAnimationFrame(function () { placeLabels([div]); }); });
      });
    }

    // labels near the edge of the frame slide sideways (staying attached to their dot), and go above the
    // dot when there is no room below it, so no label is cut off on a narrow phone screen
    var labelWatch = window.MutationObserver ? new MutationObserver(function (list) {
      var divs = [];
      list.forEach(function (m) { if (divs.indexOf(m.target) < 0) divs.push(m.target); });
      placeLabels(divs);
    }) : null;
    function placeLabels(divs) {
      var box = stage.getBoundingClientRect(), pad = 8, gap = 8, jobs = [];
      // read everything first, then write, so the browser lays out once
      divs.forEach(function (div) {
        var label = div.querySelector('.sf-hs__label'), dot = div.querySelector('.sf-hs__dot');
        if (!label || !dot || !label.textContent) return;
        jobs.push({ label: label, d: dot.getBoundingClientRect(), w: label.offsetWidth, h: label.offsetHeight });
      });
      jobs.forEach(function (j) {
        var half = j.w / 2, cx = j.d.left + j.d.width / 2, cy = j.d.top + j.d.height / 2, shift = 0;
        // a dot whose middle has left the frame hides its label (it could only show cut off)
        var off = cx < box.left || cx > box.right || cy < box.top || cy > box.bottom;
        if (j.label._sfOff !== off) {
          j.label._sfOff = off;
          j.label.classList.toggle('is-off', off);
        }
        if (cx - half < box.left + pad) shift = box.left + pad - (cx - half);
        else if (cx + half > box.right - pad) shift = box.right - pad - (cx + half);
        var most = half;  // at most until the label's edge reaches the middle of its dot
        shift = Math.round(Math.max(-most, Math.min(most, shift)));
        var above = j.d.bottom + gap + j.h > box.bottom - pad && j.d.top - gap - j.h >= box.top + pad;
        if (j.label._sfShift !== shift) {
          j.label._sfShift = shift;
          j.label.style.transform = shift ? 'translateX(calc(-50% + ' + shift + 'px))' : '';
        }
        if (j.label._sfAbove !== above) {
          j.label._sfAbove = above;
          j.label.classList.toggle('is-above', above);
        }
      });
    }

    // widest view (degrees across) whose height still fits inside a photo that is vaov degrees tall
    function fitHfov(vaov) {
      var w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return 180;
      return 2 * Math.atan(Math.tan(vaov / 360 * Math.PI) * w / h) * 180 / Math.PI;
    }

    function toPannellumScene(s, size) {
      var out = {
        type: 'equirectangular',
        panorama: s.image,
        yaw: s.yaw || 0,
        pitch: s.pitch || 0,
        hfov: s.hfov || 100
      };
      if (s.type === 'pano' || s.type === 'photo') {
        var haov = s.haov || (s.type === 'photo' ? 70 : 180);
        var vaov = Math.min(180, haov * size.h / size.w);
        out.haov = haov;
        out.vaov = vaov;
        out.vOffset = s.vOffset || 0;
        // start zoomed in enough that the photo fills the frame top to bottom (tall phone frames need this)
        out.hfov = Math.min(s.hfov || Math.min(haov * 0.8, 90), fitHfov(vaov));
        out.minHfov = Math.min(50, out.hfov);
        out.maxHfov = Math.min(haov, 100);
        out.minPitch = -vaov / 2 + (s.vOffset || 0);
        out.maxPitch = vaov / 2 + (s.vOffset || 0);
        // keep the view inside the photo: no turning past its left/right edge, and (with fit() below)
        // no dark bands above and below it on tall phone screens
        if (haov < 360) { out.minYaw = -haov / 2; out.maxYaw = haov / 2; }
        out.avoidShowingBackground = true;
        out.autoRotate = 0;
      }
      out.hotSpots = (s.hotspots || []).map(function (hs) {
        var h = {
          yaw: hs.yaw, pitch: hs.pitch,
          type: hs.to ? 'scene' : 'info',
          cssClass: 'sf-hs-wrap',
          createTooltipFunc: hotspotTooltip,
          createTooltipArgs: hs
        };
        if (hs.to) {
          h.sceneId = hs.to;
          if (hs.toYaw != null) h.targetYaw = hs.toYaw;
          if (hs.toPitch != null) h.targetPitch = hs.toPitch;
        }
        return h;
      });
      return out;
    }

    // --- start ------------------------------------------------------------
    function start() {
      if (viewer || root.classList.contains('is-loading')) return;
      root.classList.add('is-loading');
      status.textContent = 'Loading the walkthrough…';
      var needSize = scenes.filter(function (s) { return s.type === 'pano' || s.type === 'photo'; });
      Promise.all([loadVendor()].concat(needSize.map(function (s) {
        return imageSize(s.image).then(function (sz) { s.__size = sz; });
      }))).then(function () {
        var pScenes = {};
        scenes.forEach(function (s) { pScenes[s.id] = toPannellumScene(s, s.__size); });
        viewer = window.pannellum.viewer(stage, {
          default: {
            firstScene: current,
            sceneFadeDuration: REDUCED ? 0 : 700,
            autoLoad: true,
            showControls: false,
            showFullscreenCtrl: false,
            showZoomCtrl: false,
            keyboardZoom: false,
            mouseZoom: false,
            compass: false,
            friction: 0.12,
            minHfov: 50,
            maxHfov: 115,
            autoRotate: REDUCED || EDIT ? 0 : -2.2,
            autoRotateInactivityDelay: 6000,
            backgroundColor: [0.06, 0.05, 0.04],
            strings: { loadingLabel: '' }
          },
          scenes: pScenes
        });
        viewer.on('load', function () {
          setTimeout(fit, 30);
          root.classList.remove('is-loading');
          root.classList.add('is-live');
          status.textContent = 'Now viewing: ' + (byId[current].title || '');
        });
        viewer.on('scenechange', function (id) { setCurrent(id); });
        viewer.on('error', function (msg) {
          root.classList.remove('is-loading');
          root.classList.add('is-error');
          status.textContent = 'The walkthrough could not load on this device.';
          if (window.console) console.warn('[tour]', msg);
        });
        var dismiss = function () { root.classList.add('is-touched'); };
        viewer.on('mousedown', dismiss);
        viewer.on('touchstart', dismiss);
        if (EDIT) enableEdit();
      }).catch(function (err) {
        root.classList.remove('is-loading');
        root.classList.add('is-error');
        status.textContent = 'The walkthrough could not load.';
        if (window.console) console.warn('[tour]', err);
      });
    }

    // Partial photos: zoom in just enough that the photo fills the frame top to bottom. Pannellum only
    // applies this limit when the zoom changes, so re-apply it on every scene load and resize.
    function fit() {
      if (!viewer) return;
      var s = byId[viewer.getScene()];
      if (s && (s.type === 'pano' || s.type === 'photo')) viewer.setHfov(viewer.getHfov(), false);
    }
    var fitTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(fitTimer);
      fitTimer = setTimeout(fit, 150);
    });

    function go(id) {
      if (!byId[id]) return;
      if (!viewer) { current = id; setCurrent(id); start(); return; }
      if (viewer.getScene() !== id) viewer.loadScene(id);
    }

    poster.addEventListener('click', start);

    // --- fullscreen (with a CSS fallback for iPhone Safari) ----------------
    function isMax() { return document.fullscreenElement === root || root.classList.contains('sf-tour--max'); }
    function setMaxIcon() {
      fullBtn.innerHTML = isMax() ? ICON.close : ICON.full;
      fullBtn.setAttribute('aria-label', isMax() ? 'Exit full screen' : 'Full screen');
      if (viewer && viewer.resize) setTimeout(function () { viewer.resize(); fit(); }, 60);
    }
    fullBtn.addEventListener('click', function () {
      if (document.fullscreenElement === root) { document.exitFullscreen(); return; }
      if (root.classList.contains('sf-tour--max')) {
        root.classList.remove('sf-tour--max');
        document.documentElement.classList.remove('sf-tour-lock');
        setMaxIcon();
        return;
      }
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(function () {
          root.classList.add('sf-tour--max');
          document.documentElement.classList.add('sf-tour-lock');
          setMaxIcon();
        });
      } else {
        root.classList.add('sf-tour--max');
        document.documentElement.classList.add('sf-tour-lock');
        setMaxIcon();
      }
    });
    document.addEventListener('fullscreenchange', setMaxIcon);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('sf-tour--max')) fullBtn.click();
    });

    // --- hotspot placement helper -----------------------------------------
    function enableEdit() {
      root.classList.add('is-edit');
      var hud = el('div', 'sf-tour__edit', 'Click anywhere to get hotspot coordinates');
      root.appendChild(hud);
      stage.addEventListener('click', function (e) {
        var c = viewer.mouseEventToCoords(e);
        var txt = '{ "yaw": ' + c[1].toFixed(1) + ', "pitch": ' + c[0].toFixed(1) + ' }';
        hud.textContent = viewer.getScene() + '  ' + txt + '   (view: yaw ' + viewer.getYaw().toFixed(0) +
          ', pitch ' + viewer.getPitch().toFixed(0) + ', hfov ' + viewer.getHfov().toFixed(0) + ')';
        if (window.console) console.log('[tour-edit]', viewer.getScene(), txt);
      });
    }

    var api = { start: start, go: go, get viewer() { return viewer; } };
    root.__sfTour = api;
    if (EDIT || root.hasAttribute('data-tour-autostart')) start();
    return api;
  }

  function init() {
    var nodes = document.querySelectorAll('[data-tour], [data-tour-src]');
    Array.prototype.forEach.call(nodes, function (root) {
      var inline = root.querySelector('script[type="application/json"]');
      if (inline) {
        try { mount(root, JSON.parse(inline.textContent)); }
        catch (e) { if (window.console) console.warn('[tour] bad config', e); }
        return;
      }
      var src = root.getAttribute('data-tour-src');
      if (src) {
        fetch(src).then(function (r) { return r.json(); })
          .then(function (cfg) { mount(root, cfg); })
          .catch(function (e) { if (window.console) console.warn('[tour] could not load ' + src, e); });
      }
    });
  }

  window.SFTour = { mount: mount, init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
