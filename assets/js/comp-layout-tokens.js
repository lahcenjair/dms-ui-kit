(function () {
  'use strict';

  var root = document.getElementById('lt-lab');
  if (!root) return;

  // Échelles officielles DSM Maroc
  var SPACE_SCALE = [
    { px: 4, rem: '0.25rem', token: '--ma-space-1', tw: '1', color: 'bg-ma-royal-green-700', use: 'Micro-écart icône / texte' },
    { px: 8, rem: '0.5rem', token: '--ma-space-2', tw: '2', color: 'bg-ma-royal-green-700', use: 'Densité compacte · badges' },
    { px: 12, rem: '0.75rem', token: '--ma-space-3', tw: '3', color: 'bg-ma-heritage-red-600', use: 'Cartes denses · barres d\'outils' },
    { px: 16, rem: '1rem', token: '--ma-space-4', tw: '4', color: 'bg-ma-heritage-red-600', use: 'Standard · gouttière mobile' },
    { px: 20, rem: '1.25rem', token: '--ma-space-5', tw: '5', color: 'bg-ma-sahara-gold-500', use: 'Cartes d\'information courantes' },
    { px: 24, rem: '1.5rem', token: '--ma-space-6', tw: '6', color: 'bg-ma-ocean-blue-700', use: 'Padding standard · grille desktop' },
    { px: 32, rem: '2rem', token: '--ma-space-8', tw: '8', color: 'bg-ma-ocean-blue-700', use: 'Blocs éditoriaux · en-têtes' },
    { px: 40, rem: '2.5rem', token: '--ma-space-10', tw: '10', color: 'bg-ma-atlas-slate-700', use: 'Séparation de sous-sections' },
    { px: 48, rem: '3rem', token: '--ma-space-12', tw: '12', color: 'bg-ma-atlas-slate-700', use: 'Respiration de grande section' },
    { px: 64, rem: '4rem', token: '--ma-space-16', tw: '16', color: 'bg-ma-atlas-slate-900', use: 'Bannière Hero · rythme page' }
  ];

  var RADIUS_SCALE = [
    { px: 0, token: '--ma-radius-none', label: '0', use: 'Tableaux · barres pleines' },
    { px: 6, token: '--ma-radius-sm', label: '6', use: 'Badges · balises courtes' },
    { px: 8, token: '--ma-radius-md', label: '8', use: 'Boutons · champs de saisie' },
    { px: 12, token: '--ma-radius-lg', label: '12', use: 'Cartes · panneaux citoyens' },
    { px: 16, token: '--ma-radius-xl', label: '16', use: 'Modales · tiroirs · encarts' },
    { px: 24, token: '--ma-radius-2xl', label: '24', use: 'Conteneurs vitrine' }
  ];

  var SHADOW_SCALE = [
    {
      id: 'none',
      label: 'Aucune',
      token: '--ma-shadow-none',
      css: 'var(--ma-shadow-none)',
      darkBorder: 'color-mix(in srgb, var(--ma-atlas-slate-400) 25%, transparent)',
      lightBorder: 'color-mix(in srgb, var(--ma-atlas-slate-300) 90%, transparent)',
      use: 'Surfaces plates imbriquées'
    },
    {
      id: 'sm',
      label: 'SM',
      token: '--ma-shadow-sm',
      css: 'var(--ma-shadow-sm)',
      darkBorder: 'color-mix(in srgb, var(--ma-atlas-slate-400) 28%, transparent)',
      lightBorder: 'color-mix(in srgb, var(--ma-atlas-slate-200) 95%, transparent)',
      use: 'Cartes au repos'
    },
    {
      id: 'md',
      label: 'MD',
      token: '--ma-shadow-md',
      css: 'var(--ma-shadow-md)',
      darkBorder: 'color-mix(in srgb, var(--ma-atlas-slate-400) 36%, transparent)',
      lightBorder: 'color-mix(in srgb, var(--ma-atlas-slate-200) 75%, transparent)',
      use: 'Survol · menus déroulants'
    },
    {
      id: 'lg',
      label: 'LG',
      token: '--ma-shadow-lg',
      css: 'var(--ma-shadow-lg)',
      darkBorder: 'color-mix(in srgb, var(--ma-atlas-slate-400) 48%, transparent)',
      lightBorder: 'color-mix(in srgb, var(--ma-atlas-slate-200) 50%, transparent)',
      use: 'Panneaux flottants · popovers'
    },
    {
      id: 'xl',
      label: 'XL',
      token: '--ma-shadow-xl',
      css: 'var(--ma-shadow-xl)',
      darkBorder: 'color-mix(in srgb, var(--ma-info-400) 45%, transparent)',
      lightBorder: 'color-mix(in srgb, var(--ma-atlas-slate-200) 30%, transparent)',
      use: 'Modales · dialogues critiques'
    }
  ];

  var PRESETS = {
    compact: { padIdx: 2, gapIdx: 1, radiusPx: 8, shadowId: 'sm' },
    standard: { padIdx: 5, gapIdx: 3, radiusPx: 12, shadowId: 'md' },
    editorial: { padIdx: 6, gapIdx: 5, radiusPx: 16, shadowId: 'lg' }
  };

  var COPY = {
    ltr: {
      serviceKicker: 'État civil · Téléservice national',
      title: 'Extrait d\'acte de naissance',
      desc: 'Commandez et téléchargez votre extrait sécurisé signé électroniquement, valable pour toutes vos démarches administratives.',
      meta1: 'Délai : immédiat',
      meta2: 'Gratuit',
      primaryBtn: 'Démarrer la démarche',
      secondaryBtn: 'Pièces requises',
      concentricOk: 'Rayon interne harmonisé',
      concentricManual: 'Rayon interne fixe'
    },
    rtl: {
      serviceKicker: 'الحالة المدنية · خدمة رقمية وطنية',
      title: 'مستخرج عقد الازدياد',
      desc: 'اطلب وحمّل مستخرجك الموقّع إلكترونياً بصفة فورية، وهو صالح لجميع المساطر والإجراءات الإدارية بالمملكة.',
      meta1: 'الأجل: فوري',
      meta2: 'مجاني',
      primaryBtn: 'بدء المسطرة',
      secondaryBtn: 'الوثائق المطلوبة',
      concentricOk: 'انحناء داخلي متناسق',
      concentricManual: 'انحناء داخلي ثابت'
    }
  };

  var state = {
    tab: 'live',
    preset: 'standard',
    padIdx: 5,      // 24px
    gapIdx: 3,      // 16px
    radiusPx: 12,
    concentric: true,
    shadowId: 'md',
    guides: true,
    dir: 'ltr'
  };

  // Références DOM
  var stage = document.getElementById('lt-stage');
  var previewCard = document.getElementById('lt-preview-card');
  var innerSurface = document.getElementById('lt-inner-surface');
  var iconWrap = document.getElementById('lt-card-icon');
  var primaryBtn = document.getElementById('lt-btn-primary');
  var secondaryBtn = document.getElementById('lt-btn-secondary');
  var padRange = document.getElementById('lt-pad-range');
  var gapRange = document.getElementById('lt-gap-range');
  var padReadout = document.getElementById('lt-pad-readout');
  var gapReadout = document.getElementById('lt-gap-readout');
  var radiusReadout = document.getElementById('lt-radius-readout');
  var shadowReadout = document.getElementById('lt-shadow-readout');
  var innerRadiusNote = document.getElementById('lt-inner-radius-note');
  var cssOutput = document.getElementById('lt-css-output');
  var copyCssBtn = document.getElementById('lt-copy-css');
  var guidesToggle = document.getElementById('lt-toggle-guides');
  var dirToggle = document.getElementById('lt-toggle-dir');
  var concentricToggle = document.getElementById('lt-toggle-concentric');
  var resetBtn = document.getElementById('lt-reset');
  var guidePadTop = document.getElementById('lt-guide-pad-top');
  var guideRadius = document.getElementById('lt-guide-radius');
  var guideBtnRadius = document.getElementById('lt-guide-btn-radius');
  var guideGapBands = root.querySelectorAll('[data-lt-gap-band]');

  function findRadius(px) {
    for (var i = 0; i < RADIUS_SCALE.length; i++) {
      if (RADIUS_SCALE[i].px === px) return RADIUS_SCALE[i];
    }
    return RADIUS_SCALE[3];
  }

  function findShadow(id) {
    for (var i = 0; i < SHADOW_SCALE.length; i++) {
      if (SHADOW_SCALE[i].id === id) return SHADOW_SCALE[i];
    }
    return SHADOW_SCALE[2];
  }

  function isDarkMode() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function getInnerRadius(outerPx, padPx) {
    if (!state.concentric) return 8;
    // Formule optique : r_interne = max(4, min(14, r_externe - pad * 0.35)) si r_externe > 0, sinon 0
    if (outerPx === 0) return 0;
    return Math.max(4, Math.min(16, Math.round(outerPx - Math.min(padPx * 0.25, 8))));
  }

  function updateCardCopy() {
    var c = COPY[state.dir];
    var isRtl = state.dir === 'rtl';
    if (previewCard) {
      previewCard.setAttribute('dir', state.dir);
      previewCard.setAttribute('lang', isRtl ? 'ar' : 'fr');
      previewCard.classList.toggle('font-arabic', isRtl);
    }
    var map = {
      'lt-copy-kicker': c.serviceKicker,
      'lt-copy-title': c.title,
      'lt-copy-desc': c.desc,
      'lt-copy-meta1': c.meta1,
      'lt-copy-meta2': c.meta2,
      'lt-btn-primary': c.primaryBtn,
      'lt-btn-secondary': c.secondaryBtn
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });
    if (dirToggle) {
      dirToggle.textContent = isRtl ? 'AR · RTL' : 'FR · LTR';
      dirToggle.setAttribute('aria-pressed', String(isRtl));
    }
  }

  function buildCssSnippet(pad, gap, rad, innerPx, sh) {
    return [
      '.service-card {',
      '  padding: var(' + pad.token + '); /* ' + pad.px + 'px */',
      '  border-radius: var(' + rad.token + '); /* ' + rad.px + 'px */',
      '  box-shadow: ' + sh.css + '; /* var(' + sh.token + ') */',
      '}',
      '.service-card__stack { gap: var(' + gap.token + '); /* ' + gap.px + 'px */ }',
      '.service-card__action { border-radius: ' + innerPx + 'px; }'
    ].join('\n');
  }

  function renderActiveButtons() {
    root.querySelectorAll('[data-lt-preset]').forEach(function (btn) {
      var active = btn.getAttribute('data-lt-preset') === state.preset;
      btn.setAttribute('aria-pressed', String(active));
      btn.className = 'flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition whitespace-nowrap gov-focus ' + (
        active
          ? 'bg-white dark:bg-slate-900 text-ma-atlas-slate-900 dark:text-white shadow-sm'
          : 'text-ma-atlas-slate-600 dark:text-slate-400 hover:text-ma-atlas-slate-900 dark:hover:text-white'
      );
    });

    root.querySelectorAll('[data-lt-radius]').forEach(function (btn) {
      var val = parseInt(btn.getAttribute('data-lt-radius'), 10);
      var active = val === state.radiusPx;
      btn.setAttribute('aria-pressed', String(active));
      btn.className = 'px-1.5 py-1.5 text-[11px] font-mono font-semibold rounded-md transition whitespace-nowrap gov-focus tabular-nums ' + (
        active
          ? 'bg-ma-ocean-blue-700 dark:bg-sky-400 text-white dark:text-slate-950'
          : 'bg-ma-atlas-slate-100 dark:bg-slate-800 text-ma-atlas-slate-700 dark:text-slate-300 hover:bg-ma-atlas-slate-200 dark:hover:bg-slate-700'
      );
    });

    root.querySelectorAll('[data-lt-shadow]').forEach(function (btn) {
      var val = btn.getAttribute('data-lt-shadow');
      var active = val === state.shadowId;
      btn.setAttribute('aria-pressed', String(active));
      btn.className = 'px-1.5 py-1.5 text-[11px] font-semibold rounded-md transition whitespace-nowrap gov-focus ' + (
        active
          ? 'bg-ma-ocean-blue-700 dark:bg-sky-400 text-white dark:text-slate-950'
          : 'bg-ma-atlas-slate-100 dark:bg-slate-800 text-ma-atlas-slate-700 dark:text-slate-300 hover:bg-ma-atlas-slate-200 dark:hover:bg-slate-700'
      );
    });

    root.querySelectorAll('[data-lt-tab]').forEach(function (btn) {
      var active = btn.getAttribute('data-lt-tab') === state.tab;
      btn.setAttribute('aria-selected', String(active));
      btn.className = 'px-3 py-1.5 text-xs font-semibold rounded-md transition whitespace-nowrap gov-focus ' + (
        active
          ? 'bg-white dark:bg-slate-900 text-ma-atlas-slate-900 dark:text-white shadow-sm'
          : 'text-ma-atlas-slate-600 dark:text-slate-400 hover:text-ma-atlas-slate-900 dark:hover:text-white'
      );
    });

    root.querySelectorAll('[data-lt-panel]').forEach(function (panel) {
      var show = panel.getAttribute('data-lt-panel') === state.tab;
      panel.classList.toggle('hidden', !show);
    });

    // Mise en évidence des jetons actifs dans les vues secondaires
    root.querySelectorAll('[data-lt-space-pick]').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-lt-space-pick'), 10);
      var active = idx === state.padIdx;
      el.classList.toggle('border-ma-ocean-blue-700', active);
      el.classList.toggle('dark:border-sky-400', active);
      el.classList.toggle('bg-ma-ocean-blue-50/60', active);
      el.classList.toggle('dark:bg-sky-950/30', active);
    });
    root.querySelectorAll('[data-lt-radius-pick]').forEach(function (el) {
      var val = parseInt(el.getAttribute('data-lt-radius-pick'), 10);
      var active = val === state.radiusPx;
      el.classList.toggle('border-ma-ocean-blue-700', active);
      el.classList.toggle('dark:border-sky-400', active);
    });
    root.querySelectorAll('[data-lt-shadow-pick]').forEach(function (el) {
      var val = el.getAttribute('data-lt-shadow-pick');
      var active = val === state.shadowId;
      el.classList.toggle('border-ma-ocean-blue-700', active);
      el.classList.toggle('dark:border-sky-400', active);
    });
  }

  function render() {
    var pad = SPACE_SCALE[state.padIdx];
    var gap = SPACE_SCALE[state.gapIdx];
    var rad = findRadius(state.radiusPx);
    var sh = findShadow(state.shadowId);
    var innerPx = getInnerRadius(rad.px, pad.px);
    var dark = isDarkMode();

    if (padRange) padRange.value = String(state.padIdx);
    if (gapRange) gapRange.value = String(state.gapIdx);

    if (padReadout) padReadout.textContent = pad.px + 'px · ' + pad.token;
    if (gapReadout) gapReadout.textContent = gap.px + 'px · ' + gap.token;
    if (radiusReadout) radiusReadout.textContent = rad.px + 'px · ' + rad.token;
    if (shadowReadout) shadowReadout.textContent = sh.label + ' · ' + sh.token;

    if (stage) stage.classList.toggle('lt-show-guides', state.guides);
    if (guidesToggle) {
      guidesToggle.setAttribute('aria-pressed', String(state.guides));
      guidesToggle.className = 'px-2.5 py-1.5 text-xs font-semibold rounded-md border transition whitespace-nowrap gov-focus ' + (
        state.guides
          ? 'bg-ma-royal-green-50 dark:bg-emerald-950/60 border-ma-royal-green-700/40 dark:border-emerald-700/60 text-ma-royal-green-800 dark:text-emerald-300'
          : 'bg-white dark:bg-slate-900 border-ma-atlas-slate-200 dark:border-slate-700 text-ma-atlas-slate-600 dark:text-slate-400 hover:text-ma-atlas-slate-900 dark:hover:text-white'
      );
      guidesToggle.textContent = state.guides ? 'Cotes visibles' : 'Afficher cotes';
    }

    if (concentricToggle) {
      concentricToggle.checked = state.concentric;
    }

    if (previewCard) {
      previewCard.style.padding = pad.px + 'px';
      previewCard.style.borderRadius = rad.px + 'px';
      previewCard.style.boxShadow = dark ? 'none' : sh.css;
      previewCard.style.borderColor = dark ? sh.darkBorder : sh.lightBorder;
    }

    // Quand les cotes sont actives, les bandes de gap matérialisent visuellement l'espacement
    if (innerSurface) {
      innerSurface.style.gap = state.guides ? '0px' : gap.px + 'px';
    }
    guideGapBands.forEach(function (band) {
      band.style.height = gap.px + 'px';
      var lbl = band.querySelector('[data-lt-gap-label]');
      if (lbl) lbl.textContent = gap.px >= 12 ? 'gap ' + gap.px + 'px' : gap.px + 'px';
    });

    if (iconWrap) iconWrap.style.borderRadius = Math.max(0, Math.min(14, innerPx + 2)) + 'px';
    if (primaryBtn) primaryBtn.style.borderRadius = innerPx + 'px';
    if (secondaryBtn) secondaryBtn.style.borderRadius = innerPx + 'px';

    if (guidePadTop) guidePadTop.textContent = 'padding ' + pad.px + 'px';
    if (guideRadius) guideRadius.textContent = 'r ' + rad.px + 'px';
    if (guideBtnRadius) guideBtnRadius.textContent = 'r ' + innerPx + 'px';

    var c = COPY[state.dir];
    if (innerRadiusNote) {
      innerRadiusNote.textContent = (state.concentric ? c.concentricOk : c.concentricManual) + ' · ' + innerPx + 'px';
    }

    if (cssOutput) cssOutput.textContent = buildCssSnippet(pad, gap, rad, innerPx, sh);

    updateCardCopy();
    renderActiveButtons();
  }

  function detectPreset() {
    var keys = Object.keys(PRESETS);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var p = PRESETS[k];
      if (p.padIdx === state.padIdx && p.gapIdx === state.gapIdx && p.radiusPx === state.radiusPx && p.shadowId === state.shadowId) {
        return k;
      }
    }
    return '';
  }

  function buildSecondaryViews() {
    var spaceList = document.getElementById('lt-space-scale-list');
    if (spaceList) {
      spaceList.innerHTML = SPACE_SCALE.map(function (s, idx) {
        var widthPct = Math.round((s.px / 64) * 100);
        return (
          '<button type="button" data-lt-space-pick="' + idx + '" ' +
          'class="w-full text-start px-3.5 py-2.5 rounded-lg border border-ma-atlas-slate-200 dark:border-slate-800 hover:border-ma-ocean-blue-700/60 dark:hover:border-sky-400/60 transition flex items-center gap-4 gov-focus">' +
            '<span class="w-28 shrink-0 font-mono text-xs font-semibold text-ma-ocean-blue-700 dark:text-sky-400">' + s.token + '</span>' +
            '<span class="w-16 shrink-0 font-mono text-xs text-ma-atlas-slate-700 dark:text-slate-200 tabular-nums">' + s.px + 'px</span>' +
            '<span class="w-16 shrink-0 font-mono text-[11px] text-ma-atlas-slate-500 dark:text-slate-400 tabular-nums hidden sm:inline">' + s.rem + '</span>' +
            '<span class="flex-1 min-w-[80px] h-2.5 rounded-full bg-ma-atlas-slate-100 dark:bg-slate-800 overflow-hidden">' +
              '<span class="block h-full rounded-full ' + s.color + '" style="width:' + widthPct + '%"></span>' +
            '</span>' +
            '<span class="w-48 shrink-0 text-[11px] text-ma-atlas-slate-500 dark:text-slate-400 text-end hidden md:inline truncate">' + s.use + '</span>' +
          '</button>'
        );
      }).join('');
    }

    var radiusGrid = document.getElementById('lt-radius-grid');
    if (radiusGrid) {
      radiusGrid.innerHTML = RADIUS_SCALE.map(function (r) {
        return (
          '<button type="button" data-lt-radius-pick="' + r.px + '" ' +
          'class="p-4 text-start bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 hover:border-ma-ocean-blue-700/60 dark:hover:border-sky-400/60 transition gov-focus" ' +
          'style="border-radius:' + r.px + 'px">' +
            '<div class="h-10 w-full mb-3 bg-ma-atlas-slate-100 dark:bg-slate-800 border border-dashed border-ma-atlas-slate-300 dark:border-slate-600 flex items-center justify-center font-mono text-xs font-semibold text-ma-atlas-slate-700 dark:text-slate-200 tabular-nums" ' +
            'style="border-radius:' + Math.max(0, r.px - 4) + 'px">' + r.px + 'px</div>' +
            '<div class="font-mono text-[11px] font-semibold text-ma-ocean-blue-700 dark:text-sky-400 truncate">' + r.token + '</div>' +
            '<div class="text-[11px] text-ma-atlas-slate-500 dark:text-slate-400 mt-0.5 truncate">' + r.use + '</div>' +
          '</button>'
        );
      }).join('');
    }

    var shadowGrid = document.getElementById('lt-shadow-grid');
    if (shadowGrid) {
      var dark = isDarkMode();
      shadowGrid.innerHTML = SHADOW_SCALE.map(function (sh) {
        var borderCol = dark ? sh.darkBorder : sh.lightBorder;
        var boxSh = dark ? 'none' : sh.css;
        return (
          '<button type="button" data-lt-shadow-pick="' + sh.id + '" ' +
          'class="lt-shadow-card p-4 text-start rounded-xl bg-white dark:bg-slate-900 border transition gov-focus" ' +
          'style="box-shadow:' + boxSh + ';border-color:' + borderCol + '">' +
            '<div class="flex items-center justify-between gap-2 mb-1">' +
              '<span class="text-xs font-semibold text-ma-atlas-slate-900 dark:text-white">' + sh.label + '</span>' +
              '<span class="font-mono text-[10px] text-ma-ocean-blue-700 dark:text-sky-400">' + sh.token.replace('--ma-shadow-', '') + '</span>' +
            '</div>' +
            '<div class="text-[11px] text-ma-atlas-slate-500 dark:text-slate-400 leading-snug">' + sh.use + '</div>' +
            '<div class="mt-2 pt-2 border-t border-ma-atlas-slate-100 dark:border-slate-800 text-[10px] font-mono text-ma-atlas-slate-500 dark:text-slate-400 truncate">' +
              (dark ? 'Dark: bordure renforcée' : 'Light: ombre portée') +
            '</div>' +
          '</button>'
        );
      }).join('');
    }
  }

  // Événements
  if (padRange) {
    padRange.addEventListener('input', function () {
      state.padIdx = parseInt(padRange.value, 10);
      state.preset = detectPreset();
      render();
    });
  }

  if (gapRange) {
    gapRange.addEventListener('input', function () {
      state.gapIdx = parseInt(gapRange.value, 10);
      state.preset = detectPreset();
      render();
    });
  }

  if (guidesToggle) {
    guidesToggle.addEventListener('click', function () {
      state.guides = !state.guides;
      render();
    });
  }

  if (dirToggle) {
    dirToggle.addEventListener('click', function () {
      state.dir = state.dir === 'ltr' ? 'rtl' : 'ltr';
      render();
    });
  }

  if (concentricToggle) {
    concentricToggle.addEventListener('change', function () {
      state.concentric = concentricToggle.checked;
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.preset = 'standard';
      state.padIdx = PRESETS.standard.padIdx;
      state.gapIdx = PRESETS.standard.gapIdx;
      state.radiusPx = PRESETS.standard.radiusPx;
      state.shadowId = PRESETS.standard.shadowId;
      state.concentric = true;
      state.guides = true;
      state.dir = 'ltr';
      render();
    });
  }

  if (copyCssBtn) {
    copyCssBtn.addEventListener('click', function () {
      var text = cssOutput ? cssOutput.textContent : '';
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (typeof window.showToast === 'function') window.showToast('CSS des jetons copié', 'success');
          copyCssBtn.textContent = 'Copié';
          setTimeout(function () { copyCssBtn.textContent = 'Copier CSS'; }, 1600);
        }).catch(function () {});
      } else {
        if (typeof window.showToast === 'function') window.showToast('CSS prêt à copier', 'info');
      }
    });
  }

  root.addEventListener('click', function (e) {
    var presetBtn = e.target.closest('[data-lt-preset]');
    if (presetBtn) {
      var k = presetBtn.getAttribute('data-lt-preset');
      var p = PRESETS[k];
      if (p) {
        state.preset = k;
        state.padIdx = p.padIdx;
        state.gapIdx = p.gapIdx;
        state.radiusPx = p.radiusPx;
        state.shadowId = p.shadowId;
        render();
      }
      return;
    }

    var radBtn = e.target.closest('[data-lt-radius]');
    if (radBtn) {
      state.radiusPx = parseInt(radBtn.getAttribute('data-lt-radius'), 10);
      state.preset = detectPreset();
      render();
      return;
    }

    var shBtn = e.target.closest('[data-lt-shadow]');
    if (shBtn) {
      state.shadowId = shBtn.getAttribute('data-lt-shadow');
      state.preset = detectPreset();
      render();
      return;
    }

    var tabBtn = e.target.closest('[data-lt-tab]');
    if (tabBtn) {
      state.tab = tabBtn.getAttribute('data-lt-tab');
      renderActiveButtons();
      return;
    }

    var spPick = e.target.closest('[data-lt-space-pick]');
    if (spPick) {
      state.padIdx = parseInt(spPick.getAttribute('data-lt-space-pick'), 10);
      state.preset = detectPreset();
      state.tab = 'live';
      render();
      if (typeof window.showToast === 'function') {
        window.showToast('Padding appliqué : ' + SPACE_SCALE[state.padIdx].px + 'px', 'info');
      }
      return;
    }

    var radPick = e.target.closest('[data-lt-radius-pick]');
    if (radPick) {
      state.radiusPx = parseInt(radPick.getAttribute('data-lt-radius-pick'), 10);
      state.preset = detectPreset();
      state.tab = 'live';
      render();
      if (typeof window.showToast === 'function') {
        window.showToast('Rayon appliqué : ' + state.radiusPx + 'px', 'info');
      }
      return;
    }

    var shPick = e.target.closest('[data-lt-shadow-pick]');
    if (shPick) {
      state.shadowId = shPick.getAttribute('data-lt-shadow-pick');
      state.preset = detectPreset();
      state.tab = 'live';
      render();
      if (typeof window.showToast === 'function') {
        window.showToast('Élévation appliquée : ' + findShadow(state.shadowId).label, 'info');
      }
    }
  });

  // Mettre à jour les ombres si l'utilisateur bascule le mode clair/sombre global
  var observer = new MutationObserver(function () {
    buildSecondaryViews();
    render();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  buildSecondaryViews();
  render();
})();
