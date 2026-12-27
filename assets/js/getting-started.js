(function () {
  'use strict';

  // ==========================================
  // 1. TOASTS & THÈME
  // ==========================================
  function showToast(message, type) {
    if (type === void 0) type = 'info';
    var container = document.getElementById('toast-container');
    if (!container) return;
    var toast = document.createElement('div');
    var styles = {
      success: 'bg-ma-royal-green-800 border-ma-royal-green-600 text-white',
      info: 'bg-ma-atlas-slate-900 border-ma-ocean-blue-500 text-white',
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
  // 2. BANDEAU FLASH & LANGUES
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
    var items = rot.querySelectorAll('.alert-item');
    items.forEach(function (el, k) {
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

  function alertStop() { if (alertTimer) { clearInterval(alertTimer); alertTimer = null; } }
  function alertStart() { alertStop(); alertTimer = setInterval(alertAdvance, ALERT_DELAY); }

  function initAlertTicker() {
    var ticker = document.getElementById('alert-ticker');
    if (!ticker) return;
    alertRender();
    ticker.addEventListener('mouseenter', alertStop);
    ticker.addEventListener('mouseleave', alertStart);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) alertStop(); else alertStart();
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
  // 3. COPIE TOKENS & EXTRAITS DE CODE
  // ==========================================
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || 'Copié dans le presse-papiers', 'success');
      }).catch(function () {
        showToast('Copie manuelle requise', 'info');
      });
    }
  }

  function initCopyControls() {
    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-copy-target');
        var el = targetId ? document.getElementById(targetId) : null;
        if (el) copyText(el.textContent || '', 'Code copié dans le presse-papiers');
      });
    });

    document.querySelectorAll('[data-copy-token]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tok = btn.getAttribute('data-copy-token');
        if (tok) copyText(tok, 'Token copié : ' + tok);
      });
    });
  }

  // ==========================================
  // 4. ONGLETS STACK DÉVELOPPEUR (WAI-ARIA)
  // ==========================================
  function activateStackTab(stackKey, moveFocus) {
    var tabs = Array.from(document.querySelectorAll('[data-stack-tab]'));
    var panels = Array.from(document.querySelectorAll('[data-stack-panel]'));
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-stack-tab') === stackKey;
      tab.setAttribute('aria-selected', String(on));
      tab.setAttribute('tabindex', on ? '0' : '-1');
      tab.classList.toggle('bg-ma-royal-green-700', on);
      tab.classList.toggle('text-white', on);
      tab.classList.toggle('border-ma-royal-green-700', on);
      tab.classList.toggle('bg-white', !on);
      tab.classList.toggle('dark:bg-slate-900', !on);
      tab.classList.toggle('text-ma-atlas-slate-700', !on);
      tab.classList.toggle('dark:text-slate-300', !on);
      tab.classList.toggle('border-ma-atlas-slate-200', !on);
      tab.classList.toggle('dark:border-slate-700', !on);
      if (on && moveFocus) tab.focus();
    });

    panels.forEach(function (panel) {
      panel.classList.toggle('hidden', panel.getAttribute('data-stack-panel') !== stackKey);
    });
  }

  function initStackTabs() {
    var list = document.getElementById('dev-stack-tablist');
    if (!list) return;
    var tabs = Array.from(list.querySelectorAll('[data-stack-tab]'));
    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        activateStackTab(tab.getAttribute('data-stack-tab'), false);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          activateStackTab(tabs[next].getAttribute('data-stack-tab'), true);
        }
      });
    });
  }

  // ==========================================
  // 5. BAC À SABLE THÉMATISATION (CLAIR/SOMBRE + LTR/RTL)
  // ==========================================
  function initThemeSandbox() {
    var box = document.getElementById('theming-sandbox-preview');
    if (!box) return;

    var mode = 'light';
    var dir = 'ltr';

    function renderSandbox() {
      var isDark = mode === 'dark';
      var isRtl = dir === 'rtl';
      box.setAttribute('dir', dir);
      box.className = 'rounded-xl border p-5 transition-colors space-y-3 ' + (
        isDark
          ? 'bg-slate-900 border-slate-700 text-white'
          : 'bg-white border-ma-atlas-slate-200 text-slate-900'
      );

      var titleEl = document.getElementById('sandbox-title');
      var bodyEl = document.getElementById('sandbox-body');
      var ctaEl = document.getElementById('sandbox-cta');
      var tagEl = document.getElementById('sandbox-tag');

      if (isRtl) {
        if (titleEl) { titleEl.textContent = 'طلب تجديد البطاقة الوطنية للتعريف'; titleEl.setAttribute('lang', 'ar'); }
        if (bodyEl) { bodyEl.textContent = 'خدمة عمومية رقمية متوفرة باللغتين العربية والفرنسية مع دعم الوضع الليلي.'; bodyEl.setAttribute('lang', 'ar'); }
        if (ctaEl) ctaEl.textContent = 'بدء المسطرة';
        if (tagEl) tagEl.textContent = 'RTL · dir="rtl"';
      } else {
        if (titleEl) { titleEl.textContent = 'Demande de renouvellement CNIE'; titleEl.setAttribute('lang', 'fr'); }
        if (bodyEl) { bodyEl.textContent = 'Téléservice public disponible en français et en arabe avec adaptation automatique du thème.'; bodyEl.setAttribute('lang', 'fr'); }
        if (ctaEl) ctaEl.textContent = 'Démarrer la démarche';
        if (tagEl) tagEl.textContent = 'LTR · dir="ltr"';
      }

      document.querySelectorAll('[data-sandbox-mode]').forEach(function (b) {
        var on = b.getAttribute('data-sandbox-mode') === mode;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('bg-ma-atlas-slate-900', on);
        b.classList.toggle('text-white', on);
      });
      document.querySelectorAll('[data-sandbox-dir]').forEach(function (b) {
        var on = b.getAttribute('data-sandbox-dir') === dir;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('bg-ma-royal-green-700', on);
        b.classList.toggle('text-white', on);
      });
    }

    document.querySelectorAll('[data-sandbox-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-sandbox-mode');
        renderSandbox();
      });
    });

    document.querySelectorAll('[data-sandbox-dir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dir = btn.getAttribute('data-sandbox-dir');
        renderSandbox();
      });
    });

    renderSandbox();
  }

  // ==========================================
  // 6. CHECKLIST DE CONFORMITÉ D'UN SITE
  // ==========================================
  var STORAGE_KEY = 'dsm-site-compliance-v1';
  var activeFilter = 'all';

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) { return {}; }
  }

  function saveState(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function updateProgress() {
    var inputs = Array.from(document.querySelectorAll('.gs-check-input'));
    if (!inputs.length) return;
    var checked = inputs.filter(function (i) { return i.checked; }).length;
    var pct = Math.round((checked / inputs.length) * 100);

    var countEl = document.getElementById('gs-progress-count');
    var pctEl = document.getElementById('gs-progress-pct');
    var barEl = document.getElementById('gs-progress-bar');
    var sidePct = document.getElementById('sidebar-gs-pct');
    if (countEl) countEl.textContent = checked + ' / ' + inputs.length + ' exigences conformes';
    if (pctEl) pctEl.textContent = pct + '%';
    if (sidePct) sidePct.textContent = pct + '%';
    if (barEl) {
      barEl.style.width = pct + '%';
      barEl.setAttribute('aria-valuenow', String(pct));
    }
  }

  function filterCompliance(cat, query) {
    if (typeof cat === 'string') activeFilter = cat;
    var searchEl = document.getElementById('component-search');
    var q = (typeof query === 'string' ? query : (searchEl ? searchEl.value : '')).toLowerCase().trim();

    document.querySelectorAll('.gs-filter-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-gs-filter') === activeFilter;
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('bg-ma-atlas-slate-900', on);
      btn.classList.toggle('dark:bg-white', on);
      btn.classList.toggle('text-white', on);
      btn.classList.toggle('dark:text-slate-900', on);
      btn.classList.toggle('font-bold', on);

      btn.classList.toggle('bg-white', !on);
      btn.classList.toggle('dark:bg-slate-900', !on);
      btn.classList.toggle('text-ma-atlas-slate-700', !on);
      btn.classList.toggle('dark:text-slate-300', !on);
      btn.classList.toggle('border', !on);
      btn.classList.toggle('border-ma-atlas-slate-200', !on);
      btn.classList.toggle('dark:border-slate-700', !on);
    });

    var visible = 0;
    document.querySelectorAll('.gs-check-item').forEach(function (item) {
      var itemCat = item.getAttribute('data-gs-cat') || '';
      var matchCat = activeFilter === 'all' || itemCat === activeFilter;
      var matchQ = !q || item.textContent.toLowerCase().includes(q);
      var show = matchCat && matchQ;
      item.classList.toggle('hidden', !show);
      if (show) visible++;
    });

    var empty = document.getElementById('gs-empty-state');
    if (empty) empty.classList.toggle('hidden', visible > 0);
  }

  function initComplianceChecklist() {
    var inputs = Array.from(document.querySelectorAll('.gs-check-input'));
    if (!inputs.length) return;
    var state = loadState();

    inputs.forEach(function (inp) {
      var id = inp.getAttribute('data-check-id');
      if (id && typeof state[id] === 'boolean') inp.checked = state[id];
      var card = inp.closest('.gs-check-item');
      if (card) card.classList.toggle('border-ma-royal-green-300', inp.checked);

      inp.addEventListener('change', function () {
        if (id) state[id] = inp.checked;
        saveState(state);
        if (card) card.classList.toggle('border-ma-royal-green-300', inp.checked);
        updateProgress();
      });
    });

    document.querySelectorAll('.gs-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterCompliance(btn.getAttribute('data-gs-filter'));
      });
    });

    var allBtn = document.getElementById('gs-check-all');
    if (allBtn) {
      allBtn.addEventListener('click', function () {
        inputs.forEach(function (inp) {
          inp.checked = true;
          var id = inp.getAttribute('data-check-id');
          if (id) state[id] = true;
          var card = inp.closest('.gs-check-item');
          if (card) card.classList.add('border-ma-royal-green-300');
        });
        saveState(state);
        updateProgress();
        showToast('Toutes les exigences ont été validées', 'success');
      });
    }

    var resetBtn = document.getElementById('gs-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        inputs.forEach(function (inp) {
          inp.checked = false;
          var id = inp.getAttribute('data-check-id');
          if (id) state[id] = false;
          var card = inp.closest('.gs-check-item');
          if (card) card.classList.remove('border-ma-royal-green-300');
        });
        saveState(state);
        updateProgress();
        showToast('Checklist réinitialisée', 'info');
      });
    }

    var exportBtn = document.getElementById('gs-export-md');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        var lines = ['# PV de mise en conformité — DSM v2.1 (ADD)', ''];
        var ok = 0;
        inputs.forEach(function (inp) {
          if (inp.checked) ok++;
          var title = inp.closest('.gs-check-item')?.querySelector('[data-gs-title]')?.textContent?.trim() || inp.getAttribute('data-check-id');
          var badge = inp.closest('.gs-check-item')?.querySelector('[data-gs-badge]')?.textContent?.trim() || '';
          lines.push('- [' + (inp.checked ? 'x' : ' ') + '] ' + title + (badge ? ' (' + badge + ')' : ''));
        });
        lines.splice(1, 0, 'Taux de conformité : ' + ok + '/' + inputs.length + ' (' + Math.round((ok / inputs.length) * 100) + '%)');
        copyText(lines.join('\n'), 'Rapport de conformité copié (.md)');
      });
    }

    updateProgress();
  }

  // ==========================================
  // 7. RECHERCHE GLOBALE
  // ==========================================
  window.filterComponents = function (query) {
    var q = String(query || '').toLowerCase().trim();
    document.querySelectorAll('.gs-searchable').forEach(function (card) {
      var text = ((card.getAttribute('data-keywords') || '') + ' ' + card.textContent).toLowerCase();
      card.classList.toggle('hidden', !!q && !text.includes(q));
    });
    filterCompliance(activeFilter, q);

    var banner = document.getElementById('gs-search-status');
    if (banner) {
      if (q) {
        banner.classList.remove('hidden');
        var s = banner.querySelector('[data-search-summary]');
        if (s) s.textContent = 'Filtrage actif pour « ' + query.trim() + ' »';
      } else {
        banner.classList.add('hidden');
      }
    }
  };

  window.clearGsSearch = function () {
    var inp = document.getElementById('component-search');
    if (inp) inp.value = '';
    window.filterComponents('');
  };

  // ==========================================
  // 8. INIT
  // ==========================================
  document.addEventListener('DOMContentLoaded', function () {
    restoreThemePreference();
    initAlertTicker();
    initLangButtons();
    initCopyControls();
    initStackTabs();
    initThemeSandbox();
    initComplianceChecklist();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }


    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        var search = document.getElementById('component-search');
        if (search) search.focus();
      }
    });
  });
})();
