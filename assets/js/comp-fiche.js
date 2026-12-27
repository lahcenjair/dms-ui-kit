(function () {
  'use strict';

  // ==========================================
  // 1. TOASTS & PERSISTANCE THÈME
  // ==========================================
  function showToast(message, type) {
    if (type === void 0) type = 'info';
    var container = document.getElementById('toast-container');
    if (!container) return;
    var toast = document.createElement('div');
    var styles = {
      success: 'bg-ma-royal-green-800 border-ma-royal-green-600 text-white',
      info: 'bg-ma-atlas-slate-900 border-ma-ocean-blue-500 text-white',
      warning: 'bg-amber-600 border-amber-400 text-white',
      error: 'bg-ma-heritage-red-700 border-ma-heritage-red-500 text-white'
    };
    toast.className = 'pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-semibold transition-all duration-300 ' + (styles[type] || styles.info);
    var dot = document.createElement('span');
    dot.className = 'w-2 h-2 rounded-full bg-ma-sahara-gold-300 shrink-0';
    var text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(dot);
    toast.appendChild(text);
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      setTimeout(function () { toast.remove(); }, 300);
    }, 2600);
  }
  window.showToast = showToast;

  var origToggleDark = window.toggleDarkMode;
  window.toggleDarkMode = function () {
    if (typeof origToggleDark === 'function') origToggleDark();
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    try { localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light'); } catch (_) {}
    showToast(isDark ? 'Thème Sombre activé' : 'Thème Clair activé', 'info');
  };

  window.setTheme = function (mode) {
    var html = document.documentElement;
    var isDark = mode === 'dark';
    html.setAttribute('data-theme', isDark ? 'dark' : 'light');
    var moon = document.getElementById('theme-icon-moon');
    var sun = document.getElementById('theme-icon-sun');
    var label = document.getElementById('theme-label');
    if (moon) moon.classList.toggle('hidden', isDark);
    if (sun) sun.classList.toggle('hidden', !isDark);
    if (label) label.textContent = isDark ? 'Mode Clair' : 'Mode Sombre';
    try { localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light'); } catch (_) {}
    showToast(isDark ? 'Thème Sombre activé' : 'Thème Clair activé', 'info');
  };

  var origToggleHC = window.toggleHighContrast;
  window.toggleHighContrast = function () {
    if (typeof origToggleHC === 'function') origToggleHC();
    var isHC = document.documentElement.classList.contains('high-contrast');
    showToast(isHC ? 'Contraste renforcé activé' : 'Contraste standard rétabli', 'info');
  };

  function restoreThemePreference() {
    try {
      var saved = localStorage.getItem('portfolio-theme');
      if (saved !== 'dark' && saved !== 'light') return;
      var html = document.documentElement;
      var isDark = saved === 'dark';
      html.setAttribute('data-theme', isDark ? 'dark' : 'light');
      var moon = document.getElementById('theme-icon-moon');
      var sun = document.getElementById('theme-icon-sun');
      var label = document.getElementById('theme-label');
      if (moon) moon.classList.toggle('hidden', isDark);
      if (sun) sun.classList.toggle('hidden', !isDark);
      if (label) label.textContent = isDark ? 'Mode Clair' : 'Mode Sombre';
    } catch (_) {}
  }

  // ==========================================
  // 2. BANDEAU FLASH & LANGUES HEADER
  // ==========================================
  var ALERT_COUNT = 5;
  var ALERT_STEPS = ALERT_COUNT + 1;
  var ALERT_DELAY = 4000;
  var ALERT_TRANSITION = 700;
  var alertPos = 0;
  var alertTimer = null;
  var alertSnap = null;

  function alertRender() {
    var rot = document.getElementById('alert-rotator');
    if (!rot) return;
    var step = +(100 / ALERT_STEPS).toFixed(4);
    rot.style.transform = 'translateY(-' + (alertPos * step) + '%)';
    rot.querySelectorAll('.alert-item').forEach(function (el, k) {
      if (k === alertPos) el.removeAttribute('aria-hidden');
      else el.setAttribute('aria-hidden', 'true');
    });
  }

  function alertAdvance() {
    alertPos += 1;
    alertRender();
    if (alertPos < ALERT_COUNT) return;
    clearTimeout(alertSnap);
    alertSnap = setTimeout(function () {
      alertPos = 0;
      var rot = document.getElementById('alert-rotator');
      if (!rot) return;
      var prev = rot.style.transition;
      rot.style.transition = 'none';
      alertRender();
      void rot.offsetHeight;
      rot.style.transition = prev;
    }, ALERT_TRANSITION);
  }

  function alertStop() {
    if (alertTimer) {
      clearInterval(alertTimer);
      alertTimer = null;
    }
  }

  function alertStart() {
    alertStop();
    alertTimer = setInterval(alertAdvance, ALERT_DELAY);
  }

  function initAlertTicker() {
    var ticker = document.getElementById('alert-ticker');
    if (!ticker) return;
    alertRender();
    ticker.addEventListener('mouseenter', alertStop);
    ticker.addEventListener('mouseleave', alertStart);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) alertStop();
      else alertStart();
    });
    alertStart();
  }

  function initLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.closest('[role="group"]');
        if (!group) return;
        group.querySelectorAll('.lang-btn').forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-pressed', String(on));
          b.classList.toggle('bg-white', on);
          b.classList.toggle('text-ma-royal-green-800', on);
          b.classList.toggle('text-white/75', !on);
        });
      });
    });
  }

  // ==========================================
  // 3. RECHERCHE DANS LE SOMMAIRE DE LA FICHE
  // ==========================================
  window.filterComponents = function (query) {
    var q = String(query || '').trim().toLowerCase();
    var links = Array.from(document.querySelectorAll('#fiche-toc nav a[href^="#"]'));
    var visible = 0;
    links.forEach(function (a) {
      var match = !q || a.textContent.toLowerCase().indexOf(q) !== -1;
      a.classList.toggle('hidden', !match);
      if (match) visible++;
    });
    var empty = document.getElementById('toc-empty-state');
    if (empty) empty.classList.toggle('hidden', visible > 0);
  };

  // ==========================================
  // 4. SÉLECTEUR DE VUE FR / AR DANS L'APERÇU
  // ==========================================
  function initPreviewLangTabs() {
    var btns = Array.from(document.querySelectorAll('[data-preview-mode]'));
    if (!btns.length) return;
    var wrap = document.getElementById('demo-preview-stage');
    if (!wrap) return;
    var frCol = wrap.querySelector('[data-preview-lang="fr"]');
    var arCol = wrap.querySelector('[data-preview-lang="ar"]');

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-preview-mode');
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        if (!frCol || !arCol) return;
        if (mode === 'both') {
          frCol.classList.remove('hidden', 'lg:col-span-2');
          arCol.classList.remove('hidden', 'lg:col-span-2');
        } else if (mode === 'fr') {
          frCol.classList.remove('hidden');
          frCol.classList.add('lg:col-span-2');
          arCol.classList.add('hidden');
          arCol.classList.remove('lg:col-span-2');
        } else if (mode === 'ar') {
          arCol.classList.remove('hidden');
          arCol.classList.add('lg:col-span-2');
          frCol.classList.add('hidden');
          frCol.classList.remove('lg:col-span-2');
        }
      });
    });
  }

  // ==========================================
  // 5. ONGLETS DE CODE + COPIE TOKENS
  // ==========================================
  function initCodeTabs() {
    var tabs = Array.from(document.querySelectorAll('.fiche-tab'));
    if (!tabs.length) return;

    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panelId = t.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = !on;
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (!next) return;
        e.preventDefault();
        select(next);
        next.focus();
      });
    });

    var copyBtn = document.getElementById('copy-code-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var active = document.querySelector('.fiche-tab[aria-selected="true"]');
        var panelId = active && active.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        var code = panel && panel.querySelector('code');
        if (!code || !navigator.clipboard) return;
        navigator.clipboard.writeText(code.textContent || '').then(function () {
          showToast('Code copié dans le presse-papiers', 'success');
        }).catch(function () {
          showToast('Copie impossible : sélectionnez le code manuellement', 'error');
        });
      });
    }
  }

  function initCopyTokens() {
    document.querySelectorAll('[data-copy-token]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy-token');
        if (!val || !navigator.clipboard) return;
        navigator.clipboard.writeText(val).then(function () {
          showToast('Jeton « ' + val + ' » copié', 'success');
        }).catch(function () {
          showToast('Copie manuelle requise', 'info');
        });
      });
    });
  }

  // ==========================================
  // 6. SOMMAIRE COLLANT (SCROLLSPY)
  // ==========================================
  function initTocSpy() {
    var links = Array.from(document.querySelectorAll('#fiche-toc nav a[href^="#"]'));
    var sections = links
      .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
      .filter(Boolean);
    if (!sections.length) return;

    var ticking = false;
    function update() {
      ticking = false;
      var line = Math.max(170, window.innerHeight * 0.28);
      var current = sections[0];
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= line) current = sec;
      });
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
      if (atBottom && sections.length) current = sections[sections.length - 1];

      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + current.id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    restoreThemePreference();
    initAlertTicker();
    initLangButtons();
    initPreviewLangTabs();
    initCodeTabs();
    initCopyTokens();
    initTocSpy();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        var search = document.getElementById('component-search');
        if (search) search.focus();
      }
      if (e.key === 'Escape') {
        if (typeof window.closeGovModal === 'function') window.closeGovModal();
        if (typeof window.closeGovDrawer === 'function') {
          window.closeGovDrawer();
          window.closeGovDrawer('ar');
        }
      }
    });
  });
})();
