/* ==========================================================================
   FAQ.JS — Page Questions fréquentes (DSM Maroc · ADD)
   ========================================================================== */
(function () {
  var currentCat = 'all';
  var currentQuery = '';

  function showToast(message, type) {
    var container = document.getElementById('toast-container');
    if (!container) return;
    var toast = document.createElement('div');
    var styles = {
      success: 'bg-ma-royal-green-800 border-ma-royal-green-600 text-white',
      info: 'bg-ma-atlas-slate-900 border-ma-ocean-blue-500 text-white',
      error: 'bg-ma-heritage-red-700 border-ma-heritage-red-500 text-white'
    };
    toast.className = 'pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-semibold transition-all duration-300 ' + (styles[type] || styles.info);
    toast.innerHTML = '<span class="w-2 h-2 rounded-full bg-ma-sahara-gold-400"></span><span>' + message + '</span>';
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      setTimeout(function () { toast.remove(); }, 300);
    }, 2600);
  }

  function applyTheme(mode) {
    var htmlEl = document.documentElement;
    htmlEl.setAttribute('data-theme', mode === 'dark' ? 'dark' : 'light');

    var moon = document.getElementById('theme-icon-moon');
    var sun = document.getElementById('theme-icon-sun');
    var label = document.getElementById('theme-label');
    if (moon) moon.classList.toggle('hidden', mode !== 'dark');
    if (sun) sun.classList.toggle('hidden', mode === 'dark');
    if (label) label.textContent = mode === 'dark' ? 'Mode Clair' : 'Mode Sombre';
  }

  window.toggleDarkMode = function () {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var next = isDark ? 'light' : 'dark';
    applyTheme(next);
    showToast(next === 'dark' ? 'Thème Sombre activé' : 'Thème Clair activé', 'info');
    try { localStorage.setItem('portfolio-theme', next); } catch (_) {}
  };

  function restoreThemePreference() {
    var htmlEl = document.documentElement;
    try {
      var saved = localStorage.getItem('portfolio-theme');
      if (saved === 'dark' || saved === 'light') {
        applyTheme(saved);
        return;
      }
    } catch (_) {}
    applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  }

  function initLangButtons() {
    var btns = Array.from(document.querySelectorAll('.lang-btn'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) {
          b.classList.remove('bg-white', 'text-ma-royal-green-800');
          b.classList.add('text-white/75');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('bg-white', 'text-ma-royal-green-800');
        btn.classList.remove('text-white/75');
        btn.setAttribute('aria-pressed', 'true');
        var desktopSpan = btn.querySelector('.hidden');
        var label = (desktopSpan ? desktopSpan.textContent : btn.textContent).trim();
        var isAr = label.indexOf('العربية') !== -1;
        document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', isAr ? 'ar' : (label.indexOf('ⵜⴰⵎⴰⵣⵉⵖⵜ') !== -1 ? 'zgh' : 'fr'));
        showToast('Langue sélectionnée : ' + label, 'info');
      });
    });
  }

  function initAlertTicker() {
    var ticker = document.getElementById('alert-ticker');
    var rot = document.getElementById('alert-rotator');
    if (!ticker || !rot) return;
    var ALERT_COUNT = 5;
    var ALERT_STEPS = ALERT_COUNT + 1;
    var pos = 0;
    var timer = null;

    function render() {
      var step = +(100 / ALERT_STEPS).toFixed(4);
      rot.style.transform = 'translateY(-' + (pos * step) + '%)';
    }

    function advance() {
      pos += 1;
      render();
      if (pos >= ALERT_COUNT) {
        setTimeout(function () {
          pos = 0;
          var prev = rot.style.transition;
          rot.style.transition = 'none';
          render();
          void rot.offsetHeight;
          rot.style.transition = prev;
        }, 700);
      }
    }

    function start() {
      stop();
      timer = setInterval(advance, 4000);
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    ticker.addEventListener('mouseenter', stop);
    ticker.addEventListener('mouseleave', start);
    render();
    start();
  }

  function applyFaqFilters() {
    var sections = Array.from(document.querySelectorAll('.faq-category-section'));
    var totalVisible = 0;

    sections.forEach(function (sec) {
      var secCat = sec.getAttribute('data-faq-cat');
      var catMatch = currentCat === 'all' || secCat === currentCat;
      var items = Array.from(sec.querySelectorAll('.faq-item'));
      var visibleInSec = 0;

      items.forEach(function (item) {
        var text = ((item.getAttribute('data-keywords') || '') + ' ' + item.textContent).toLowerCase();
        var qMatch = !currentQuery || text.includes(currentQuery);
        var show = catMatch && qMatch;
        item.classList.toggle('hidden', !show);
        if (show && currentQuery) item.setAttribute('open', '');
        if (show) {
          visibleInSec += 1;
          totalVisible += 1;
        }
      });

      sec.classList.toggle('hidden', visibleInSec === 0);
    });

    var countEl = document.getElementById('faq-visible-count');
    if (countEl) countEl.textContent = String(totalVisible);

    var emptyState = document.getElementById('faq-empty-state');
    if (emptyState) emptyState.classList.toggle('hidden', totalVisible > 0);
  }

  window.selectFaqCategory = function (cat) {
    currentCat = cat || 'all';
    document.querySelectorAll('.faq-cat-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-faq-btn') === currentCat;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.className = active
        ? 'faq-cat-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-ma-atlas-slate-900 dark:bg-ma-sahara-gold-500 text-white dark:text-slate-950 transition gov-focus'
        : 'faq-cat-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 text-ma-atlas-slate-700 dark:text-slate-300 hover:border-ma-theme-700 transition gov-focus';
    });
    applyFaqFilters();
  };

  window.filterComponents = function (query) {
    currentQuery = String(query || '').toLowerCase().trim();
    var headerInput = document.getElementById('component-search');
    var inlineInput = document.getElementById('faq-inline-search');
    if (headerInput && headerInput.value !== query) headerInput.value = query || '';
    if (inlineInput && inlineInput.value !== query) inlineInput.value = query || '';
    applyFaqFilters();
  };

  window.resetFaqFilters = function () {
    currentQuery = '';
    var headerInput = document.getElementById('component-search');
    var inlineInput = document.getElementById('faq-inline-search');
    if (headerInput) headerInput.value = '';
    if (inlineInput) inlineInput.value = '';
    window.selectFaqCategory('all');
  };

  window.toggleAllFaq = function (expand) {
    document.querySelectorAll('.faq-item').forEach(function (det) {
      if (expand) det.setAttribute('open', '');
      else det.removeAttribute('open');
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    restoreThemePreference();
    initAlertTicker();
    initLangButtons();
    applyFaqFilters();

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
