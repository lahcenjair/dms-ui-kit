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
  // 4. PLAYGROUND INTERACTIF DU BOUTON
  // ==========================================
  var DEMO_VARIANTS = {
    green: {
      name: 'vert souverain',
      cls: 'text-white bg-ma-royal-green-700 hover:bg-ma-royal-green-800 shadow-sm',
      code: 'ds-btn ds-btn--success'
    },
    red: {
      name: 'rouge institutionnel',
      cls: 'text-white bg-ma-heritage-red-600 hover:bg-ma-heritage-red-700 shadow-sm',
      code: 'ds-btn ds-btn--primary'
    },
    ocean: {
      name: 'Bleu Océan Atlantique',
      cls: 'text-white bg-ma-ocean-blue-700 hover:bg-ma-ocean-blue-800 shadow-sm',
      code: 'ds-btn ds-btn--info'
    },
    secondary: {
      name: 'secondaire',
      cls: 'text-ma-atlas-slate-800 dark:text-slate-200 bg-ma-atlas-slate-100 dark:bg-slate-800 border border-ma-atlas-slate-300 dark:border-slate-700',
      code: 'ds-btn ds-btn--secondary'
    },
    outline: {
      name: 'outline',
      cls: 'text-ma-ocean-blue-700 dark:text-sky-300 bg-transparent border border-ma-ocean-blue-700 dark:border-sky-400',
      code: 'ds-btn ds-btn--outline'
    },
    ghost: {
      name: 'fantôme (ghost)',
      cls: 'text-ma-atlas-slate-700 dark:text-slate-200 bg-transparent hover:bg-ma-atlas-slate-100 dark:hover:bg-slate-800',
      code: 'ds-btn ds-btn--ghost'
    },
    danger: {
      name: 'danger destructif',
      cls: 'text-ma-heritage-red-700 dark:text-red-300 bg-ma-heritage-red-50 dark:bg-red-950/60 border border-ma-heritage-red-600/40 dark:border-red-700',
      code: 'ds-btn ds-btn--danger'
    }
  };

  var DEMO_SIZES = {
    sm: { name: 'SM', cls: 'px-3 py-1.5 text-xs min-h-[32px]', iconCls: 'px-2 py-1.5 min-h-[32px] w-8', code: 'ds-btn--sm', height: '32 px' },
    md: { name: 'MD', cls: 'px-4 py-2 text-xs min-h-[40px]', iconCls: 'px-2.5 py-2 min-h-[40px] w-10', code: 'ds-btn--md', height: '40 px' },
    lg: { name: 'LG', cls: 'px-6 py-3 text-sm min-h-[48px]', iconCls: 'px-3 py-3 min-h-[48px] w-12', code: 'ds-btn--lg', height: '48 px' }
  };

  var DEMO_STATES = {
    default: { name: 'défaut' },
    hover: { name: 'survol simulé' },
    focus: { name: 'focus simulé' },
    active: { name: 'actif (pressé)' },
    loading: { name: 'chargement' },
    error: { name: 'erreur' },
    disabled: { name: 'désactivé' }
  };

  var DEMO_LABELS = {
    fr: 'Continuer la démarche',
    ar: 'متابعة الإجراء',
    amz: 'ⴽⵎⵎⵍ ⵜⴰⵎⵙⴽⵔⵜ'
  };

  var demoState = {
    variant: 'red',
    size: 'md',
    state: 'default',
    icon: 'right',
    fullWidth: false,
    lang: 'fr'
  };

  function selectChip(groupAttr, activeBtn) {
    var container = activeBtn.parentElement;
    if (!container) return;
    container.querySelectorAll('.demo-chip').forEach(function (chip) {
      var on = chip === activeBtn;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', String(on));
    });
  }

  function renderDemo() {
    var btn = document.getElementById('demo-btn');
    var stage = document.getElementById('demo-stage');
    var live = document.getElementById('demo-live');
    var snippet = document.getElementById('demo-snippet');
    var errorEl = document.getElementById('demo-error');
    var input = document.getElementById('demo-label');
    if (!btn) return;

    var variant = DEMO_VARIANTS[demoState.variant] || DEMO_VARIANTS.red;
    var size = DEMO_SIZES[demoState.size] || DEMO_SIZES.md;
    var stateInfo = DEMO_STATES[demoState.state] || DEMO_STATES.default;
    var label = (input && input.value.trim()) || DEMO_LABELS[demoState.lang];
    var isIconOnly = demoState.icon === 'only';

    var classes = [
      'inline-flex', 'items-center', 'justify-center', 'gap-2',
      'rounded-lg', 'font-semibold', 'transition', 'gov-focus',
      isIconOnly ? size.iconCls : size.cls
    ];

    if (demoState.fullWidth && !isIconOnly) classes.push('w-full');

    if (demoState.state === 'disabled') {
      classes.push(
        'opacity-60', 'cursor-not-allowed',
        'text-ma-atlas-slate-400', 'dark:text-slate-500',
        'bg-ma-atlas-slate-100', 'dark:bg-slate-800',
        'border', 'border-ma-atlas-slate-200', 'dark:border-slate-700'
      );
    } else {
      classes.push(variant.cls);
    }

    if (demoState.state === 'hover') classes.push('fiche-hover-sim');
    if (demoState.state === 'focus') classes.push('fiche-sim-focus');
    if (demoState.state === 'active') classes.push('scale-[0.97]', 'brightness-90');
    if (demoState.state === 'loading') classes.push('opacity-85', 'cursor-wait');
    if (demoState.state === 'error') {
      classes.push('ring-2', 'ring-ma-heritage-red-500', 'ring-offset-2', 'ring-offset-white', 'dark:ring-offset-slate-900');
    }

    if (demoState.lang === 'ar') classes.push('font-arabic');
    else if (demoState.lang === 'amz') classes.push('font-tifinagh');

    btn.className = classes.join(' ');
    btn.lang = demoState.lang === 'amz' ? 'zgh' : demoState.lang;
    btn.dir = demoState.lang === 'ar' ? 'rtl' : 'ltr';
    if (stage) stage.dir = btn.dir;

    var busy = demoState.state === 'loading';
    btn.disabled = busy || demoState.state === 'disabled';

    if (busy) btn.setAttribute('aria-busy', 'true');
    else btn.removeAttribute('aria-busy');

    if (demoState.state === 'error') btn.setAttribute('aria-describedby', 'demo-error');
    else btn.removeAttribute('aria-describedby');

    if (isIconOnly) btn.setAttribute('aria-label', label);
    else btn.removeAttribute('aria-label');

    var spinnerHtml = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin shrink-0" aria-hidden="true"></i>';
    var arrowName = demoState.lang === 'ar' ? 'arrow-left' : 'arrow-right';
    var leftIconHtml = '<i data-lucide="check-circle-2" class="w-4 h-4 shrink-0" aria-hidden="true"></i>';
    var rightIconHtml = '<i data-lucide="' + arrowName + '" class="w-4 h-4 shrink-0" aria-hidden="true"></i>';
    var onlyIconHtml = '<i data-lucide="download" class="w-4 h-4 shrink-0" aria-hidden="true"></i>';

    btn.innerHTML = '';
    if (busy) {
      btn.insertAdjacentHTML('beforeend', spinnerHtml);
      if (!isIconOnly) {
        var loadingSpan = document.createElement('span');
        loadingSpan.textContent = demoState.lang === 'ar' ? 'جاري المعالجة...' : (demoState.lang === 'amz' ? 'ⴰⵙⵡⵓⵔⵉ...' : 'Traitement…');
        btn.appendChild(loadingSpan);
      }
    } else if (isIconOnly) {
      btn.insertAdjacentHTML('beforeend', onlyIconHtml);
    } else {
      if (demoState.icon === 'left') btn.insertAdjacentHTML('beforeend', leftIconHtml);
      var textSpan = document.createElement('span');
      textSpan.id = 'demo-btn-label';
      textSpan.textContent = label;
      btn.appendChild(textSpan);
      if (demoState.icon === 'right') btn.insertAdjacentHTML('beforeend', rightIconHtml);
    }

    if (errorEl) errorEl.classList.toggle('hidden', demoState.state !== 'error');

    if (live) {
      var langLabel = demoState.lang === 'ar' ? 'arabe RTL' : (demoState.lang === 'amz' ? 'amazighe Tifinagh' : 'français');
      live.textContent = 'État : ' + stateInfo.name +
        ' · variante ' + variant.name +
        ' · taille ' + size.name + ' (' + size.height + ')' +
        (demoState.fullWidth && !isIconOnly ? ' · pleine largeur' : '') +
        ' · ' + langLabel + '.';
    }

    if (snippet) {
      var extraCls = (demoState.fullWidth && !isIconOnly ? ' ds-btn--block' : '') + (isIconOnly ? ' ds-btn--icon' : '');
      var attrs = '';
      if (busy) attrs += ' aria-busy="true" disabled';
      if (demoState.state === 'disabled') attrs += ' disabled aria-disabled="true"';
      if (demoState.state === 'error') attrs += ' aria-describedby="aide-erreur"';
      if (isIconOnly) attrs += ' aria-label="' + label.replace(/"/g, '&quot;') + '"';
      if (demoState.lang === 'ar') attrs += ' dir="rtl" lang="ar"';
      var innerCode = isIconOnly
        ? '\n  <i data-lucide="download" aria-hidden="true"></i>\n'
        : (busy ? '\n  <span class="ds-btn__spinner" aria-hidden="true"></span>\n  Traitement…\n' : label);
      snippet.textContent = '<button type="button" class="' + variant.code + ' ' + size.code + extraCls + '"' + attrs + '>' + innerCode + '</button>';
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function initDemo() {
    document.querySelectorAll('[data-demo-variant]').forEach(function (b) {
      b.addEventListener('click', function () {
        selectChip('variant', b);
        demoState.variant = b.getAttribute('data-demo-variant');
        renderDemo();
      });
    });

    document.querySelectorAll('[data-demo-size]').forEach(function (b) {
      b.addEventListener('click', function () {
        selectChip('size', b);
        demoState.size = b.getAttribute('data-demo-size');
        renderDemo();
      });
    });

    document.querySelectorAll('[data-demo-state]').forEach(function (b) {
      b.addEventListener('click', function () {
        selectChip('state', b);
        demoState.state = b.getAttribute('data-demo-state');
        renderDemo();
      });
    });

    document.querySelectorAll('[data-demo-icon]').forEach(function (b) {
      b.addEventListener('click', function () {
        selectChip('icon', b);
        demoState.icon = b.getAttribute('data-demo-icon');
        renderDemo();
      });
    });

    var variantSelect = document.getElementById('demo-variant-select');
    if (variantSelect) {
      variantSelect.addEventListener('change', function () {
        demoState.variant = variantSelect.value;
        renderDemo();
      });
    }

    var sizeSelect = document.getElementById('demo-size-select');
    if (sizeSelect) {
      sizeSelect.addEventListener('change', function () {
        demoState.size = sizeSelect.value;
        renderDemo();
      });
    }

    var stateSelect = document.getElementById('demo-state-select');
    if (stateSelect) {
      stateSelect.addEventListener('change', function () {
        demoState.state = stateSelect.value;
        renderDemo();
      });
    }

    var iconSelect = document.getElementById('demo-icon-select');
    if (iconSelect) {
      iconSelect.addEventListener('change', function () {
        demoState.icon = iconSelect.value;
        renderDemo();
      });
    }

    var langSelect = document.getElementById('demo-lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', function () {
        demoState.lang = langSelect.value;
        var input = document.getElementById('demo-label');
        if (input) input.value = DEMO_LABELS[demoState.lang] || DEMO_LABELS.fr;
        renderDemo();
      });
    }

    document.querySelectorAll('[data-demo-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        selectChip('lang', b);
        demoState.lang = b.getAttribute('data-demo-lang');
        var input = document.getElementById('demo-label');
        if (input) input.value = DEMO_LABELS[demoState.lang] || DEMO_LABELS.fr;
        renderDemo();
      });
    });

    var fullWidthToggle = document.getElementById('demo-fullwidth');
    if (fullWidthToggle) {
      fullWidthToggle.addEventListener('change', function () {
        demoState.fullWidth = !!fullWidthToggle.checked;
        renderDemo();
      });
    }

    var labelInput = document.getElementById('demo-label');
    if (labelInput) {
      labelInput.addEventListener('input', renderDemo);
    }

    var copySnippetBtn = document.getElementById('demo-copy-snippet');
    if (copySnippetBtn) {
      copySnippetBtn.addEventListener('click', function () {
        var snippet = document.getElementById('demo-snippet');
        if (!snippet || !navigator.clipboard) return;
        navigator.clipboard.writeText(snippet.textContent || '').then(function () {
          showToast('Extrait HTML du bouton copié', 'success');
        }).catch(function () {
          showToast('Copie impossible manuellement', 'error');
        });
      });
    }

    renderDemo();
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
    initDemo();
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
    });
  });
})();
