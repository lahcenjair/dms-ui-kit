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
    }, 2800);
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
  // 3. CONTRIBUTION : MODÈLES INTERACTIFS
  // ==========================================
  var contribTemplates = {
    component: {
      title: 'Proposition de nouveau composant ou gabarit',
      checklist: [
        'Besoin identifié sur au moins 2 services publics ou démarches',
        'Vérification de non-redondance dans le catalogue des 76+ composants et modèles',
        'Maquette Figma conforme aux tokens Light / Dark & support RTL',
        'Spécifications clavier, focus (.gov-focus) et attributs ARIA'
      ],
      template: '[PROPOSITION COMPOSANT] Nom du composant\n\n1. Administration / Porteur :\n2. Contexte d\'usage (quel téléservice ?) :\n3. Pourquoi les composants existants ne suffisent pas :\n4. Exigences multilingues (FR / AR RTL / Amazighe) :\n5. Critères d\'accessibilité (clavier, ARIA, contraste) :'
    },
    bug: {
      title: 'Signalement d\'anomalie visuelle ou d\'accessibilité',
      checklist: [
        'Indiquer le composant concerné (ex. 3.10 OTP ou 6.3 Accordéon)',
        'Préciser navigateur, système, mode Clair/Sombre et langue (LTR/RTL)',
        'Décrire le comportement constaté vs attendu',
        'Joindre si possible une capture ou un extrait HTML'
      ],
      template: '[ANOMALIE] Composant / Page concernée\n\n1. Version du DSM : v2.1\n2. Environnement (Navigateur / OS / Lecteur d\'écran) :\n3. Langue & Thème (FR/AR, Clair/Sombre) :\n4. Étapes pour reproduire :\n5. Résultat attendu :'
    },
    docs: {
      title: 'Amélioration de documentation ou traduction',
      checklist: [
        'Préciser la rubrique (Prise en main, Fondamentaux, Composants, Accessibilité)',
        'Fournir la formulation proposée (FR, AR ou Amazighe Tifinagh)',
        'Vérifier la cohérence terminologique avec le glossaire ADD'
      ],
      template: '[DOCUMENTATION / TRADUCTION] Section concernée\n\n1. Page & ancre :\n2. Langue(s) concernée(s) :\n3. Texte actuel :\n4. Amélioration proposée :'
    }
  };

  function selectContribType(key, moveFocus) {
    var data = contribTemplates[key] || contribTemplates.component;
    var tabs = Array.from(document.querySelectorAll('[data-contrib-tab]'));
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-contrib-tab') === key;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
      tab.classList.toggle('bg-ma-royal-green-700', active);
      tab.classList.toggle('text-white', active);
      tab.classList.toggle('border-ma-royal-green-700', active);
      tab.classList.toggle('bg-white', !active);
      tab.classList.toggle('dark:bg-slate-900', !active);
      tab.classList.toggle('text-ma-atlas-slate-700', !active);
      tab.classList.toggle('dark:text-slate-300', !active);
      tab.classList.toggle('border-ma-atlas-slate-200', !active);
      tab.classList.toggle('dark:border-slate-700', !active);
      if (active && moveFocus) tab.focus();
    });

    var titleEl = document.getElementById('contrib-tpl-title');
    var listEl = document.getElementById('contrib-tpl-checklist');
    var preEl = document.getElementById('contrib-tpl-code');
    if (titleEl) titleEl.textContent = data.title;
    if (listEl) {
      listEl.innerHTML = '';
      data.checklist.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'flex items-start gap-2 text-xs text-ma-atlas-slate-600 dark:text-slate-300';
        li.innerHTML = '<span class="mt-1 w-1.5 h-1.5 rounded-full bg-ma-royal-green-600 shrink-0" aria-hidden="true"></span><span></span>';
        li.querySelector('span:last-child').textContent = item;
        listEl.appendChild(li);
      });
    }
    if (preEl) preEl.textContent = data.template;
  }

  function initContribTabs() {
    var tablist = document.getElementById('contrib-tablist');
    if (!tablist) return;
    var tabs = Array.from(tablist.querySelectorAll('[data-contrib-tab]'));

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        selectContribType(tab.getAttribute('data-contrib-tab'), false);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          selectContribType(tabs[next].getAttribute('data-contrib-tab'), true);
        }
      });
    });

    var copyBtn = document.getElementById('contrib-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var preEl = document.getElementById('contrib-tpl-code');
        if (!preEl) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(preEl.textContent || '').then(function () {
            showToast('Modèle de contribution copié', 'success');
          }).catch(function () {
            showToast('Copie manuelle requise', 'info');
          });
        }
      });
    }

    selectContribType('component', false);
  }

  // ==========================================
  // 4. FORMULAIRE DE CONTACT ACCESSIBLE
  // ==========================================
  function setFieldError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(errorId);
    if (!input || !err) return;
    var hasErr = !!message;
    input.setAttribute('aria-invalid', hasErr ? 'true' : 'false');
    input.classList.toggle('border-ma-heritage-red-600', hasErr);
    input.classList.toggle('border-ma-atlas-slate-300', !hasErr);
    input.classList.toggle('dark:border-slate-700', !hasErr);
    err.textContent = message || '';
    err.classList.toggle('hidden', !hasErr);
  }

  function initContactForm() {
    var form = document.getElementById('about-contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameVal = (document.getElementById('contact-name')?.value || '').trim();
      var orgVal = (document.getElementById('contact-org')?.value || '').trim();
      var emailVal = (document.getElementById('contact-email')?.value || '').trim();
      var topicVal = (document.getElementById('contact-topic')?.value || '').trim();
      var msgVal = (document.getElementById('contact-message')?.value || '').trim();

      var valid = true;
      var firstInvalid = null;

      if (nameVal.length < 2) {
        setFieldError('contact-name', 'err-contact-name', 'Veuillez saisir votre nom complet (au moins 2 caractères).');
        valid = false;
        firstInvalid = firstInvalid || document.getElementById('contact-name');
      } else {
        setFieldError('contact-name', 'err-contact-name', '');
      }

      if (orgVal.length < 2) {
        setFieldError('contact-org', 'err-contact-org', 'Veuillez préciser votre administration, collectivité ou organisme.');
        valid = false;
        firstInvalid = firstInvalid || document.getElementById('contact-org');
      } else {
        setFieldError('contact-org', 'err-contact-org', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError('contact-email', 'err-contact-email', 'Veuillez saisir une adresse e-mail valide (ex. prenom.nom@organisme.gov.ma).');
        valid = false;
        firstInvalid = firstInvalid || document.getElementById('contact-email');
      } else {
        setFieldError('contact-email', 'err-contact-email', '');
      }

      if (msgVal.length < 10) {
        setFieldError('contact-message', 'err-contact-message', 'Veuillez détailler votre demande en au moins 10 caractères.');
        valid = false;
        firstInvalid = firstInvalid || document.getElementById('contact-message');
      } else {
        setFieldError('contact-message', 'err-contact-message', '');
      }

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        showToast('Veuillez corriger les champs signalés', 'error');
        return;
      }

      var feedback = document.getElementById('contact-success-banner');
      var summary = document.getElementById('contact-success-summary');
      if (summary) {
        summary.textContent = 'Votre message concernant « ' + topicVal + ' » (' + orgVal + ') a bien été préparé pour l\'équipe Design System de l\'Agence de Développement du Digital (ADD).';
      }
      if (feedback) {
        feedback.classList.remove('hidden');
        feedback.focus();
      }
      form.reset();
      showToast('Demande enregistrée avec succès', 'success');
    });
  }

  // ==========================================
  // 5. RECHERCHE SUR LA PAGE À PROPOS
  // ==========================================
  window.filterComponents = function (query) {
    var q = String(query || '').toLowerCase().trim();
    var cards = Array.from(document.querySelectorAll('.about-searchable'));
    cards.forEach(function (card) {
      var text = ((card.getAttribute('data-keywords') || '') + ' ' + card.textContent).toLowerCase();
      card.classList.toggle('hidden', !!q && !text.includes(q));
    });

    var banner = document.getElementById('about-search-status');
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

  window.clearAboutSearch = function () {
    var input = document.getElementById('component-search');
    if (input) input.value = '';
    window.filterComponents('');
  };

  // ==========================================
  // 6. INITIALISATION
  // ==========================================
  document.addEventListener('DOMContentLoaded', function () {
    restoreThemePreference();
    initAlertTicker();
    initLangButtons();
    initContribTabs();
    initContactForm();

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
