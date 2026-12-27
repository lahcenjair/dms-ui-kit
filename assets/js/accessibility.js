(function () {
  'use strict';

  // ==========================================
  // 1. TOASTS & RETOUR EN HAUT FLOTTANT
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

  // Améliorer toggleDarkMode / toggleHighContrast avec retour toast + persistance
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
  // 2. FLASH D'ACTUALITÉ DU BANDEAU & LANGUES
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
  // 3. CALCULATEUR DE CONTRASTE WCAG 2.1
  // ==========================================
  function hexToRgb(hex) {
    var clean = String(hex || '').replace('#', '').trim();
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function relativeLuminance(rgb) {
    var channel = function (c) {
      var s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
  }

  function getContrastRatio(hex1, hex2) {
    var rgb1 = hexToRgb(hex1);
    var rgb2 = hexToRgb(hex2);
    if (!rgb1 || !rgb2) return 1;
    var l1 = relativeLuminance(rgb1);
    var l2 = relativeLuminance(rgb2);
    var lighter = Math.max(l1, l2);
    var darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function setStatusBadge(el, passed, label) {
    if (!el) return;
    el.className = 'inline-flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs font-semibold ' + (
      passed
        ? 'bg-ma-royal-green-50 dark:bg-emerald-950/60 border-ma-royal-green-200 dark:border-emerald-800 text-ma-royal-green-800 dark:text-emerald-300'
        : 'bg-ma-heritage-red-50 dark:bg-red-950/50 border-ma-heritage-red-200 dark:border-red-800 text-ma-heritage-red-700 dark:text-red-300'
    );
    var statusSpan = el.querySelector('[data-badge-state]');
    if (statusSpan) {
      statusSpan.textContent = passed ? 'Conforme' : 'Échec';
    }
    var titleSpan = el.querySelector('[data-badge-label]');
    if (titleSpan && label) titleSpan.textContent = label;
  }

  function updateContrastChecker() {
    var fgInput = document.getElementById('wcag-fg-color');
    var bgInput = document.getElementById('wcag-bg-color');
    var fgHexEl = document.getElementById('wcag-fg-hex');
    var bgHexEl = document.getElementById('wcag-bg-hex');
    var ratioEl = document.getElementById('wcag-ratio-value');
    var previewEl = document.getElementById('wcag-preview-box');
    var previewBorderBtn = document.getElementById('wcag-preview-ui');
    if (!fgInput || !bgInput || !ratioEl || !previewEl) return;

    var fg = fgInput.value.toUpperCase();
    var bg = bgInput.value.toUpperCase();
    var ratio = getContrastRatio(fg, bg);
    var rounded = ratio.toFixed(2);

    if (fgHexEl) fgHexEl.textContent = fg;
    if (bgHexEl) bgHexEl.textContent = bg;
    ratioEl.textContent = rounded + ' : 1';

    previewEl.style.color = fg;
    previewEl.style.backgroundColor = bg;
    if (previewBorderBtn) {
      previewBorderBtn.style.borderColor = fg;
      previewBorderBtn.style.color = fg;
    }

    setStatusBadge(document.getElementById('wcag-badge-aa-normal'), ratio >= 4.5);
    setStatusBadge(document.getElementById('wcag-badge-aaa-normal'), ratio >= 7.0);
    setStatusBadge(document.getElementById('wcag-badge-aa-large'), ratio >= 3.0);
    setStatusBadge(document.getElementById('wcag-badge-ui'), ratio >= 3.0);
  }

  function initContrastChecker() {
    var fgInput = document.getElementById('wcag-fg-color');
    var bgInput = document.getElementById('wcag-bg-color');
    var swapBtn = document.getElementById('wcag-swap-btn');
    if (!fgInput || !bgInput) return;

    fgInput.addEventListener('input', updateContrastChecker);
    bgInput.addEventListener('input', updateContrastChecker);

    if (swapBtn) {
      swapBtn.addEventListener('click', function () {
        var tmp = fgInput.value;
        fgInput.value = bgInput.value;
        bgInput.value = tmp;
        updateContrastChecker();
      });
    }

    document.querySelectorAll('[data-wcag-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var fg = btn.getAttribute('data-fg');
        var bg = btn.getAttribute('data-bg');
        if (fg) fgInput.value = fg;
        if (bg) bgInput.value = bg;
        updateContrastChecker();
      });
    });

    updateContrastChecker();
  }

  // ==========================================
  // 4. ONGLETS GUIDES PAR RÔLE (WAI-ARIA TABS)
  // ==========================================
  function activateRoleTab(roleKey, moveFocus) {
    var tabs = Array.from(document.querySelectorAll('[data-role-tab]'));
    var panels = Array.from(document.querySelectorAll('[data-role-panel]'));
    if (!tabs.length || !panels.length) return;

    tabs.forEach(function (tab) {
      var isSelected = tab.getAttribute('data-role-tab') === roleKey;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      tab.classList.toggle('bg-ma-royal-green-700', isSelected);
      tab.classList.toggle('text-white', isSelected);
      tab.classList.toggle('border-ma-royal-green-700', isSelected);
      tab.classList.toggle('shadow-sm', isSelected);

      tab.classList.toggle('bg-white', !isSelected);
      tab.classList.toggle('dark:bg-slate-900', !isSelected);
      tab.classList.toggle('text-ma-atlas-slate-700', !isSelected);
      tab.classList.toggle('dark:text-slate-300', !isSelected);
      tab.classList.toggle('border-ma-atlas-slate-200', !isSelected);
      tab.classList.toggle('dark:border-slate-700', !isSelected);

      if (isSelected && moveFocus) tab.focus();
    });

    panels.forEach(function (panel) {
      var panelRole = panel.getAttribute('data-role-panel');
      var show = roleKey === 'all' || panelRole === roleKey;
      panel.classList.toggle('hidden', !show);
    });
    if (typeof window.refreshSidebarSpy === 'function') window.refreshSidebarSpy();
  }
  window.activateRoleTab = activateRoleTab;

  function initRoleTabs() {
    var tablist = document.getElementById('role-guides-tablist');
    if (!tablist) return;
    var tabs = Array.from(tablist.querySelectorAll('[data-role-tab]'));

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateRoleTab(tab.getAttribute('data-role-tab'), false);
      });

      tab.addEventListener('keydown', function (e) {
        var nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          e.preventDefault();
          activateRoleTab(tabs[nextIndex].getAttribute('data-role-tab'), true);
        }
      });
    });

    // Liens de la sidebar vers un rôle spécifique
    document.querySelectorAll('[data-jump-role]').forEach(function (link) {
      link.addEventListener('click', function () {
        var role = link.getAttribute('data-jump-role');
        if (role) activateRoleTab(role, false);
      });
    });
  }

  // ==========================================
  // 5. COPIER DES EXTRAITS DE CODE
  // ==========================================
  function initCopyButtons() {
    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-copy-target');
        var codeEl = targetId ? document.getElementById(targetId) : null;
        if (!codeEl) return;
        var text = codeEl.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast('Extrait de code copié dans le presse-papiers', 'success');
          }).catch(function () {
            showToast('Copie manuelle requise', 'info');
          });
        }
      });
    });
  }

  // ==========================================
  // 6. CHECKLIST INTERACTIVE D'AUDIT A11Y
  // ==========================================
  var CHECKLIST_KEY = 'dsm-a11y-checklist-v1';
  var activeChecklistFilter = 'all';

  function loadChecklistState() {
    try {
      var raw = localStorage.getItem(CHECKLIST_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveChecklistState(state) {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function updateChecklistProgress() {
    var boxes = Array.from(document.querySelectorAll('.a11y-check-input'));
    if (!boxes.length) return;
    var checked = boxes.filter(function (b) { return b.checked; }).length;
    var total = boxes.length;
    var pct = Math.round((checked / total) * 100);

    var countEl = document.getElementById('checklist-progress-count');
    var pctEl = document.getElementById('checklist-progress-pct');
    var barEl = document.getElementById('checklist-progress-bar');
    var sidePctEl = document.getElementById('sidebar-checklist-pct');
    var statusTextEl = document.getElementById('checklist-live-status');

    if (countEl) countEl.textContent = checked + ' / ' + total + ' critères validés';
    if (pctEl) pctEl.textContent = pct + '%';
    if (sidePctEl) sidePctEl.textContent = pct + '%';
    if (barEl) {
      barEl.style.width = pct + '%';
      barEl.setAttribute('aria-valuenow', String(pct));
    }
    if (statusTextEl) {
      statusTextEl.textContent = checked + ' critère' + (checked > 1 ? 's' : '') + ' sur ' + total + ' validé' + (checked > 1 ? 's' : '') + ' (' + pct + '%).';
    }
  }

  function filterChecklistItems(roleFilter, searchQuery) {
    if (typeof roleFilter === 'string') activeChecklistFilter = roleFilter;
    var searchInput = document.getElementById('component-search');
    var q = (typeof searchQuery === 'string' ? searchQuery : (searchInput ? searchInput.value : '')).toLowerCase().trim();

    document.querySelectorAll('.a11y-check-filter-btn').forEach(function (btn) {
      var isOn = btn.getAttribute('data-check-filter') === activeChecklistFilter;
      btn.setAttribute('aria-pressed', String(isOn));
      btn.classList.toggle('bg-ma-atlas-slate-900', isOn);
      btn.classList.toggle('dark:bg-white', isOn);
      btn.classList.toggle('text-white', isOn);
      btn.classList.toggle('dark:text-slate-900', isOn);
      btn.classList.toggle('font-bold', isOn);

      btn.classList.toggle('bg-white', !isOn);
      btn.classList.toggle('dark:bg-slate-900', !isOn);
      btn.classList.toggle('text-ma-atlas-slate-700', !isOn);
      btn.classList.toggle('dark:text-slate-300', !isOn);
      btn.classList.toggle('border', !isOn);
      btn.classList.toggle('border-ma-atlas-slate-200', !isOn);
      btn.classList.toggle('dark:border-slate-700', !isOn);
    });

    var visible = 0;
    document.querySelectorAll('.a11y-check-item').forEach(function (item) {
      var role = item.getAttribute('data-check-role') || '';
      var matchRole = activeChecklistFilter === 'all' || role === activeChecklistFilter;
      var matchText = !q || item.textContent.toLowerCase().includes(q);
      var show = matchRole && matchText;
      item.classList.toggle('hidden', !show);
      if (show) visible++;
    });

    var emptyEl = document.getElementById('checklist-empty-state');
    if (emptyEl) emptyEl.classList.toggle('hidden', visible > 0);
  }
  window.filterChecklistItems = filterChecklistItems;

  function initChecklist() {
    var boxes = Array.from(document.querySelectorAll('.a11y-check-input'));
    if (!boxes.length) return;
    var state = loadChecklistState();

    boxes.forEach(function (box) {
      var id = box.getAttribute('data-check-id');
      if (id && typeof state[id] === 'boolean') {
        box.checked = state[id];
      }
      var row = box.closest('.a11y-check-item');
      if (row) row.classList.toggle('border-ma-royal-green-300', box.checked);

      box.addEventListener('change', function () {
        if (id) state[id] = box.checked;
        saveChecklistState(state);
        if (row) row.classList.toggle('border-ma-royal-green-300', box.checked);
        updateChecklistProgress();
      });
    });

    document.querySelectorAll('.a11y-check-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterChecklistItems(btn.getAttribute('data-check-filter'));
      });
    });

    var checkAllBtn = document.getElementById('checklist-check-all');
    if (checkAllBtn) {
      checkAllBtn.addEventListener('click', function () {
        boxes.forEach(function (box) {
          box.checked = true;
          var id = box.getAttribute('data-check-id');
          if (id) state[id] = true;
          var row = box.closest('.a11y-check-item');
          if (row) row.classList.add('border-ma-royal-green-300');
        });
        saveChecklistState(state);
        updateChecklistProgress();
        showToast('Tous les critères ont été marqués comme validés', 'success');
      });
    }

    var resetBtn = document.getElementById('checklist-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        boxes.forEach(function (box) {
          box.checked = false;
          var id = box.getAttribute('data-check-id');
          if (id) state[id] = false;
          var row = box.closest('.a11y-check-item');
          if (row) row.classList.remove('border-ma-royal-green-300');
        });
        saveChecklistState(state);
        updateChecklistProgress();
        showToast('Checklist réinitialisée', 'info');
      });
    }

    var exportBtn = document.getElementById('checklist-export-md');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        var lines = ['# Rapport d\'audit Accessibilité — DSM v2.1', ''];
        var checkedCount = 0;
        boxes.forEach(function (box) {
          if (box.checked) checkedCount++;
          var titleEl = box.closest('.a11y-check-item')?.querySelector('[data-check-title]');
          var critEl = box.closest('.a11y-check-item')?.querySelector('[data-check-wcag]');
          var title = titleEl ? titleEl.textContent.trim() : box.getAttribute('data-check-id');
          var crit = critEl ? ' (' + critEl.textContent.trim() + ')' : '';
          lines.push('- [' + (box.checked ? 'x' : ' ') + '] ' + title + crit);
        });
        lines.splice(1, 0, 'Progression : ' + checkedCount + '/' + boxes.length + ' critères validés (' + Math.round((checkedCount / boxes.length) * 100) + '%)');
        var report = lines.join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(report).then(function () {
            showToast('Rapport Markdown copié dans le presse-papiers', 'success');
          }).catch(function () {
            showToast('Impossible d\'accéder au presse-papiers', 'error');
          });
        }
      });
    }

    updateChecklistProgress();
  }

  // ==========================================
  // 7. RECHERCHE GLOBALE SUR LA PAGE
  // ==========================================
  window.filterComponents = function (query) {
    var q = String(query || '').toLowerCase().trim();

    // Filtrer les cartes thématiques (.a11y-searchable)
    var cards = Array.from(document.querySelectorAll('.a11y-searchable'));
    var matchedCards = 0;
    cards.forEach(function (card) {
      var text = ((card.getAttribute('data-keywords') || '') + ' ' + card.textContent).toLowerCase();
      var match = !q || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) matchedCards++;
    });

    // Si recherche active, afficher tous les rôles pour montrer les résultats
    if (q) {
      activateRoleTab('all', false);
    }

    // Filtrer la checklist
    filterChecklistItems(activeChecklistFilter, q);

    var banner = document.getElementById('a11y-search-status');
    if (banner) {
      if (q) {
        banner.classList.remove('hidden');
        var span = banner.querySelector('[data-search-summary]');
        if (span) span.textContent = 'Filtrage actif pour « ' + query.trim() + ' »';
      } else {
        banner.classList.add('hidden');
      }
    }
  };

  window.clearA11ySearch = function () {
    var input = document.getElementById('component-search');
    if (input) input.value = '';
    window.filterComponents('');
    activateRoleTab('designer', false);
  };

  // ==========================================
  // 8. INITIALISATION
  // ==========================================
  document.addEventListener('DOMContentLoaded', function () {
    restoreThemePreference();
    initAlertTicker();
    initLangButtons();
    initContrastChecker();
    initRoleTabs();
    initCopyButtons();
    initChecklist();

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
