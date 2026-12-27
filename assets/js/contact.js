/* ==========================================================================
   CONTACT.JS — Page Contact dédiée (DSM Maroc · ADD)
   ========================================================================== */
(function () {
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
    }, 2800);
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
    var form = document.getElementById('contact-page-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameVal = (document.getElementById('contact-name')?.value || '').trim();
      var orgVal = (document.getElementById('contact-org')?.value || '').trim();
      var emailVal = (document.getElementById('contact-email')?.value || '').trim();
      var phoneVal = (document.getElementById('contact-phone')?.value || '').trim();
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
        var phoneInfo = phoneVal ? ' · Tél. ' + phoneVal : '';
        summary.textContent = 'Votre message concernant « ' + topicVal + ' » (' + orgVal + phoneInfo + ') a bien été préparé pour l\'équipe Design System de l\'Agence de Développement du Digital (ADD).';
      }
      if (feedback) {
        feedback.classList.remove('hidden');
        feedback.focus();
      }
      form.reset();
      showToast('Demande enregistrée avec succès', 'success');
    });
  }

  window.filterComponents = function (query) {
    var q = String(query || '').toLowerCase().trim();
    var cards = Array.from(document.querySelectorAll('.contact-searchable'));
    cards.forEach(function (card) {
      var text = ((card.getAttribute('data-keywords') || '') + ' ' + card.textContent).toLowerCase();
      card.classList.toggle('hidden', !!q && !text.includes(q));
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    restoreThemePreference();
    initAlertTicker();
    initLangButtons();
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
