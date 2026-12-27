(function () {
  var nav = document.getElementById('primary-navigation');
  if (nav) {
    var btns = Array.prototype.slice.call(nav.querySelectorAll('button[aria-controls]'));
    function panel(b) { return document.getElementById(b.getAttribute('aria-controls')); }
    function close(b) {
      b.setAttribute('aria-expanded', 'false');
      var p = panel(b);
      if (p) p.classList.add('hidden');
    }
    function closeAll() { btns.forEach(close); }

    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var wasOpen = b.getAttribute('aria-expanded') === 'true';
        closeAll();
        var p = panel(b);
        if (!wasOpen && p) { b.setAttribute('aria-expanded', 'true'); p.classList.remove('hidden'); }
      });
    });
    var subToggles = Array.prototype.slice.call(nav.querySelectorAll('.ds-nav-toggle'));
    function closeAllSubmenus() {
      subToggles.forEach(function (t) {
        t.setAttribute('aria-expanded', 'false');
        var item = t.closest('.ds-nav-item');
        if (item) item.classList.remove('is-open');
      });
    }
    subToggles.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var item = t.closest('.ds-nav-item');
        var wasOpen = t.getAttribute('aria-expanded') === 'true';
        closeAllSubmenus();
        if (!wasOpen && item) {
          t.setAttribute('aria-expanded', 'true');
          item.classList.add('is-open');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) {
        closeAll();
        closeAllSubmenus();
      }
    });
    nav.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !nav.contains(e.relatedTarget)) {
        closeAll();
        closeAllSubmenus();
      }
    });
    nav.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openSub = subToggles.filter(function (t) { return t.getAttribute('aria-expanded') === 'true'; })[0];
      if (openSub) {
        closeAllSubmenus();
        openSub.focus();
        return;
      }
      var open = btns.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
      if (open) { close(open); open.focus(); }
    });

    /* APERÇU UNIQUEMENT : évite d'ouvrir des URLs inexistantes en local */
    nav.addEventListener('click', function (e) { if (e.target.closest('a[href^="/"]')) e.preventDefault(); });
  }

  if (window.lucide && typeof window.lucide.createIcons === 'function') lucide.createIcons();

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest('a[href^="#"]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href.length < 2) return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    if (window.history && typeof window.history.replaceState === 'function') {
      try { window.history.replaceState(null, '', href); } catch (_) {}
    }
  });

  (function initFitTitlePairs() {
    function fitAll() {
      document.querySelectorAll('[data-fit-title-pair]').forEach(function (container) {
        var targetW = container.clientWidth;
        if (!targetW || targetW < 80) return;
        Array.prototype.slice.call(container.children).forEach(function (child) {
          if (window.getComputedStyle(child).display === 'none') return;
          child.style.fontSize = '';
          var basePx = parseFloat(window.getComputedStyle(child).fontSize);
          if (!basePx || basePx <= 0) return;
          var range = document.createRange();
          range.selectNodeContents(child);
          var w1 = range.getBoundingClientRect().width;
          if (!w1 || w1 <= 0) return;
          var nextPx = basePx * (targetW / w1);
          child.style.fontSize = nextPx.toFixed(2) + 'px';
          range.selectNodeContents(child);
          var w2 = range.getBoundingClientRect().width;
          if (w2 && w2 > 0) {
            child.style.fontSize = (nextPx * (targetW / w2)).toFixed(2) + 'px';
          }
        });
      });
    }
    var rafId = null;
    function scheduleFit() {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(fitAll);
    }
    window.addEventListener('load', scheduleFit);
    window.addEventListener('resize', scheduleFit);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleFit);
    }
    scheduleFit();
  })();

  (function initFloatingBackToTop() {
    function setup() {
      var slot = document.querySelector('[data-back-to-top-slot]');
      var btn = slot ? slot.querySelector('[data-back-to-top]') : document.querySelector('[data-back-to-top]');
      if (!slot || !btn) return;

      var rafId = null;
      function update() {
        rafId = null;
        var slotRect = slot.getBoundingClientRect();
        var atBottom = (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8);
        var slotVisibleInFooter = slotRect.bottom <= window.innerHeight - 10;
        btn.classList.toggle('is-floating', !(atBottom || slotVisibleInFooter));
      }

      function schedule() {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(update);
      }

      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      window.addEventListener('load', update);
      update();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setup);
    } else {
      setup();
    }
  })();
})();
