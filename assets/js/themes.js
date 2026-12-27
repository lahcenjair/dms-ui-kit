/* ==========================================================================
   DSM Maroc — Palette de couleur active & mode clair/sombre
   --------------------------------------------------------------------------
   - Couleur : stockée dans localStorage (clé portfolio-color-theme) et
     appliquée uniquement sur <html data-color="...">. Le CSS de colors.css
     recalcule toute la palette active à partir de cet attribut.
   - Aucun changement de classe sur les éléments de la page lors du choix :
     seuls les attributs d'état ARIA du menu sont synchronisés.
   - Mode clair/sombre : restauré tôt depuis localStorage (clé portfolio-theme)
     sur <html data-theme="light|dark"> et synchronisé avec les icônes/libellés.
   - Indépendant des scripts de page (site.js, index-*.js, ui-kit-*.js).
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio-color-theme';
  var MODE_STORAGE_KEY = 'portfolio-theme';
  var DEFAULT_THEME = 'royal-green';
  var THEMES = ['royal-green', 'heritage-red', 'sahara-gold', 'ocean-blue', 'atlas-slate'];
  var LABELS = {
    'royal-green': 'Vert Souverain',
    'heritage-red': 'Rouge Institutionnel',
    'sahara-gold': 'Or Royal Saharien',
    'ocean-blue': 'Bleu Océan Atlantique',
    'atlas-slate': 'Ardoise de l\'Atlas'
  };

  function normalize(theme) {
    if (theme === 'green') theme = 'royal-green';
    return THEMES.indexOf(theme) !== -1 ? theme : DEFAULT_THEME;
  }

  function normalizeMode(mode) {
    return mode === 'dark' ? 'dark' : 'light';
  }

  function readStored() {
    try {
      return normalize(localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME);
    } catch (_) {
      return DEFAULT_THEME;
    }
  }

  function readStoredMode() {
    try {
      return normalizeMode(localStorage.getItem(MODE_STORAGE_KEY));
    } catch (_) {
      return 'light';
    }
  }

  function persist(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (_) {}
  }

  function updateUI(theme) {
    // Synchronisation d'état uniquement (aucune classe modifiée sur la page).
    document.querySelectorAll('[data-theme-option]').forEach(function (opt) {
      opt.setAttribute('aria-selected', String(opt.getAttribute('data-theme-option') === theme));
    });
    var trigger = document.getElementById('header-color-btn') || document.querySelector('[data-theme-toggle]');
    if (trigger) {
      var text = 'Couleur principale : ' + (LABELS[theme] || '');
      trigger.setAttribute('title', text);
      trigger.setAttribute('aria-label', 'Palette institutionnelle : ' + (LABELS[theme] || ''));
    }
  }

  function apply(theme, shouldPersist) {
    theme = normalize(theme);
    // Seul <html> est modifié : colors.css propage la couleur active.
    document.documentElement.setAttribute('data-color', theme);
    if (shouldPersist) persist(theme);
    updateUI(theme);
    return theme;
  }

  function applyMode(mode) {
    mode = normalizeMode(mode);
    var html = document.documentElement;
    html.setAttribute('data-theme', mode);
    var isDark = mode === 'dark';
    var moon = document.getElementById('theme-icon-moon');
    var sun = document.getElementById('theme-icon-sun');
    var label = document.getElementById('theme-label');
    if (moon) moon.classList.toggle('hidden', isDark);
    if (sun) sun.classList.toggle('hidden', !isDark);
    if (label) label.textContent = isDark ? 'Mode Clair' : 'Mode Sombre';
    return mode;
  }

  // Application précoce (avant le rendu du body) : couleur + mode clair/sombre.
  var current = readStored();
  var currentMode = readStoredMode();
  document.documentElement.setAttribute('data-color', current);
  document.documentElement.setAttribute('data-theme', currentMode);

  function closeMenu() {
    var panel = document.getElementById('header-color-panel');
    var trigger = document.getElementById('header-color-btn') || document.querySelector('[data-theme-toggle]');
    if (panel && !panel.classList.contains('hidden')) panel.classList.add('hidden');
    if (trigger && trigger.getAttribute('aria-expanded') !== 'false') trigger.setAttribute('aria-expanded', 'false');
  }

  function init() {
    var html = document.documentElement;
    updateUI(html.getAttribute('data-color') || current);
    applyMode(html.getAttribute('data-theme') || currentMode);

    var trigger = document.getElementById('header-color-btn') || document.querySelector('[data-theme-toggle]');
    var panel = document.getElementById('header-color-panel');
    if (!trigger || !panel) return;

    // Ouverture/fermeture et fermeture des autres menus : gérées par
    // toggleHeaderDropdown() / closeAllHeaderDropdowns() dans site.js.
    document.querySelectorAll('[data-theme-option]').forEach(function (opt) {
      opt.addEventListener('click', function (event) {
        event.stopPropagation();
        var theme = apply(opt.getAttribute('data-theme-option'), true);
        if (typeof window.closeAllHeaderDropdowns === 'function') window.closeAllHeaderDropdowns();
        else closeMenu();
        trigger.focus();
        if (typeof window.showToast === 'function') {
          window.showToast('Couleur principale : ' + (LABELS[theme] || theme), 'info');
        }
      });
    });
  }

  window.DSMColorTheme = {
    list: THEMES.slice(),
    labels: LABELS,
    get: function () { return normalize(document.documentElement.getAttribute('data-color')); },
    set: function (theme) { return apply(theme, true); }
  };

  // Synchronisation entre onglets.
  window.addEventListener('storage', function (event) {
    if (event.key === STORAGE_KEY) apply(normalize(event.newValue), false);
    if (event.key === MODE_STORAGE_KEY) applyMode(event.newValue);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
