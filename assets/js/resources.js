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

  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(msg || 'Copié dans le presse-papiers', 'success');
      }).catch(function () {
        showToast('Copie manuelle requise', 'info');
      });
    }
  }

  // ==========================================
  // 3. TÉLÉCHARGEMENT TOKENS JSON & SPEC FIGMA
  // ==========================================
  // Résout une variable CSS de colors.css/themes.css en hexadécimal calculé.
  // Les jetons exportés restent ainsi synchronisés avec la source unique CSS.
  function cssColorHex(varName) {
    var probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;color:var(' + varName + ')';
    document.body.appendChild(probe);
    var computed = getComputedStyle(probe).color;
    probe.remove();
    var canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return computed;
    ctx.fillStyle = computed;
    ctx.fillRect(0, 0, 1, 1);
    var data = ctx.getImageData(0, 0, 1, 1).data;
    return '#' + [data[0], data[1], data[2]].map(function (v) {
      return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    }).join('').toUpperCase();
  }

  function buildTokensJson() {
    return {
      $schema: 'https://tr.designtokens.org/format/',
      meta: {
        name: 'Design System des services publics marocains',
        version: '2.1.0',
        maintainer: 'Agence de Développement du Digital (ADD - Maroc)'
      },
      color: {
        brand: {
          redPrimary: { $value: cssColorHex('--ma-heritage-red'), $type: 'color' },
          redHover: { $value: cssColorHex('--ma-heritage-red-700'), $type: 'color' },
          greenSovereign: { $value: cssColorHex('--ma-royal-green'), $type: 'color' },
          greenHover: { $value: cssColorHex('--ma-royal-green-800'), $type: 'color' },
          goldRoyal: { $value: cssColorHex('--ma-sahara-gold'), $type: 'color' },
          goldDark: { $value: cssColorHex('--ma-sahara-gold-700'), $type: 'color' },
          oceanAtlantic: { $value: cssColorHex('--ma-ocean-blue'), $type: 'color' }
        },
        neutral: {
          bgPageLight: { $value: cssColorHex('--ma-atlas-slate-50'), $type: 'color' },
          bgSurfaceLight: { $value: cssColorHex('--ma-white'), $type: 'color' },
          textPrimaryLight: { $value: cssColorHex('--ma-atlas-slate-900'), $type: 'color' },
          bgPageDark: { $value: cssColorHex('--ma-atlas-slate-950'), $type: 'color' },
          bgSurfaceDark: { $value: cssColorHex('--ma-atlas-slate-900'), $type: 'color' },
          textPrimaryDark: { $value: cssColorHex('--ma-atlas-slate-50'), $type: 'color' }
        }
      },
      typography: {
        latin: 'Plus Jakarta Sans',
        arabic: 'Cairo, Noto Kufi Arabic',
        tifinagh: 'Noto Sans Tifinagh',
        mono: 'JetBrains Mono'
      },
      radius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        full: '9999px'
      }
    };
  }

  // Minimal CRC32 + Store-only ZIP builder (zero external dependencies)
  function buildZipBlob(entries) {
    var crcTable = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      crcTable[n] = c >>> 0;
    }
    function crc32(bytes) {
      var crc = 0xFFFFFFFF;
      for (var i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
      return (crc ^ 0xFFFFFFFF) >>> 0;
    }
    var encoder = new TextEncoder();
    var localParts = [];
    var centralParts = [];
    var offset = 0;

    entries.forEach(function (entry) {
      var nameBytes = encoder.encode(entry.name);
      var dataBytes = typeof entry.content === 'string' ? encoder.encode(entry.content) : entry.content;
      var crc = crc32(dataBytes);

      var lh = new ArrayBuffer(30 + nameBytes.length);
      var lv = new DataView(lh);
      lv.setUint32(0, 0x04034B50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      new Uint8Array(lh, 30).set(nameBytes);
      localParts.push(new Uint8Array(lh), dataBytes);

      var ch = new ArrayBuffer(46 + nameBytes.length);
      var cv = new DataView(ch);
      cv.setUint32(0, 0x02014B50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      new Uint8Array(ch, 46).set(nameBytes);
      centralParts.push(new Uint8Array(ch));

      offset += 30 + nameBytes.length + dataBytes.length;
    });

    var centralSize = centralParts.reduce(function (s, p) { return s + p.length; }, 0);
    var eocd = new ArrayBuffer(22);
    var ev = new DataView(eocd);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob(localParts.concat(centralParts, [new Uint8Array(eocd)]), { type: 'application/zip' });
  }

  function downloadIntegratorPack() {
    var files = [
      { path: 'assets/css/colors.css', out: 'pack-integrateur-dsm-v2.1/css/colors.css' },
      { path: 'assets/css/themes.css', out: 'pack-integrateur-dsm-v2.1/css/themes.css' },
      { path: 'assets/css/tokens.css', out: 'pack-integrateur-dsm-v2.1/css/tokens.css' },
      { path: 'assets/css/base.css', out: 'pack-integrateur-dsm-v2.1/css/base.css' },
      { path: 'assets/css/icons.css', out: 'pack-integrateur-dsm-v2.1/css/icons.css' },
      { path: 'assets/js/tailwind-config.js', out: 'pack-integrateur-dsm-v2.1/js/tailwind-config.js' },
      { path: 'assets/js/themes.js', out: 'pack-integrateur-dsm-v2.1/js/themes.js' }
    ];

    Promise.all(files.map(function (f) {
      return fetch(f.path).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }).then(function (text) {
        return { name: f.out, content: text };
      }).catch(function () {
        return { name: f.out, content: '/* Voir ' + f.path + ' sur le portail DSM v2.1 */\n' };
      });
    })).then(function (fetched) {
      var readme = [
        'Design System des services publics marocains (DSM v2.1)',
        'Pack Integrateur Front-end — 76+ elements (6 fondations, 54 composants, 16 modeles)',
        '=========================================================================',
        '',
        'Contenu du pack :',
        '- css/colors.css          : 5 palettes dynamiques + couleur active --ma-theme-*',
        '- css/themes.css          : Tokens neutres clair/sombre + surcharges data-theme=dark',
        '- css/tokens.css          : Composants, contrastes renforces, focus (.gov-focus)',
        '- css/base.css            : Base canonique (scroll, body, contraste renforce, ancres)',
        '- css/icons.css           : Classes utilitaires .ico-*',
        '- js/tailwind-config.js   : Extension Tailwind DSM (variables CSS dynamiques)',
        '- js/themes.js            : Restauration couleur active + mode clair/sombre',
        '- tokens/dsm-tokens.json  : Tokens W3C Design Tokens Format',
        '',
        'Demarrage rapide :',
        '1. Incluez colors.css, themes.css, tokens.css, base.css, icons.css, tailwind-config.js et themes.js.',
        '2. Consultez getting-started.html et components.html (54 composants) + page-templates.html (16 modeles).'
      ].join('\n');

      var entries = fetched.concat([
        { name: 'pack-integrateur-dsm-v2.1/tokens/dsm-maroc-tokens-v2.1.json', content: JSON.stringify(buildTokensJson(), null, 2) },
        { name: 'pack-integrateur-dsm-v2.1/README.txt', content: readme }
      ]);

      var zipBlob = buildZipBlob(entries);
      var url = URL.createObjectURL(zipBlob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'dsm-maroc-pack-integrateur-v2.1.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Pack Intégrateur (dsm-maroc-pack-integrateur-v2.1.zip) téléchargé', 'success');
    });
  }
  window.downloadIntegratorPack = downloadIntegratorPack;

  function initTokenDownloads() {
    var dlBtn = document.getElementById('download-tokens-json');
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        var blob = new Blob([JSON.stringify(buildTokensJson(), null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'dsm-maroc-tokens-v2.1.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Fichier dsm-maroc-tokens-v2.1.json téléchargé', 'success');
      });
    }

    var packBtn = document.getElementById('download-integrator-pack');
    if (packBtn) {
      packBtn.addEventListener('click', downloadIntegratorPack);
    }

    var cpBtn = document.getElementById('copy-tokens-json');
    if (cpBtn) {
      cpBtn.addEventListener('click', function () {
        copyText(JSON.stringify(buildTokensJson(), null, 2), 'Tokens JSON copiés dans le presse-papiers');
      });
    }

    document.querySelectorAll('[data-copy-value]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy-value');
        if (val) copyText(val, 'Copié : ' + val);
      });
    });
  }

  // ==========================================
  // 4. FILTRE DES ICÔNES DU KIT
  // ==========================================
  function initIconFilter() {
    var input = document.getElementById('icon-gallery-search');
    if (!input) return;
    input.addEventListener('input', function () {
      var q = input.value.toLowerCase().trim();
      var visible = 0;
      document.querySelectorAll('.res-icon-card').forEach(function (card) {
        var name = (card.getAttribute('data-icon-name') || '').toLowerCase();
        var match = !q || name.includes(q);
        card.classList.toggle('hidden', !match);
        if (match) visible++;
      });
      var empty = document.getElementById('icon-gallery-empty');
      if (empty) empty.classList.toggle('hidden', visible > 0);
    });
  }

  // ==========================================
  // 5. PLAYGROUND INTERACTIF EN DIRECT
  // ==========================================
  var PG_VARIANTS = {
    green: {
      btn: 'bg-ma-royal-green-700 hover:bg-ma-royal-green-800 text-white',
      alert: 'bg-ma-royal-green-50 border-ma-royal-green-700 text-ma-royal-green-800',
      badge: 'bg-ma-royal-green-50 border-ma-royal-green-200 text-ma-royal-green-800',
      accent: 'border-t-4 border-t-ma-royal-green-700',
      ring: 'focus:border-ma-royal-green-700'
    },
    red: {
      btn: 'bg-ma-heritage-red-600 hover:bg-ma-heritage-red-700 text-white',
      alert: 'bg-ma-heritage-red-50 border-ma-heritage-red-600 text-ma-heritage-red-700',
      badge: 'bg-ma-heritage-red-50 border-ma-heritage-red-200 text-ma-heritage-red-700',
      accent: 'border-t-4 border-t-ma-heritage-red-600',
      ring: 'focus:border-ma-heritage-red-600'
    },
    gold: {
      btn: 'bg-ma-sahara-gold-500 hover:bg-ma-sahara-gold-700 text-slate-950',
      alert: 'bg-ma-sahara-gold-50 border-ma-sahara-gold-500 text-ma-sahara-gold-700',
      badge: 'bg-ma-sahara-gold-50 border-ma-sahara-gold-300 text-ma-sahara-gold-700',
      accent: 'border-t-4 border-t-ma-sahara-gold-500',
      ring: 'focus:border-ma-sahara-gold-500'
    },
    ocean: {
      btn: 'bg-ma-ocean-blue-700 hover:bg-ma-ocean-blue-800 text-white',
      alert: 'bg-ma-ocean-blue-50 border-ma-ocean-blue-700 text-ma-ocean-blue-800',
      badge: 'bg-ma-ocean-blue-50 border-ma-ocean-blue-200 text-ma-ocean-blue-700',
      accent: 'border-t-4 border-t-ma-ocean-blue-700',
      ring: 'focus:border-ma-ocean-blue-700'
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initPlayground() {
    var compSelect = document.getElementById('pg-component');
    var variantSelect = document.getElementById('pg-variant');
    var labelInput = document.getElementById('pg-label');
    var dirToggle = document.getElementById('pg-dir');
    var themeToggle = document.getElementById('pg-theme');
    var stage = document.getElementById('pg-stage');
    var preview = document.getElementById('pg-preview');
    var codeEl = document.getElementById('pg-code');
    var copyBtn = document.getElementById('pg-copy-code');
    if (!compSelect || !preview || !codeEl || !stage) return;

    var DEFAULT_TEXTS = {
      button: { fr: 'Déposer ma demande en ligne', ar: 'إيداع الطلب عبر الإنترنت' },
      alert: { fr: 'Votre dossier CNIE a bien été transmis au centre concerné.', ar: 'تم إرسال ملف البطاقة الوطنية بنجاح إلى المركز المعني.' },
      input: { fr: 'Numéro de référence administrative', ar: 'رقم المرجع الإداري' },
      card: { fr: 'Demande de passeport biométrique', ar: 'طلب جواز السفر البيومتري' },
      badge: { fr: 'Service actif · 24h/24', ar: 'خدمة متاحة 24/24' }
    };

    function renderPlayground() {
      var comp = compSelect.value;
      var variant = variantSelect ? variantSelect.value : 'green';
      var dir = dirToggle ? dirToggle.value : 'ltr';
      var theme = themeToggle ? themeToggle.value : 'light';
      var isRtl = dir === 'rtl';
      var isDark = theme === 'dark';
      var v = PG_VARIANTS[variant] || PG_VARIANTS.green;

      var customText = labelInput ? labelInput.value.trim() : '';
      var fallback = DEFAULT_TEXTS[comp] ? (isRtl ? DEFAULT_TEXTS[comp].ar : DEFAULT_TEXTS[comp].fr) : 'Composant DSM';
      var text = customText || fallback;
      var safeText = escapeHtml(text);

      stage.setAttribute('dir', dir);
      stage.setAttribute('lang', isRtl ? 'ar' : 'fr');
      stage.className = 'rounded-xl border p-6 sm:p-8 min-h-[210px] flex items-center justify-center transition-colors ' + (
        isDark
          ? 'bg-slate-950 border-slate-700 text-white'
          : 'bg-slate-50 border-ma-atlas-slate-200 text-slate-900'
      );

      var html = '';
      if (comp === 'button') {
        html = '<button type="button" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold shadow-sm transition gov-focus ' + v.btn + '">\n  <span>' + safeText + '</span>\n</button>';
      } else if (comp === 'alert') {
        html = '<div role="status" class="w-full max-w-lg rounded-xl border-s-4 p-4 text-xs sm:text-sm font-medium shadow-sm ' + v.alert + '">\n  <strong class="block font-bold mb-0.5">' + (isRtl ? 'إشعار رسمي' : 'Information officielle') + '</strong>\n  <span>' + safeText + '</span>\n</div>';
      } else if (comp === 'input') {
        var placeholder = isRtl ? 'مثال: MA-2027-0481' : 'Ex. MA-2027-0481';
        var hint = isRtl ? 'يرجى إدخال المرجع المكون من 10 أحرف.' : 'Saisissez la référence figurant sur votre récépissé.';
        html = '<div class="w-full max-w-md space-y-1.5 text-start">\n  <label for="pg-demo-input" class="block text-xs font-bold">' + safeText + '</label>\n  <input id="pg-demo-input" type="text" placeholder="' + placeholder + '" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 ' + (isDark ? 'bg-slate-900 text-white border-slate-700 ' : 'bg-white text-slate-900 ') + 'text-sm outline-none gov-focus ' + v.ring + '" />\n  <p class="text-[11px] opacity-75">' + hint + '</p>\n</div>';
      } else if (comp === 'card') {
        var desc = isRtl ? 'إعداد الملف وتتبع مراحله رقمياً عبر البوابة الوطنية.' : 'Constituez votre dossier et suivez son avancement en ligne.';
        var cta = isRtl ? 'الولوج للخدمة' : 'Accéder au service';
        html = '<article class="w-full max-w-md rounded-xl border p-5 shadow-sm space-y-3 ' + v.accent + ' ' + (isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900') + '">\n  <span class="inline-block px-2.5 py-0.5 rounded-full border text-[11px] font-bold ' + v.badge + '">e-Service</span>\n  <h4 class="text-base font-bold">' + safeText + '</h4>\n  <p class="text-xs opacity-80 leading-relaxed">' + desc + '</p>\n  <button type="button" class="inline-flex items-center px-4 py-2 rounded-lg text-xs font-bold gov-focus ' + v.btn + '">' + cta + '</button>\n</article>';
      } else {
        html = '<div class="flex flex-wrap items-center gap-2">\n  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ' + v.badge + '">\n    <span class="w-2 h-2 rounded-full bg-current"></span>\n    ' + safeText + '\n  </span>\n  <span class="inline-flex items-center px-2.5 py-1 rounded-md border border-slate-300 text-xs font-mono font-semibold ' + (isDark ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-white text-slate-700') + '">DSM v2.1</span>\n</div>';
      }

      preview.innerHTML = html;
      codeEl.textContent = '<div dir="' + dir + '" lang="' + (isRtl ? 'ar' : 'fr') + '">\n' + html + '\n</div>';
    }

    [compSelect, variantSelect, dirToggle, themeToggle].forEach(function (el) {
      if (el) el.addEventListener('change', renderPlayground);
    });
    if (labelInput) labelInput.addEventListener('input', renderPlayground);

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(codeEl.textContent || '', 'Code HTML généré copié');
      });
    }

    renderPlayground();
  }

  // ==========================================
  // 6. FILTRE CHANGELOG
  // ==========================================
  function initChangelogFilters() {
    var btns = Array.from(document.querySelectorAll('[data-log-filter]'));
    if (!btns.length) return;

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-log-filter');
        btns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-pressed', String(on));
          b.classList.toggle('bg-ma-atlas-slate-900', on);
          b.classList.toggle('dark:bg-white', on);
          b.classList.toggle('text-white', on);
          b.classList.toggle('dark:text-slate-900', on);
          b.classList.toggle('bg-white', !on);
          b.classList.toggle('dark:bg-slate-900', !on);
          b.classList.toggle('text-ma-atlas-slate-700', !on);
          b.classList.toggle('dark:text-slate-300', !on);
        });

        document.querySelectorAll('.changelog-entry').forEach(function (entry) {
          var type = entry.getAttribute('data-log-type') || '';
          entry.classList.toggle('hidden', filter !== 'all' && type !== filter);
        });
      });
    });
  }

  // ==========================================
  // 7. RECHERCHE GLOBALE
  // ==========================================
  window.filterComponents = function (query) {
    var q = String(query || '').toLowerCase().trim();
    document.querySelectorAll('.res-searchable').forEach(function (card) {
      var text = ((card.getAttribute('data-keywords') || '') + ' ' + card.textContent).toLowerCase();
      card.classList.toggle('hidden', !!q && !text.includes(q));
    });

    var banner = document.getElementById('res-search-status');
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

  window.clearResSearch = function () {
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
    initTokenDownloads();
    initIconFilter();
    initPlayground();
    initChangelogFilters();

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
