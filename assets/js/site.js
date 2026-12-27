function toggleDarkMode() {
  var html = document.documentElement;
  var isDark = html.getAttribute('data-theme') !== 'dark';
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  try { localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light'); } catch (_) {}
  var moon = document.getElementById('theme-icon-moon');
  var sun = document.getElementById('theme-icon-sun');
  var label = document.getElementById('theme-label');
  if (moon) moon.classList.toggle('hidden', isDark);
  if (sun) sun.classList.toggle('hidden', !isDark);
  if (label) label.textContent = isDark ? 'Mode Clair' : 'Mode Sombre';
}

function toggleHighContrast() {
  document.documentElement.classList.toggle('high-contrast');
}

// Résout une variable CSS de colors.css en hexadécimal sRGB calculé (via canvas).
// Le rendu 1×1 px convertit aussi les couleurs color-mix()/oklab() en hex.
function cssVarToHex(varName) {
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

function closeAllHeaderDropdowns() {
  document.querySelectorAll('[data-header-dropdown]').forEach(function (wrap) {
    var btn = wrap.querySelector('button[aria-controls]');
    var panelId = btn && btn.getAttribute('aria-controls');
    var panel = panelId ? document.getElementById(panelId) : null;
    if (btn && btn.getAttribute('aria-expanded') !== 'false') btn.setAttribute('aria-expanded', 'false');
    if (panel && !panel.classList.contains('hidden')) panel.classList.add('hidden');
  });
}

function toggleHeaderDropdown(btnId, panelId, event) {
  if (event) event.stopPropagation();
  var btn = document.getElementById(btnId);
  var panel = document.getElementById(panelId);
  if (!btn || !panel) return;
  var willOpen = panel.classList.contains('hidden');
  closeAllHeaderDropdowns();
  if (willOpen) {
    panel.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
  }
}

document.addEventListener('click', function (event) {
  if (!event.target || !event.target.closest('[data-header-dropdown]')) {
    closeAllHeaderDropdowns();
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    var openBtn = document.querySelector('[data-header-dropdown] button[aria-expanded="true"]');
    closeAllHeaderDropdowns();
    if (openBtn) openBtn.focus();
  }
});

(function initHeaderDropdowns() {
  var themeBtn = document.getElementById('header-theme-btn');
  var controlsWrap = themeBtn && themeBtn.parentElement;
  if (!controlsWrap || controlsWrap.querySelector('[data-header-dropdown="a11y"]')) return;

  var bar = controlsWrap.closest('div[class*="bg-ma-theme-800"]');
  if (bar) {
    bar.classList.add('relative', 'z-50');
  }

  var a11yBtn = controlsWrap.querySelector('button[onclick*="toggleHighContrast"]');
  var userBtn = controlsWrap.querySelector('button[aria-label="Menu utilisateur"]');

  if (a11yBtn) {
    var a11yWrap = document.createElement('div');
    a11yWrap.className = 'relative';
    a11yWrap.setAttribute('data-header-dropdown', 'a11y');
    a11yWrap.innerHTML =
      '<button type="button" id="a11y-menu-btn" onclick="toggleHeaderDropdown(\'a11y-menu-btn\', \'a11y-menu-panel\', event)" class="inline-flex items-center justify-center w-8 h-8 text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-md transition gov-focus" aria-label="Outils d\'accessibilité" title="Outils d\'accessibilité" aria-expanded="false" aria-controls="a11y-menu-panel" aria-haspopup="true">' +
        '<i data-lucide="accessibility" class="w-4 h-4" aria-hidden="true"></i>' +
      '</button>' +
      '<div id="a11y-menu-panel" class="hidden absolute end-0 mt-2 w-80 max-w-[calc(100vw-2rem)] sm:w-[360px] rounded-2xl bg-white dark:bg-slate-900 text-ma-atlas-slate-800 dark:text-slate-100 border border-ma-atlas-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden z-50" role="region" aria-label="Outils d\'accessibilité">' +
        '<div class="px-4 py-3 bg-ma-atlas-slate-50 dark:bg-slate-800/80 border-b border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">' +
          '<div>' +
            '<div class="text-xs font-bold text-ma-atlas-slate-900 dark:text-white flex items-center gap-1.5">' +
              '<i data-lucide="accessibility" class="w-4 h-4 text-ma-royal-green-700 dark:text-emerald-400" aria-hidden="true"></i>' +
              '<span>Outils d\'accessibilité</span>' +
            '</div>' +
            '<div class="text-[11px] font-arabic text-ma-atlas-slate-500 dark:text-slate-400" lang="ar" dir="rtl">أدوات الولوجيات</div>' +
          '</div>' +
          '<span class="px-2 py-0.5 rounded-full bg-ma-royal-green-50 dark:bg-emerald-950 border border-ma-royal-green-200 dark:border-emerald-800 text-[10px] font-bold text-ma-royal-green-700 dark:text-emerald-300">Confort</span>' +
        '</div>' +
        '<div class="p-3 grid grid-cols-2 gap-2 text-[11px]">' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-theme-600 hover:bg-ma-theme-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-royal-green-700 dark:text-emerald-400 shrink-0"><i data-lucide="zoom-in" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Agrandir le texte</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-theme-600 hover:bg-ma-theme-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-royal-green-700 dark:text-emerald-400 shrink-0"><i data-lucide="zoom-out" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Réduire le texte</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-ocean-blue-600 hover:bg-ma-ocean-blue-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-ocean-blue-700 dark:text-sky-400 shrink-0"><i data-lucide="contrast" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Haut contraste</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-ocean-blue-600 hover:bg-ma-ocean-blue-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-atlas-slate-600 dark:text-slate-300 shrink-0"><i data-lucide="palette" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Niveaux de gris</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-sahara-gold-500 hover:bg-ma-sahara-gold-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-sahara-gold-700 dark:text-amber-400 shrink-0"><i data-lucide="align-justify" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Hauteur de ligne</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-sahara-gold-500 hover:bg-ma-sahara-gold-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-sahara-gold-700 dark:text-amber-400 shrink-0"><i data-lucide="type" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Espacement lettres</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-theme-600 hover:bg-ma-theme-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-royal-green-700 dark:text-emerald-400 shrink-0"><i data-lucide="book-open" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Police dyslexie</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-ocean-blue-600 hover:bg-ma-ocean-blue-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-ocean-blue-700 dark:text-sky-400 shrink-0"><i data-lucide="link" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Surligner liens</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-sahara-gold-500 hover:bg-ma-sahara-gold-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-sahara-gold-700 dark:text-amber-400 shrink-0"><i data-lucide="mouse-pointer" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Curseur agrandi</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-ocean-blue-600 hover:bg-ma-ocean-blue-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-ocean-blue-700 dark:text-sky-400 shrink-0"><i data-lucide="scan-line" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Guide de lecture</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-heritage-red-500 hover:bg-ma-heritage-red-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-heritage-red-600 dark:text-red-400 shrink-0"><i data-lucide="image-off" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Masquer images</span></button>' +
          '<button type="button" class="flex items-center gap-2 p-2.5 rounded-xl border border-ma-atlas-slate-200 dark:border-slate-700 bg-ma-atlas-slate-50/70 dark:bg-slate-800/60 hover:border-ma-heritage-red-500 hover:bg-ma-heritage-red-50/60 dark:hover:bg-slate-800 text-start font-semibold transition gov-focus"><span class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-center text-ma-heritage-red-600 dark:text-red-400 shrink-0"><i data-lucide="pause-circle" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span>Pause animations</span></button>' +
        '</div>' +
        '<div class="px-3 py-2.5 bg-ma-atlas-slate-50 dark:bg-slate-800/80 border-t border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-[11px]">' +
          '<button type="button" class="inline-flex items-center gap-1.5 font-semibold text-ma-atlas-slate-600 dark:text-slate-300 hover:text-ma-heritage-red-600 dark:hover:text-red-400 transition gov-focus"><i data-lucide="rotate-ccw" class="w-3.5 h-3.5" aria-hidden="true"></i><span>Réinitialiser</span></button>' +
          '<a href="accessibility.html" class="inline-flex items-center gap-1 font-bold text-ma-royal-green-700 dark:text-emerald-400 hover:underline gov-focus"><span>Guide accessibilité</span><i data-lucide="arrow-right" class="w-3.5 h-3.5" aria-hidden="true"></i></a>' +
        '</div>' +
      '</div>';
    a11yBtn.replaceWith(a11yWrap);
  }

  if (userBtn) {
    var userWrap = document.createElement('div');
    userWrap.className = 'relative';
    userWrap.setAttribute('data-header-dropdown', 'user');
    userWrap.innerHTML =
      '<button type="button" id="user-menu-btn" onclick="toggleHeaderDropdown(\'user-menu-btn\', \'user-menu-panel\', event)" class="inline-flex items-center justify-center w-8 h-8 text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-md transition gov-focus" aria-label="Menu utilisateur" title="Menu utilisateur" aria-expanded="false" aria-controls="user-menu-panel" aria-haspopup="menu">' +
        '<i data-lucide="user-round" class="w-4 h-4" aria-hidden="true"></i>' +
      '</button>' +
      '<div id="user-menu-panel" class="hidden absolute end-0 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 text-ma-atlas-slate-800 dark:text-slate-100 border border-ma-atlas-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden z-50" role="menu" aria-labelledby="user-menu-btn">' +
        '<div class="px-4 py-3 bg-ma-atlas-slate-50 dark:bg-slate-800/80 border-b border-ma-atlas-slate-200 dark:border-slate-700 flex items-center gap-3">' +
          '<div class="w-9 h-9 rounded-full bg-ma-royal-green-700 text-white font-bold text-xs flex items-center justify-center shrink-0">AE</div>' +
          '<div class="min-w-0">' +
            '<div class="text-xs font-bold text-ma-atlas-slate-900 dark:text-white truncate">Amine El Mansouri</div>' +
            '<div class="text-[11px] text-ma-atlas-slate-500 dark:text-slate-400 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span>CNIE · A123456</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="p-1.5 space-y-0.5 text-xs">' +
          '<a href="#" onclick="return false" role="menuitem" class="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-ma-atlas-slate-100 dark:hover:bg-slate-800 font-medium transition gov-focus"><i data-lucide="user-round" class="w-4 h-4 text-ma-royal-green-700 dark:text-emerald-400" aria-hidden="true"></i><span>Mon profil</span></a>' +
          '<a href="#" onclick="return false" role="menuitem" class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-ma-atlas-slate-100 dark:hover:bg-slate-800 font-medium transition gov-focus"><span class="flex items-center gap-2.5"><i data-lucide="folder-check" class="w-4 h-4 text-ma-ocean-blue-700 dark:text-sky-400" aria-hidden="true"></i><span>Mes démarches</span></span><span class="px-1.5 py-0.5 rounded-full bg-ma-ocean-blue-50 dark:bg-sky-950 text-ma-ocean-blue-700 dark:text-sky-300 text-[10px] font-bold">3</span></a>' +
          '<a href="#" onclick="return false" role="menuitem" class="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-ma-atlas-slate-100 dark:hover:bg-slate-800 font-medium transition gov-focus"><i data-lucide="file-text" class="w-4 h-4 text-ma-sahara-gold-700 dark:text-amber-400" aria-hidden="true"></i><span>Mes documents</span></a>' +
          '<a href="#" onclick="return false" role="menuitem" class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-ma-atlas-slate-100 dark:hover:bg-slate-800 font-medium transition gov-focus"><span class="flex items-center gap-2.5"><i data-lucide="bell" class="w-4 h-4 text-ma-atlas-slate-500 dark:text-slate-400" aria-hidden="true"></i><span>Notifications</span></span><span class="px-1.5 py-0.5 rounded-full bg-ma-heritage-red-50 dark:bg-red-950 text-ma-heritage-red-700 dark:text-red-300 text-[10px] font-bold">2</span></a>' +
          '<a href="#" onclick="return false" role="menuitem" class="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-ma-atlas-slate-100 dark:hover:bg-slate-800 font-medium transition gov-focus"><i data-lucide="settings" class="w-4 h-4 text-ma-atlas-slate-500 dark:text-slate-400" aria-hidden="true"></i><span>Paramètres du compte</span></a>' +
        '</div>' +
        '<div class="p-1.5 border-t border-ma-atlas-slate-200 dark:border-slate-700">' +
          '<button type="button" role="menuitem" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-ma-heritage-red-600 dark:text-red-400 hover:bg-ma-heritage-red-50 dark:hover:bg-red-950/60 font-semibold text-xs transition gov-focus"><i data-lucide="log-out" class="w-4 h-4" aria-hidden="true"></i><span>Déconnexion</span></button>' +
        '</div>' +
      '</div>';
    userBtn.replaceWith(userWrap);
  }
})();

function toggleMobileMenu(forceOpen) {
  var menu = document.getElementById('primary-navigation');
  var button = document.getElementById('mobile-menu-btn');
  if (!menu || !button) return;
  var shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !shouldOpen);
  button.setAttribute('aria-expanded', String(shouldOpen));
  button.setAttribute('aria-label', shouldOpen ? 'Fermer le menu' : 'Ouvrir le menu');
}

document.querySelectorAll('#primary-navigation a').forEach(function (link) {
  link.addEventListener('click', function () {
    if (window.innerWidth < 1024) toggleMobileMenu(false);
  });
});

document.querySelectorAll('#sidebar nav').forEach(function (nav) {
  var aside = document.getElementById('sidebar');
  var items = Array.prototype.slice.call(nav.querySelectorAll('.ds-acc-item'))
    .map(function (root) {
      return {
        root: root,
        head: root.querySelector('.ds-acc-head'),
        panel: root.querySelector('.ds-acc-panel'),
        links: Array.prototype.slice.call(root.querySelectorAll('a[href^="#"]'))
      };
    })
    .filter(function (item) { return item.head && item.panel; });
  var links = [];
  items.forEach(function (item) { links = links.concat(item.links); });

  var targetSet = new Set();
  var targets = [];
  Array.prototype.slice.call(document.querySelectorAll('.ds-category-section .ds-card[id]')).forEach(function (el) {
    if (!targetSet.has(el)) {
      targetSet.add(el);
      targets.push(el);
    }
  });
  links.forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href || href.length < 2) return;
    var el = document.getElementById(href.slice(1));
    if (el && !targetSet.has(el) && !el.querySelector('.ds-card[id]')) {
      targetSet.add(el);
      targets.push(el);
    }
  });
  targets.sort(function (a, b) {
    if (a === b) return 0;
    return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
  });

  var lastHash = null;
  var ticking = false;

  function isElementVisible(el) {
    if (!el) return false;
    if (el.getClientRects().length === 0) return false;
    var section = el.closest('.ds-category-section');
    if (section && section.classList.contains('hidden')) return false;
    return !el.classList.contains('hidden');
  }

  function setOpen(item, open) {
    item.head.setAttribute('aria-expanded', open ? 'true' : 'false');
    item.panel.hidden = !open;
  }

  function openExclusive(item) {
    items.forEach(function (otherItem) { setOpen(otherItem, otherItem === item); });
  }

  function resolveLinkForHash(hash) {
    if (!hash) return null;
    var direct = links.find(function (link) { return link.getAttribute('href') === hash; });
    if (direct) return direct;
    var el = document.getElementById(hash.slice(1));
    var section = el && el.closest('.ds-category-section[id]');
    if (section) {
      var sectionHash = '#' + section.id;
      return links.find(function (link) { return link.getAttribute('href') === sectionHash; }) || null;
    }
    return null;
  }

  function markActive(hash) {
    var matchedLink = resolveLinkForHash(hash);
    var activeHref = matchedLink ? matchedLink.getAttribute('href') : '';
    var active = null;

    links.forEach(function (link) {
      var isActive = matchedLink ? (link === matchedLink) : (!!activeHref && link.getAttribute('href') === activeHref);
      link.classList.toggle('ds-nav-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
        active = link;
      } else {
        link.removeAttribute('aria-current');
      }
    });

    var activeItem = active && items.find(function (item) {
      return item.panel === active.closest('ul');
    });
    items.forEach(function (item) {
      item.head.classList.toggle('ds-nav-parent', item === activeItem);
    });
    if (activeItem) openExclusive(activeItem);
  }

  function revealActive() {
    // Hauteur du panneau latéral automatique : aucun défilement interne forcé
  }

  function currentHash() {
    var threshold = Math.max(190, window.innerHeight * 0.35);
    var current = null;
    var firstVisible = null;
    var firstRendered = null;
    var lastVisible = null;

    targets.forEach(function (card) {
      if (!isElementVisible(card)) return;
      if (!firstRendered) firstRendered = card;

      var rect = card.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        if (!firstVisible) firstVisible = card;
        lastVisible = card;
      }
      if (rect.top <= threshold) current = card;
    });

    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && lastVisible) current = lastVisible;
    if (!current) current = firstVisible || firstRendered;
    return current ? '#' + current.id : '';
  }

  function applyScrollSpy(force) {
    var hash = currentHash();
    if (!force && hash === lastHash) return;
    lastHash = hash;
    markActive(hash);
    revealActive();
  }

  function scheduleScrollSpy(force) {
    if (ticking && !force) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      applyScrollSpy(!!force);
    });
  }

  window.refreshSidebarSpy = function () {
    scheduleScrollSpy(true);
  };

  nav.addEventListener('click', function (event) {
    var target = event.target;
    var head = target && target.closest('.ds-acc-head');
    if (head && nav.contains(head)) {
      var item = items.find(function (entry) { return entry.head === head; });
      if (!item) return;
      if (head.getAttribute('aria-expanded') === 'true') setOpen(item, false);
      else openExclusive(item);
      return;
    }

    var link = target && target.closest('a[href^="#"]');
    if (link && nav.contains(link)) {
      var href = link.getAttribute('href');
      markActive(href);
      lastHash = href;
      revealActive();
    }
  });

  var mainContent = document.getElementById('main-content');
  if (mainContent && typeof MutationObserver === 'function') {
    var observer = new MutationObserver(function () {
      scheduleScrollSpy(true);
    });
    observer.observe(mainContent, { attributes: true, subtree: true, attributeFilter: ['class', 'hidden'] });
  }

  window.addEventListener('scroll', function () { scheduleScrollSpy(false); }, { passive: true });
  window.addEventListener('resize', function () { scheduleScrollSpy(true); });
  window.addEventListener('hashchange', function () { scheduleScrollSpy(true); });
  window.addEventListener('load', function () { scheduleScrollSpy(true); });
  applyScrollSpy(true);
});

lucide.createIcons();

(function initSmoothAnchors() {
  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest('a[href^="#"]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href.length < 2) return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    if (window.history && typeof window.history.replaceState === 'function') {
      try { window.history.replaceState(null, '', href); } catch (_) {}
    }
  });
})();

(function initFitTitlePairs() {
  function fitAll() {
    document.querySelectorAll('[data-fit-title-pair]').forEach(function (container) {
      var targetW = container.clientWidth;
      if (!targetW || targetW < 80) return;
      Array.prototype.slice.call(container.children).forEach(function (child) {
        if (window.getComputedStyle(child).display === 'none') return;
        child.style.fontSize = '';
        var basePx = parseFloat(window.getComputedStyle(child).fontSize);
        if (!basePx || basePx <= 0) return;
        var range = document.createRange();
        range.selectNodeContents(child);
        var w1 = range.getBoundingClientRect().width;
        if (!w1 || w1 <= 0) return;
        var nextPx = basePx * (targetW / w1);
        child.style.fontSize = nextPx.toFixed(2) + 'px';
        range.selectNodeContents(child);
        var w2 = range.getBoundingClientRect().width;
        if (w2 && w2 > 0) {
          child.style.fontSize = (nextPx * (targetW / w2)).toFixed(2) + 'px';
        }
      });
    });
  }

  var rafId = null;
  function scheduleFit() {
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(fitAll);
  }

  window.addEventListener('load', scheduleFit);
  window.addEventListener('resize', scheduleFit);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleFit);
  }
  scheduleFit();
})();

document.addEventListener('DOMContentLoaded', function () {
  if (typeof window.filterComponents !== 'function') {
    window.filterComponents = function (query) {
      var q = String(query || '').toLowerCase().trim();
      var sections = Array.prototype.slice.call(document.querySelectorAll('.ds-category-section'));
      if (!sections.length) return;
      sections.forEach(function (sec) {
        var cards = Array.prototype.slice.call(sec.querySelectorAll('.ds-card'));
        var visibleCount = 0;
        cards.forEach(function (card) {
          var hay = ((card.getAttribute('data-keywords') || '') + ' ' + card.textContent).toLowerCase();
          var match = !q || hay.indexOf(q) !== -1;
          card.classList.toggle('hidden', !match);
          if (match) visibleCount++;
        });
        sec.classList.toggle('hidden', q ? visibleCount === 0 : false);
      });
      if (typeof window.refreshSidebarSpy === 'function') window.refreshSidebarSpy();
    };
  }
});

document.addEventListener('keydown', function (event) {
  if ((event.metaKey || event.ctrlKey) && String(event.key || '').toLowerCase() === 'k') {
    var search = document.getElementById('component-search');
    if (search) {
      event.preventDefault();
      search.focus();
    }
  }
});

(function initGlobalSearchDropdown() {
  var DSM_SEARCH_INDEX = [
    // Pages du portail
    { title: 'Accueil du Design System', cat: 'Portail', url: 'index.html', kw: 'accueil home dsm introduction add maroc' },
    { title: 'Prise en main & Installation', cat: 'Guide', url: 'getting-started.html', kw: 'demarrer installation figma dev developpeur designer conformite' },
    { title: 'Fondamentaux visuels', cat: 'Catalogue', url: 'fundamentals.html', kw: 'fondations couleurs typographie grille tokens rtl' },
    { title: 'Catalogue des 54 composants UI', cat: 'Catalogue', url: 'components.html', kw: 'composants actions formulaires contenu statut navigation transverses' },
    { title: 'Modèles de pages (16 gabarits)', cat: 'Catalogue', url: 'page-templates.html', kw: 'modeles templates gabarits layout' },
    { title: 'Accessibilité WCAG 2.2', cat: 'Guide', url: 'accessibility.html', kw: 'accessibilite rgaa wcag contraste clavier aria focus' },
    { title: 'Ressources, Tokens JSON & Pack Intégrateur', cat: 'Ressources', url: 'resources.html', kw: 'ressources pack integrateur zip json figma icones logos playground' },
    { title: 'À propos & Gouvernance ADD', cat: 'Portail', url: 'about.html', kw: 'a propos gouvernance add contribuer changelog' },
    { title: 'Foire aux questions (FAQ)', cat: 'Aide', url: 'faq.html', kw: 'faq questions reponses aide' },
    { title: 'Contact & Assistance', cat: 'Aide', url: 'contact.html', kw: 'contact support assistance signalement' },
    // 6 Fondations
    { title: '1. Couleurs & Jetons', cat: 'Fondation', url: '1.comp-colors.html', kw: 'couleurs rouge vert or bleu tokens contrastes dark' },
    { title: '2. Typographie & Écritures', cat: 'Fondation', url: '2.comp-typography.html', kw: 'typographie polices jakarta cairo tifinagh amazighe arabe' },
    { title: '3. Espacements, Rayons & Élévation', cat: 'Fondation', url: '3.comp-layout-tokens.html', kw: 'espacement rayon ombre elevation tokens css' },
    { title: '4. Grille & Mise en page (12 col.)', cat: 'Fondation', url: '4.comp-grid-system.html', kw: 'grille grid 12 colonnes responsive container' },
    { title: '5. Bilinguisme FR / AR RTL & Amazighe', cat: 'Fondation', url: '5.comp-bilingual-rtl.html', kw: 'bilingue rtl dir arabe amazighe tifinagh' },
    { title: '6. Design Tokens CSS & JS', cat: 'Fondation', url: '6.comp-design-tokens.html', kw: 'design tokens variables css js tailwind' },
    // 6 Actions
    { title: '1.1 Bouton (Button)', cat: 'Actions', url: '1.1.comp-button.html', kw: 'bouton cta primary secondary action' },
    { title: '1.2 Groupe de boutons', cat: 'Actions', url: '1.2.comp-button-group.html', kw: 'groupe boutons toolbar actions' },
    { title: '1.3 Lien (Link)', cat: 'Actions', url: '1.3.comp-link.html', kw: 'lien hypertexte ancre externe navigation' },
    { title: '1.4 Retour en haut de page', cat: 'Actions', url: '1.4.comp-back-to-top.html', kw: 'retour haut top scroll bouton flottant' },
    { title: '1.5 Contrôle segmenté', cat: 'Actions', url: '1.5.comp-segmented.html', kw: 'segmente toggle switch vue' },
    { title: '1.6 Menu d\'actions (Dropdown)', cat: 'Actions', url: '1.6.comp-dropdown-menu.html', kw: 'dropdown menu actions contextuel utilisateur role menu' },
    // 15 Formulaires
    { title: '2.1 Champ de saisie (Text Input)', cat: 'Formulaires', url: '2.1.comp-text-input.html', kw: 'input texte champ formulaire cnie email' },
    { title: '2.2 Liste déroulante (Select)', cat: 'Formulaires', url: '2.2.comp-select.html', kw: 'select liste deroulante options ville province' },
    { title: '2.3 Case à cocher (Checkbox)', cat: 'Formulaires', url: '2.3.comp-checkbox.html', kw: 'checkbox case cocher choix multiple' },
    { title: '2.4 Bouton radio (Radio)', cat: 'Formulaires', url: '2.4.comp-radio.html', kw: 'radio choix unique carte' },
    { title: '2.5 Interrupteur (Toggle / Switch)', cat: 'Formulaires', url: '2.5.comp-toggle.html', kw: 'toggle switch interrupteur activer desactiver' },
    { title: '2.6 Téléversement de fichier', cat: 'Formulaires', url: '2.6.comp-file-upload.html', kw: 'upload fichier piece justificative pdf' },
    { title: '2.7 Barre de recherche', cat: 'Formulaires', url: '2.7.comp-search-bar.html', kw: 'recherche search bar autocompletion' },
    { title: '2.8 Mot de passe sécurisé', cat: 'Formulaires', url: '2.8.comp-password.html', kw: 'password mot de passe robustesse securite' },
    { title: '2.9 Sélecteur de date', cat: 'Formulaires', url: '2.9.comp-date-picker.html', kw: 'date calendrier naissance rendez-vous' },
    { title: '2.10 Code de vérification (OTP)', cat: 'Formulaires', url: '2.10.comp-otp.html', kw: 'otp code sms pin verification' },
    { title: '2.11 Curseur de plage (Range Slider)', cat: 'Formulaires', url: '2.11.comp-range-slider.html', kw: 'range slider curseur plage min max revenu' },
    { title: '2.12 Zone de texte (Textarea)', cat: 'Formulaires', url: '2.12.comp-textarea.html', kw: 'textarea zone texte motif reclamation compteur' },
    { title: '2.13 Autocomplétion (Combobox)', cat: 'Formulaires', url: '2.13.comp-combobox.html', kw: 'combobox autocompletion commune filtre suggestion' },
    { title: '2.14 Champ téléphone (+212 / Intl)', cat: 'Formulaires', url: '2.14.comp-phone-input.html', kw: 'telephone phone indicatif +212 maroc mre mobile sms' },
    { title: '2.15 Sélecteur de créneau horaire', cat: 'Formulaires', url: '2.15.comp-time-slot.html', kw: 'creneau horaire rendez-vous planning heure guichet' },
    // 11 Contenu
    { title: '3.1 Carte (Card)', cat: 'Contenu', url: '3.1.comp-card.html', kw: 'carte card article actualite demarche' },
    { title: '3.2 Tuile (Tile)', cat: 'Contenu', url: '3.2.comp-tile.html', kw: 'tuile tile raccourci service' },
    { title: '3.3 Tableau de données (Table)', cat: 'Contenu', url: '3.3.comp-table.html', kw: 'tableau table donnees tri filtre export csv' },
    { title: '3.4 Téléchargement de fichier', cat: 'Contenu', url: '3.4.comp-file-download.html', kw: 'telechargement fichier pdf document taille' },
    { title: '3.5 Encadré (Callout)', cat: 'Contenu', url: '3.5.comp-callout.html', kw: 'encadre callout conseil info' },
    { title: '3.6 Mise en exergue (Highlight)', cat: 'Contenu', url: '3.6.comp-highlight.html', kw: 'mise en exergue highlight bordure' },
    { title: '3.7 Citation (Quote)', cat: 'Contenu', url: '3.7.comp-quote.html', kw: 'citation quote discours institutionnel' },
    { title: '3.8 Média (Image / Vidéo)', cat: 'Contenu', url: '3.8.comp-media.html', kw: 'media image video legende ratio' },
    { title: '3.9 Transcription accessible', cat: 'Contenu', url: '3.9.comp-transcription.html', kw: 'transcription audio video sous-titres' },
    { title: '3.10 Pictogramme & Icône', cat: 'Contenu', url: '3.10.comp-pictogram.html', kw: 'pictogramme icone svg lucide' },
    { title: '3.11 Liste récapitulative (Summary List)', cat: 'Contenu', url: '3.11.comp-summary-list.html', kw: 'summary list recapitulatif synthese dl modifier' },
    // 9 Statut & retours
    { title: '4.1 Alerte (Alert)', cat: 'Statut', url: '4.1.comp-alert.html', kw: 'alerte succes erreur avertissement info' },
    { title: '4.2 Bandeau d\'avis important', cat: 'Statut', url: '4.2.comp-notice-banner.html', kw: 'bandeau avis maintenance alerte' },
    { title: '4.3 Badge', cat: 'Statut', url: '4.3.comp-badge.html', kw: 'badge statut nouveau publie' },
    { title: '4.4 Étiquette (Tag)', cat: 'Statut', url: '4.4.comp-tag.html', kw: 'tag etiquette filtre theme' },
    { title: '4.5 Info-bulle (Tooltip)', cat: 'Statut', url: '4.5.comp-tooltip.html', kw: 'tooltip info bulle aide' },
    { title: '4.6 Indicateur d\'étapes (Stepper)', cat: 'Statut', url: '4.6.comp-stepper.html', kw: 'stepper etapes progression formulaire' },
    { title: '4.7 Notification (Toast)', cat: 'Statut', url: '4.7.comp-toast.html', kw: 'toast notification feedback ephemere' },
    { title: '4.8 Indicateur de chargement / Progression', cat: 'Statut', url: '4.8.comp-progress.html', kw: 'progress barre chargement spinner skeleton' },
    { title: '4.9 État vide (Empty State)', cat: 'Statut', url: '4.9.comp-empty-state.html', kw: 'empty state etat vide aucun dossier tableau illustration' },
    // 8 Navigation
    { title: '5.1 Fil d\'Ariane (Breadcrumb)', cat: 'Navigation', url: '5.1.comp-breadcrumb.html', kw: 'breadcrumb fil ariane chemin' },
    { title: '5.2 Onglets (Tabs)', cat: 'Navigation', url: '5.2.comp-tabs.html', kw: 'tabs onglets panneau' },
    { title: '5.3 Accordéon (Accordion)', cat: 'Navigation', url: '5.3.comp-accordion.html', kw: 'accordeon faq deplier' },
    { title: '5.4 Pagination', cat: 'Navigation', url: '5.4.comp-pagination.html', kw: 'pagination pages suivant precedent' },
    { title: '5.5 Liens d\'évitement (Skip links)', cat: 'Navigation', url: '5.5.comp-skip-links.html', kw: 'skip links evitement clavier accessibilite' },
    { title: '5.6 Sélecteur de langue', cat: 'Navigation', url: '5.6.comp-lang-selector.html', kw: 'langue selecteur fr ar amz en' },
    { title: '5.7 Menu latéral (Side menu)', cat: 'Navigation', url: '5.7.comp-side-menu.html', kw: 'menu lateral sidebar navigation' },
    { title: '5.8 Table des matières (ToC)', cat: 'Navigation', url: '5.8.comp-toc.html', kw: 'table matieres sommaire ancre' },
    // 5 Transverses
    { title: '6.1 Fenêtre modale (Modal)', cat: 'Transverse', url: '6.1.comp-modal.html', kw: 'modal dialogue confirmation' },
    { title: '6.2 Paramètres d\'affichage', cat: 'Transverse', url: '6.2.comp-display-settings.html', kw: 'affichage theme clair sombre contraste' },
    { title: '6.3 Consentement aux cookies', cat: 'Transverse', url: '6.3.comp-cookie.html', kw: 'cookies consentement rgpd cndp' },
    { title: '6.4 Partage social', cat: 'Transverse', url: '6.4.comp-share.html', kw: 'partage lien reseaux copier' },
    { title: '6.5 Tiroir latéral (Drawer)', cat: 'Transverse', url: '6.5.comp-drawer.html', kw: 'drawer tiroir lateral panneau filtres' },
    // 16 Modèles de page
    { title: '1. En-tête officiel (Header)', cat: 'Modèle', url: '1.comp-header.html', kw: 'header entete bandeau souverain' },
    { title: '2. Bloc de marque (Brand)', cat: 'Modèle', url: '2.comp-brand.html', kw: 'logo marque ministere armoiries' },
    { title: '3. Méga-menu principal', cat: 'Modèle', url: '3.comp-mega-menu.html', kw: 'mega menu navigation' },
    { title: '4. Pied de page (Footer)', cat: 'Modèle', url: '4.comp-footer.html', kw: 'footer pied page mentions' },
    { title: '5. Bannière d\'accueil', cat: 'Modèle', url: '5.comp-layout-home.html', kw: 'accueil hero banniere portail' },
    { title: '6. Grille des services', cat: 'Modèle', url: '6.comp-layout-services.html', kw: 'services teleservices grille' },
    { title: '7. Liste des actualités', cat: 'Modèle', url: '7.comp-layout-news.html', kw: 'actualites presse articles' },
    { title: '8. Page d\'article', cat: 'Modèle', url: '8.comp-layout-articles.html', kw: 'article edito lecture' },
    { title: '9. Diaporamas & Carrousel', cat: 'Modèle', url: '9.comp-layout-sliders.html', kw: 'carrousel slider diaporama' },
    { title: '10. Chiffres clés (KPI)', cat: 'Modèle', url: '10.comp-layout-stats.html', kw: 'statistiques kpi chiffres' },
    { title: '11. Modèle de FAQ', cat: 'Modèle', url: '11.comp-layout-faq.html', kw: 'faq modele questions' },
    { title: '12. Bibliothèque de documents', cat: 'Modèle', url: '12.comp-layout-documents.html', kw: 'documents pdf lois circulaires' },
    { title: '13. Page de contact', cat: 'Modèle', url: '13.comp-layout-contact.html', kw: 'contact carte coordonnees' },
    { title: '14. Pages d\'erreur (404 / 503)', cat: 'Modèle', url: '14.comp-layout-errors.html', kw: 'erreur 404 503 maintenance introuvable' },
    { title: '15. Résultats de recherche (avec résultat néant)', cat: 'Modèle', url: '15.comp-layout-search-results.html', kw: 'recherche resultats neant zero aucun facettes' },
    { title: '16. Suivi de dossier & Récépissé', cat: 'Modèle', url: '16.comp-layout-tracking.html', kw: 'suivi dossier recepisse horodate passeport' }
  ];

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var input = document.getElementById('component-search');
    if (!input) return;
    var outerWrap = input.closest('.hidden.md\\:flex') || input.parentElement;
    if (!outerWrap) return;
    outerWrap.classList.add('relative');

    var panel = document.createElement('div');
    panel.id = 'global-search-dropdown';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Résultats de recherche cliquables');
    panel.className = 'hidden absolute top-full inset-x-0 mt-1.5 z-50 rounded-xl bg-white dark:bg-slate-900 border border-ma-atlas-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden';
    outerWrap.appendChild(panel);

    var activeIdx = -1;

    function closePanel() {
      panel.classList.add('hidden');
      activeIdx = -1;
    }

    function updateHighlight() {
      var links = panel.querySelectorAll('a[data-search-result]');
      links.forEach(function (a, i) {
        var on = i === activeIdx;
        a.classList.toggle('bg-ma-royal-green-50', on);
        a.classList.toggle('dark:bg-slate-800', on);
      });
    }

    function renderResults(raw) {
      var q = norm(raw).trim();
      if (!q) {
        closePanel();
        return;
      }
      var terms = q.split(/\s+/).filter(Boolean);
      var matches = DSM_SEARCH_INDEX.filter(function (item) {
        var hay = norm(item.title + ' ' + item.cat + ' ' + item.kw);
        return terms.every(function (t) { return hay.indexOf(t) !== -1; });
      }).slice(0, 8);

      activeIdx = -1;
      if (matches.length) {
        var rows = matches.map(function (item) {
          return '<a data-search-result href="' + item.url + '" class="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs hover:bg-ma-theme-50/70 dark:hover:bg-slate-800 border-b border-ma-atlas-slate-100 dark:border-slate-800 last:border-b-0 transition gov-focus">' +
            '<span class="min-w-0 flex-1">' +
              '<span class="block font-bold text-ma-atlas-slate-900 dark:text-white truncate">' + escapeHtml(item.title) + '</span>' +
              '<span class="block text-[10px] font-mono text-ma-atlas-slate-500 dark:text-slate-400 truncate">' + escapeHtml(item.url) + '</span>' +
            '</span>' +
            '<span class="shrink-0 inline-flex items-center gap-1.5">' +
              '<span class="px-2 py-0.5 rounded bg-ma-atlas-slate-100 dark:bg-slate-800 text-[10px] font-bold text-ma-atlas-slate-700 dark:text-slate-300">' + escapeHtml(item.cat) + '</span>' +
              '<span class="text-ma-royal-green-700 dark:text-emerald-400 font-bold" aria-hidden="true">→</span>' +
            '</span>' +
          '</a>';
        }).join('');
        panel.innerHTML =
          '<div class="px-3.5 py-2 bg-ma-atlas-slate-50 dark:bg-slate-800/80 border-b border-ma-atlas-slate-200 dark:border-slate-700 flex items-center justify-between text-[11px] text-ma-atlas-slate-500 dark:text-slate-400">' +
            '<span><strong>' + matches.length + '</strong> résultat' + (matches.length > 1 ? 's' : '') + ' cliquable' + (matches.length > 1 ? 's' : '') + '</span>' +
            '<a href="components.html" class="font-bold text-ma-royal-green-700 dark:text-emerald-400 hover:underline">Tout le catalogue</a>' +
          '</div>' +
          '<div class="max-h-80 overflow-y-auto">' + rows + '</div>';
      } else {
        panel.innerHTML =
          '<div class="p-4 text-center space-y-2 text-xs">' +
            '<p class="font-bold text-ma-atlas-slate-900 dark:text-white">Résultat néant : aucun élément trouvé pour « ' + escapeHtml(raw.trim()) + ' »</p>' +
            '<p class="text-[11px] text-ma-atlas-slate-500 dark:text-slate-400">Essayez un autre mot-clé ou parcourez le catalogue complet.</p>' +
            '<div class="flex flex-wrap justify-center gap-2 pt-1">' +
              '<a data-search-result href="components.html" class="px-3 py-1.5 rounded-lg bg-ma-theme-700 text-white font-bold text-[11px] hover:bg-ma-theme-800 transition">54 Composants</a>' +
              '<a data-search-result href="page-templates.html" class="px-3 py-1.5 rounded-lg border border-ma-atlas-slate-300 dark:border-slate-700 font-semibold text-[11px] hover:bg-ma-atlas-slate-50 dark:hover:bg-slate-800 transition">16 Modèles</a>' +
            '</div>' +
          '</div>';
      }
      panel.classList.remove('hidden');
    }

    input.addEventListener('input', function () {
      renderResults(input.value);
    });
    input.addEventListener('focus', function () {
      if (input.value.trim()) renderResults(input.value);
    });
    input.addEventListener('keydown', function (e) {
      if (panel.classList.contains('hidden')) return;
      var links = panel.querySelectorAll('a[data-search-result]');
      if (e.key === 'Escape') {
        closePanel();
        return;
      }
      if (!links.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % links.length;
        updateHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + links.length) % links.length;
        updateHighlight();
      } else if (e.key === 'Enter' && activeIdx >= 0 && links[activeIdx]) {
        e.preventDefault();
        links[activeIdx].click();
      } else if (e.key === 'Enter' && links[0] && !input.closest('form')) {
        e.preventDefault();
        links[0].click();
      }
    });

    document.addEventListener('click', function (e) {
      if (!outerWrap.contains(e.target)) closePanel();
    });
  });
})();

(function initFloatingBackToTop() {
  function setup() {
    var slot = document.querySelector('[data-back-to-top-slot]');
    var btn = slot ? slot.querySelector('[data-back-to-top]') : document.querySelector('[data-back-to-top]');
    if (!slot || !btn) return;

    var rafId = null;
    function update() {
      rafId = null;
      var slotRect = slot.getBoundingClientRect();
      var atBottom = (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8);
      var slotVisibleInFooter = slotRect.bottom <= window.innerHeight - 10;
      btn.classList.toggle('is-floating', !(atBottom || slotVisibleInFooter));
    }

    function schedule() {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', update);
    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();

// ==========================================
// HELPERS PARTAGÉS : FILTRES CATALOGUE & 5 NOUVEAUX COMPOSANTS (1.6, 2.14, 2.15, 3.11, 4.9)
// ==========================================
(function initExtendedComponentHelpers() {
  if (typeof window.showToast !== 'function') {
    window.showToast = function (message, type) {
      var container = document.getElementById('toast-container');
      if (!container) return;
      var toast = document.createElement('div');
      var styles = {
        success: 'bg-ma-royal-green-800 border-ma-royal-green-600 text-white',
        info: 'bg-ma-atlas-slate-900 border-ma-ocean-blue-500 text-white',
        warning: 'bg-amber-600 border-amber-400 text-white',
        error: 'bg-ma-heritage-red-700 border-ma-heritage-red-500 text-white'
      };
      toast.className = 'pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-semibold transition-all duration-300 ' + (styles[type || 'info'] || styles.info);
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
    };
  }
  function notifyToast(msg, type) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg, type || 'info');
    }
  }

  // Fallback category filter for components.html
  var currentCategory = 'all';
  if (typeof window.selectCategoryFilter !== 'function') {
    window.selectCategoryFilter = function (cat) {
      currentCategory = cat || 'all';
      document.querySelectorAll('.cat-filter-btn').forEach(function (btn) {
        var on = btn.getAttribute('data-cat-btn') === currentCategory;
        btn.classList.toggle('bg-ma-atlas-slate-900', on);
        btn.classList.toggle('dark:bg-white', on);
        btn.classList.toggle('text-white', on);
        btn.classList.toggle('dark:text-slate-900', on);
        btn.classList.toggle('font-bold', on);
        btn.classList.toggle('bg-white', !on);
        btn.classList.toggle('dark:bg-slate-900', !on);
        btn.classList.toggle('border', !on);
        btn.classList.toggle('border-ma-atlas-slate-200', !on);
        btn.classList.toggle('dark:border-slate-700', !on);
        btn.classList.toggle('text-ma-atlas-slate-700', !on);
        btn.classList.toggle('dark:text-slate-300', !on);
        btn.classList.toggle('font-semibold', !on);
      });
      var totalVisible = 0;
      document.querySelectorAll('.ds-category-section').forEach(function (sec) {
        var secCat = sec.getAttribute('data-cat-section');
        var allowed = currentCategory === 'all' || currentCategory === secCat;
        var vis = 0;
        sec.querySelectorAll('.ds-card').forEach(function (card) {
          card.classList.toggle('hidden', !allowed);
          if (allowed) { vis++; totalVisible++; }
        });
        sec.classList.toggle('hidden', vis === 0);
      });
      var vc = document.getElementById('visible-count');
      if (vc) vc.textContent = String(totalVisible);
      var empty = document.getElementById('empty-search-state');
      if (empty) empty.classList.toggle('hidden', totalVisible > 0);
      if (typeof window.refreshSidebarSpy === 'function') window.refreshSidebarSpy();
    };
  }
  if (typeof window.resetAllFilters !== 'function') {
    window.resetAllFilters = function () {
      var input = document.getElementById('component-search');
      if (input) input.value = '';
      if (typeof window.selectCategoryFilter === 'function') window.selectCategoryFilter('all');
    };
  }

  // 1.6 Menu d'actions (Dropdown Menu)
  function isDsMenuHidden(menu) {
    return !menu || menu.hidden || menu.classList.contains('hidden');
  }

  function setDsMenuOpen(btn, menu, open) {
    if (btn) btn.setAttribute('aria-expanded', String(!!open));
    if (menu) {
      menu.hidden = !open;
      menu.classList.toggle('hidden', !open);
    }
  }

  function getDsTrigger(wrap) {
    return wrap && (wrap.querySelector('[data-ds-dropdown-trigger]') || wrap.querySelector('[aria-haspopup="menu"]'));
  }

  function closeAllDsDropdowns(exceptWrap) {
    document.querySelectorAll('[data-ds-dropdown]').forEach(function (wrap) {
      if (exceptWrap && wrap === exceptWrap) return;
      var btn = getDsTrigger(wrap);
      var menu = wrap.querySelector('[data-ds-dropdown-menu]');
      setDsMenuOpen(btn, menu, false);
    });
  }

  window.toggleDsDropdown = function (btn, event) {
    if (event) event.stopPropagation();
    var wrap = btn && btn.closest('[data-ds-dropdown]');
    if (!wrap) return;
    var menu = wrap.querySelector('[data-ds-dropdown-menu]');
    if (!menu) return;
    var willOpen = isDsMenuHidden(menu);
    closeAllDsDropdowns(wrap);
    setDsMenuOpen(btn, menu, willOpen);
    if (willOpen) {
      var firstItem = menu.querySelector('[role="menuitem"]:not([disabled])');
      if (firstItem) firstItem.focus();
    }
  };

  window.selectDsDropdownAction = function (item, feedbackOrLabel, maybeLabel, maybeLang) {
    var wrap = item && item.closest('[data-ds-dropdown]');
    var hasSeparateFeedback = typeof maybeLabel === 'string';
    var feedbackId = hasSeparateFeedback ? feedbackOrLabel : null;
    var label = hasSeparateFeedback ? maybeLabel : feedbackOrLabel;
    var lang = maybeLang || ((item && item.closest('[dir="rtl"]')) ? 'ar' : 'fr');

    closeAllDsDropdowns();
    var trigger = getDsTrigger(wrap);
    if (trigger) trigger.focus();

    var out = feedbackId ? document.getElementById(feedbackId) : null;
    if (!out && wrap && wrap.parentElement) {
      out = wrap.parentElement.querySelector('[data-ds-dropdown-status]');
    }
    if (out) out.textContent = label;
    notifyToast((lang === 'ar' ? 'تم اختيار الإجراء : ' : 'Action déclenchée : ') + label, 'success');
  };

  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest('[data-ds-dropdown]')) {
      closeAllDsDropdowns();
    }
  });

  document.addEventListener('keydown', function (e) {
    var active = document.activeElement;
    var wrap = active && active.closest && active.closest('[data-ds-dropdown]');
    if (!wrap) {
      if (e.key === 'Escape') closeAllDsDropdowns();
      return;
    }
    var menu = wrap.querySelector('[data-ds-dropdown-menu]');
    var trigger = getDsTrigger(wrap);
    if (isDsMenuHidden(menu)) return;
    var items = Array.prototype.slice.call(menu.querySelectorAll('[role="menuitem"]:not([disabled])'));
    if (!items.length) return;
    var idx = items.indexOf(active);
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAllDsDropdowns();
      if (trigger) trigger.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1) % items.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length].focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0].focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1].focus();
    }
  });

  // 2.5 Interrupteur interactif (Toggle Switch · état par défaut uniquement)
  window.toggleDemoSwitch = function (btn, lang) {
    if (!btn || btn.disabled) return;
    var next = btn.getAttribute('aria-checked') !== 'true';
    btn.setAttribute('aria-checked', String(next));
    btn.classList.toggle('bg-ma-royal-green-700', next);
    btn.classList.toggle('bg-ma-atlas-slate-300', !next);
    btn.classList.toggle('dark:bg-slate-600', !next);
    var knob = btn.querySelector('[data-switch-knob]') || btn.querySelector('span');
    var isRtl = lang === 'ar' || !!btn.closest('[dir="rtl"]');
    if (knob) {
      knob.classList.remove('translate-x-5', '-translate-x-5');
      if (next) knob.classList.add(isRtl ? '-translate-x-5' : 'translate-x-5');
    }
    var row = btn.closest('div');
    var labelEl = row ? row.querySelector('[data-switch-label]') : null;
    if (labelEl) {
      labelEl.textContent = isRtl
        ? (next ? '1. مفعّل (On)' : '1. متوقف (افتراضي)')
        : (next ? '1. On (Activé)' : '1. Off (Default)');
      labelEl.classList.toggle('text-ma-royal-green-700', next);
      labelEl.classList.toggle('dark:text-emerald-400', next);
      labelEl.classList.toggle('font-bold', next);
    }
  };

  // 2.6 Téléversement de fichier (Dropzone réelle + simulation)
  window.openFileUploadPicker = function (inputId) {
    var input = document.getElementById(inputId || 'file-upload-input-default');
    if (input) input.click();
  };

  window.handleFileUploadChange = function (input, listId, lang) {
    var list = document.getElementById(listId || 'uploaded-files-list');
    if (!input || !input.files || !input.files.length || !list) return;
    Array.prototype.slice.call(input.files).forEach(function (file) {
      var kb = Math.max(1, Math.round(file.size / 1024));
      var sizeText = kb >= 1024 ? (kb / 1024).toFixed(1) + (lang === 'ar' ? ' ميغابايت' : ' Mo') : kb + (lang === 'ar' ? ' كيلوبايت' : ' Ko');
      var div = document.createElement('div');
      div.className = 'flex items-center justify-between gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs';
      var left = document.createElement('span');
      left.className = 'font-medium flex items-center gap-2 min-w-0 truncate';
      left.innerHTML = '<i data-lucide="file-check" class="w-4 h-4 text-ma-royal-green-700 shrink-0"></i>';
      var nameNode = document.createElement('span');
      nameNode.className = 'truncate';
      nameNode.textContent = file.name + ' (' + sizeText + ') — ' + (lang === 'ar' ? 'مقبول' : 'Validé');
      left.appendChild(nameNode);
      var rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'text-ma-atlas-slate-400 hover:text-red-600 shrink-0 gov-focus rounded';
      rm.setAttribute('aria-label', lang === 'ar' ? 'حذف الملف' : 'Supprimer le fichier');
      rm.innerHTML = '<i data-lucide="x" class="w-4 h-4"></i>';
      rm.addEventListener('click', function () { div.remove(); });
      div.appendChild(left);
      div.appendChild(rm);
      list.appendChild(div);
    });
    input.value = '';
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
    notifyToast(lang === 'ar' ? 'تم تحميل الملف بنجاح' : 'Fichier téléversé avec succès', 'success');
  };

  if (typeof window.simulateFileUpload !== 'function') {
    window.simulateFileUpload = function (listId, lang) {
      var list = document.getElementById(listId || 'uploaded-files-list');
      if (!list) return;
      var div = document.createElement('div');
      div.className = 'flex items-center justify-between gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs';
      div.innerHTML = '<span class="font-medium flex items-center gap-2"><i data-lucide="file-check" class="w-4 h-4 text-ma-royal-green-700 shrink-0"></i> Justificatif_' + Math.floor(Math.random() * 900 + 100) + '.pdf (850 Ko) — ' + (lang === 'ar' ? 'مقبول' : 'Validé') + '</span><button type="button" onclick="this.parentElement.remove()" class="text-ma-atlas-slate-400 hover:text-red-600" aria-label="Supprimer"><i data-lucide="x" class="w-4 h-4"></i></button>';
      list.appendChild(div);
      if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
      notifyToast(lang === 'ar' ? 'تم تحميل الملف بنجاح' : 'Fichier téléversé avec succès', 'success');
    };
  }

  // 2.8 Mot de passe (œil + robustesse)
  window.togglePasswordVisibility = function (id, btn) {
    var inp = document.getElementById(id || 'demo-password');
    if (!inp) return;
    var show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    var toggleBtn = btn || (inp.parentElement && inp.parentElement.querySelector('button[aria-label]'));
    if (toggleBtn) {
      var isRtl = !!toggleBtn.closest('[dir="rtl"]');
      toggleBtn.setAttribute('aria-pressed', String(show));
      toggleBtn.setAttribute('aria-label', isRtl ? (show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور') : (show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'));
      var oldIcon = toggleBtn.querySelector('svg, i[data-lucide]');
      if (oldIcon) {
        var newIcon = document.createElement('i');
        newIcon.setAttribute('data-lucide', show ? 'eye-off' : 'eye');
        newIcon.className = 'w-4 h-4';
        newIcon.setAttribute('aria-hidden', 'true');
        oldIcon.replaceWith(newIcon);
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons({ nodes: [toggleBtn] });
        }
      }
    }
  };

  window.checkPasswordStrength = function (val, labelId, lang) {
    var lbl = document.getElementById(labelId || 'pwd-strength-label');
    if (!lbl) return;
    var s = String(val || '');
    var ar = lang === 'ar';
    if (s.length >= 10) {
      lbl.textContent = ar ? 'القوة: عالية' : 'Robustesse : Élevée';
      lbl.className = 'text-[11px] font-bold text-ma-royal-green-700 dark:text-emerald-400';
    } else if (s.length >= 6) {
      lbl.textContent = ar ? 'القوة: متوسطة' : 'Robustesse : Moyenne';
      lbl.className = 'text-[11px] font-bold text-amber-600';
    } else {
      lbl.textContent = ar ? 'القوة: ضعيفة' : 'Robustesse : Faible';
      lbl.className = 'text-[11px] font-bold text-ma-heritage-red-600';
    }
  };

  // 2.9 Calendrier inline & double calendrier plage de dates (Flatpickr CDN)
  function initFlatpickrDemos() {
    if (typeof window.flatpickr !== 'function') return;
    var frLoc = (window.flatpickr.l10ns && window.flatpickr.l10ns.fr) || 'default';
    var arLoc = (window.flatpickr.l10ns && window.flatpickr.l10ns.ar) || 'default';

    function setupFp(id, opts, outId, emptyText, prefixText) {
      var el = document.getElementById(id);
      if (!el || el._flatpickr) return;
      var out = outId ? document.getElementById(outId) : null;
      opts.onChange = function (dates, dateStr) {
        if (!out) return;
        out.textContent = dateStr ? (prefixText + dateStr) : emptyText;
      };
      window.flatpickr(el, opts);
    }

    setupFp('date-inline-fr', { inline: true, locale: frLoc, dateFormat: 'd/m/Y', defaultDate: 'today' }, 'date-inline-output-fr', 'Sélectionnez une date', 'Date sélectionnée : ');
    setupFp('date-inline-ar', { inline: true, locale: arLoc, dateFormat: 'd/m/Y', defaultDate: 'today' }, 'date-inline-output-ar', 'اختر تاريخاً', 'التاريخ المختار : ');
    setupFp('date-range-double-fr', { mode: 'range', showMonths: 2, locale: frLoc, dateFormat: 'd/m/Y' }, 'date-range-output-fr', 'Sélectionnez une date de début et de fin', 'Période : ');
    setupFp('date-range-double-ar', { mode: 'range', showMonths: 2, locale: arLoc, dateFormat: 'd/m/Y' }, 'date-range-output-ar', 'اختر تاريخ البداية والنهاية', 'الفترة : ');
  }

  // 2.11 Curseur de plage
  window.updateIncomeRange = function (changed) {
    var minEl = document.getElementById('income-min');
    var maxEl = document.getElementById('income-max');
    var track = document.getElementById('income-range-track');
    var out = document.getElementById('income-output');
    if (!minEl || !maxEl || !track || !out) return;
    var lo = Number(minEl.value);
    var hi = Number(maxEl.value);
    if (lo > hi) {
      if (changed === 'min') { lo = hi; minEl.value = lo; }
      else if (changed === 'max') { hi = lo; maxEl.value = hi; }
    }
    var minLimit = Number(minEl.min);
    var maxLimit = Number(minEl.max);
    var span = (maxLimit - minLimit) || 1;
    var pct = function (v) { return ((v - minLimit) / span) * 100; };
    track.style.left = pct(lo) + '%';
    track.style.width = (pct(hi) - pct(lo)) + '%';
    if (lo === hi && lo >= maxLimit) {
      minEl.style.zIndex = '4';
      maxEl.style.zIndex = '3';
    } else {
      minEl.style.zIndex = changed === 'min' ? '4' : '3';
      maxEl.style.zIndex = changed === 'min' ? '3' : '4';
    }
    var fmt = function (v) { return Number(v).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' '); };
    out.textContent = fmt(lo) + ' – ' + fmt(hi) + ' DH';
  };

  window.updateChildrenRange = function () {
    var el = document.getElementById('children-count');
    var track = document.getElementById('children-range-track');
    var out = document.getElementById('children-count-output');
    if (!el || !track || !out) return;
    var span = (Number(el.max) - Number(el.min)) || 1;
    var pct = ((Number(el.value) - Number(el.min)) / span) * 100;
    track.style.width = pct + '%';
    out.textContent = el.value;
  };

  // 2.12 Zone de texte (Textarea)
  window.updateTextareaCounter = function (el, outId, max) {
    var out = document.getElementById(outId);
    if (!el || !out) return;
    var limit = Number(max) || 500;
    var len = el.value.length;
    out.textContent = len + ' / ' + limit;
    out.classList.toggle('text-ma-heritage-red-600', len >= limit);
    out.classList.toggle('text-amber-600', len >= limit * 0.85 && len < limit);
  };

  // 2.13 Autocomplétion (Combobox)
  window.toggleComboboxList = function (lang, forceOpen) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var list = document.getElementById('combobox-list' + suffix);
    var input = document.getElementById('combobox-input' + suffix);
    if (!list || !input) return;
    var open = typeof forceOpen === 'boolean' ? forceOpen : list.classList.contains('hidden');
    list.classList.toggle('hidden', !open);
    input.setAttribute('aria-expanded', String(open));
  };

  window.filterCombobox = function (lang) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var input = document.getElementById('combobox-input' + suffix);
    var list = document.getElementById('combobox-list' + suffix);
    var empty = document.getElementById('combobox-empty' + suffix);
    if (!input || !list) return;
    var q = input.value.trim().toLowerCase();
    var count = 0;
    list.querySelectorAll('[data-combobox-option]').forEach(function (opt) {
      var match = !q || opt.textContent.toLowerCase().includes(q);
      opt.classList.toggle('hidden', !match);
      if (match) count++;
    });
    if (empty) empty.classList.toggle('hidden', count > 0);
    list.classList.remove('hidden');
    input.setAttribute('aria-expanded', 'true');
  };

  window.selectComboboxOption = function (lang, value) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var input = document.getElementById('combobox-input' + suffix);
    var list = document.getElementById('combobox-list' + suffix);
    var chosen = document.getElementById('combobox-selected' + suffix);
    if (input) {
      input.value = value;
      input.setAttribute('aria-expanded', 'false');
    }
    if (list) list.classList.add('hidden');
    if (chosen) chosen.textContent = value;
    notifyToast((lang === 'ar' ? 'تم اختيار : ' : 'Sélection confirmée : ') + value, 'success');
  };

  document.addEventListener('click', function (e) {
    ['', '-ar'].forEach(function (suffix) {
      var list = document.getElementById('combobox-list' + suffix);
      var input = document.getElementById('combobox-input' + suffix);
      if (!list || !input || list.classList.contains('hidden')) return;
      var wrap = input.closest('.relative');
      if (wrap && !wrap.contains(e.target)) {
        list.classList.add('hidden');
        input.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // 2.14 Champ téléphone (+212 / International · chiffres uniquement)
  var PHONE_SPECS = {
    '+212': { placeholder: '612345678', min: 9, max: 9, hintFr: 'Maroc (+212) : 9 chiffres après l’indicatif (06 / 07 / 05)', hintAr: 'المغرب (+212) : 9 أرقام بدون الصفر الأول (06 / 07 / 05)' },
    '+33':  { placeholder: '612345678', min: 9, max: 9, hintFr: 'France (+33) : 9 chiffres sans le 0 initial', hintAr: 'فرنسا (+33) : 9 أرقام بدون الصفر الأول' },
    '+34':  { placeholder: '612345678', min: 9, max: 9, hintFr: 'Espagne (+34) : 9 chiffres', hintAr: 'إسبانيا (+34) : 9 أرقام' },
    '+32':  { placeholder: '470123456', min: 8, max: 9, hintFr: 'Belgique (+32) : 8 à 9 chiffres sans le 0 initial', hintAr: 'بلجيكا (+32) : 8 إلى 9 أرقام' },
    '+39':  { placeholder: '3123456789', min: 9, max: 10, hintFr: 'Italie (+39) : 9 à 10 chiffres', hintAr: 'إيطاليا (+39) : 9 إلى 10 أرقام' }
  };

  window.enforcePhoneKey = function (e) {
    if (!e) return true;
    if (e.ctrlKey || e.metaKey || e.altKey) return true;
    var nav = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    if (nav.indexOf(e.key) !== -1) return true;
    if (/^[0-9]$/.test(e.key)) return true;
    e.preventDefault();
    return false;
  };

  window.restrictPhoneDigits = function (input) {
    if (!input) return;
    var cleaned = String(input.value || '').replace(/\D+/g, '');
    if (input.value !== cleaned) input.value = cleaned;
  };

  window.updatePhoneDemo = function (lang) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var codeEl = document.getElementById('phone-country' + suffix);
    var inputEl = document.getElementById('phone-number' + suffix);
    var hintEl = document.getElementById('phone-hint' + suffix);
    var statusEl = document.getElementById('phone-status' + suffix);
    if (!codeEl || !inputEl) return;
    window.restrictPhoneDigits(inputEl);
    var code = codeEl.value || '+212';
    var spec = PHONE_SPECS[code] || PHONE_SPECS['+212'];
    inputEl.placeholder = spec.placeholder;
    if (hintEl) hintEl.textContent = lang === 'ar' ? spec.hintAr : spec.hintFr;
    var digits = inputEl.value.replace(/\D+/g, '').replace(/^0/, '');
    if (!digits) {
      if (statusEl) {
        statusEl.textContent = lang === 'ar' ? 'في انتظار إدخال الرقم...' : 'En attente de saisie';
        statusEl.className = 'text-[11px] font-medium text-ma-atlas-slate-500 dark:text-slate-400';
      }
      return;
    }
    var valid = digits.length >= spec.min && digits.length <= spec.max;
    if (statusEl) {
      if (valid) {
        statusEl.textContent = (lang === 'ar' ? 'صيغة معتمدة : ' : 'Format E.164 valide : ') + code + ' ' + digits;
        statusEl.className = 'text-[11px] font-bold text-ma-royal-green-700 dark:text-emerald-400';
      } else {
        statusEl.textContent = lang === 'ar'
          ? ('أدخل ' + spec.min + ' أرقام (' + digits.length + ' حالياً)')
          : ('Saisissez ' + spec.min + (spec.max > spec.min ? '–' + spec.max : '') + ' chiffres (' + digits.length + ' saisis)');
        statusEl.className = 'text-[11px] font-bold text-amber-600 dark:text-amber-400';
      }
    }
  };

  // 2.15 Sélecteur de créneau horaire (Time Slot Picker)
  window.filterTimeSlotPeriod = function (lang, period, tabBtn) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var wrap = document.getElementById('timeslot-grid' + suffix);
    if (!wrap) return;
    if (tabBtn && tabBtn.parentElement) {
      tabBtn.parentElement.querySelectorAll('[data-period-btn]').forEach(function (b) {
        var on = b === tabBtn;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('bg-ma-royal-green-700', on);
        b.classList.toggle('text-white', on);
        b.classList.toggle('bg-ma-atlas-slate-100', !on);
        b.classList.toggle('dark:bg-slate-800', !on);
        b.classList.toggle('text-ma-atlas-slate-700', !on);
        b.classList.toggle('dark:text-slate-300', !on);
      });
    }
    wrap.querySelectorAll('[data-slot-period]').forEach(function (slot) {
      var show = period === 'all' || slot.getAttribute('data-slot-period') === period;
      slot.classList.toggle('hidden', !show);
    });
  };

  window.selectTimeSlot = function (btn, lang) {
    if (!btn || btn.disabled) return;
    var suffix = lang === 'ar' ? '-ar' : '';
    var isAr = lang === 'ar';
    var group = btn.closest('[role="radiogroup"]');
    if (group) {
      group.querySelectorAll('[role="radio"]:not([disabled])').forEach(function (r) {
        var on = r === btn;
        r.setAttribute('aria-checked', String(on));
        r.classList.toggle('border-ma-royal-green-700', on);
        r.classList.toggle('bg-ma-royal-green-50', on);
        r.classList.toggle('dark:bg-emerald-950/60', on);
        r.classList.toggle('text-ma-royal-green-800', on);
        r.classList.toggle('dark:text-emerald-200', on);
        r.classList.toggle('ring-2', on);
        r.classList.toggle('ring-ma-royal-green-700/25', on);
        r.classList.toggle('border-ma-atlas-slate-200', !on);
        r.classList.toggle('dark:border-slate-700', !on);
        r.classList.toggle('bg-white', !on);
        r.classList.toggle('dark:bg-slate-800', !on);

        var badge = r.querySelector('[data-slot-badge]');
        if (badge) {
          badge.textContent = isAr ? (on ? 'مختار' : 'متاح') : (on ? 'Sélectionné' : 'Disponible');
          badge.className = on
            ? 'mt-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-ma-royal-green-700 text-white'
            : 'mt-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-ma-royal-green-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
        }
      });
    }
    var val = btn.getAttribute('data-slot-value') || btn.textContent.trim();
    var out = document.getElementById('timeslot-selected' + suffix);
    if (out) out.textContent = val;
    notifyToast((isAr ? 'تم حجز الموعد : ' : 'Créneau sélectionné : ') + val, 'success');
  };

  // 3.3 Tableau d'administration (paginé + export CSV)
  var TABLE_PAGE_SIZE = 5;
  var tablePageNum = 1;
  var adminRecords = [
    { id: 'MA-2026-8812', citizen: 'Youssef Benali (AB451290)', service: 'Extrait Acte de Naissance', region: 'Rabat-Salé-Kénitra', status: 'Validé' },
    { id: 'MA-2026-8809', citizen: 'ATLAS TECH (ICE: ...0045)', service: 'Certificat Négatif OMPIC', region: 'Casablanca-Settat', status: 'En cours' },
    { id: 'MA-2026-8794', citizen: 'Fatima El Idrissi (K781234)', service: 'Casier Judiciaire (Fiche 3)', region: 'Marrakech-Safi', status: 'Complément' },
    { id: 'MA-2026-8761', citizen: 'Karim Tazi (D901245)', service: 'Passeport Biométrique', region: 'Fès-Meknès', status: 'Validé' },
    { id: 'MA-2026-8758', citizen: 'Leila Amrani (S334567)', service: 'Acte de Mariage', region: 'Tanger-Tétouan-Al Hoceïma', status: 'En cours' },
    { id: 'MA-2026-8742', citizen: 'Omar Berrada (ICE: ...7812)', service: 'Agrément Commercial', region: 'Fès-Meknès', status: 'Complément' },
    { id: 'MA-2026-8730', citizen: 'Hicham Ouazzani (N112233)', service: 'Titre de Propriété', region: 'Marrakech-Safi', status: 'Validé' },
    { id: 'MA-2026-8715', citizen: 'Salma Idrissi (B556677)', service: 'Passeport Biométrique', region: 'Casablanca-Settat', status: 'En cours' },
    { id: 'MA-2026-8701', citizen: 'Ahmed El Fassi (C889900)', service: 'Certificat de Résidence', region: 'Rabat-Salé-Kénitra', status: 'Complément' },
    { id: 'MA-2026-8693', citizen: 'Noura El Alami (H223344)', service: 'Extrait Acte de Décès', region: 'Souss-Massa', status: 'Validé' },
    { id: 'MA-2026-8684', citizen: 'Rachid Bennani (G445566)', service: 'Permis de Conduire', region: 'Orientale', status: 'En cours' },
    { id: 'MA-2026-8670', citizen: 'Amine Tazi (F778899)', service: 'Casier Judiciaire (Fiche 3)', region: 'Béni Mellal-Khénifra', status: 'Complément' }
  ];

  window.renderAdminTable = function () {
    var filterEl = document.getElementById('table-status-filter');
    var tbody = document.getElementById('admin-table-body');
    if (!filterEl || !tbody) return;
    var f = filterEl.value;
    var badges = {
      'Validé': 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      'En cours': 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
      'Complément': 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
    };
    var rows = adminRecords.filter(function (r) { return f === 'ALL' || r.status === f; });
    var pages = Math.max(1, Math.ceil(rows.length / TABLE_PAGE_SIZE));
    if (tablePageNum > pages) tablePageNum = pages;
    if (tablePageNum < 1) tablePageNum = 1;
    var start = (tablePageNum - 1) * TABLE_PAGE_SIZE;
    tbody.innerHTML = rows.slice(start, start + TABLE_PAGE_SIZE).map(function (r) {
      return '<tr>' +
        '<td class="py-3 px-5 font-mono font-bold">' + r.id + '</td>' +
        '<td class="py-3 px-5">' + r.citizen + '</td>' +
        '<td class="py-3 px-5">' + r.service + '</td>' +
        '<td class="py-3 px-5 text-ma-atlas-slate-500">' + r.region + '</td>' +
        '<td class="py-3 px-5"><span class="inline-flex items-center px-2 py-0.5 text-[10px] leading-tight whitespace-nowrap font-bold border rounded-full ' + (badges[r.status] || '') + '">' + r.status + '</span></td>' +
      '</tr>';
    }).join('');
    var rangeLbl = document.getElementById('table-range-label');
    if (rangeLbl) {
      rangeLbl.textContent = rows.length
        ? ('Affichage ' + (start + 1) + '–' + Math.min(start + TABLE_PAGE_SIZE, rows.length) + ' sur ' + rows.length + ' dossiers')
        : 'Aucun dossier';
    }
    var pageNums = document.getElementById('table-page-numbers');
    if (pageNums) {
      var nums = '';
      for (var p = 1; p <= pages; p++) {
        var cur = p === tablePageNum;
        nums += '<button type="button" onclick="tableGoPage(' + p + ')" class="w-8 h-8 text-[11px] font-bold rounded-lg border transition ' + (cur ? 'bg-ma-ocean-blue-700 border-ma-ocean-blue-700 text-white' : 'border-ma-atlas-slate-300 dark:border-slate-600 text-ma-atlas-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700') + '"' + (cur ? ' aria-current="page"' : '') + '>' + p + '</button>';
      }
      pageNums.innerHTML = nums;
    }
    var prevBtn = document.getElementById('table-prev-btn');
    var nextBtn = document.getElementById('table-next-btn');
    if (prevBtn) prevBtn.disabled = tablePageNum <= 1;
    if (nextBtn) nextBtn.disabled = tablePageNum >= pages;
  };

  window.tablePageStep = function (d) {
    tablePageNum += d;
    window.renderAdminTable();
  };

  window.tableGoPage = function (p) {
    tablePageNum = p;
    window.renderAdminTable();
  };

  window.tableFilterChange = function () {
    tablePageNum = 1;
    window.renderAdminTable();
  };

  window.exportTableCSV = function () {
    var csv = 'data:text/csv;charset=utf-8,' + ['Dossier;Usager;Service;Region;Statut'].concat(adminRecords.map(function (r) {
      return r.id + ';' + r.citizen + ';' + r.service + ';' + r.region + ';' + r.status;
    })).join('\n');
    var a = document.createElement('a');
    a.href = encodeURI(csv);
    a.download = 'registre_ds_ma.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    notifyToast('Export CSV téléchargé', 'success');
  };

  // 3.9 Transcription accessible
  window.readAccessibleTranscript = function () {
    var transcript = document.getElementById('accessible-transcript-text');
    if (!transcript) {
      notifyToast('Transcription introuvable.', 'error');
      return;
    }
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      notifyToast('La lecture audio n’est pas prise en charge par ce navigateur.', 'error');
      return;
    }
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(transcript.textContent.trim());
    utterance.lang = 'fr-FR';
    window.speechSynthesis.speak(utterance);
  };

  // 3.11 Liste récapitulative (Summary List)
  window.toggleSummaryEdit = function (key, editing) {
    var viewEl = document.getElementById('summary-view-' + key);
    var editEl = document.getElementById('summary-edit-' + key);
    if (!viewEl || !editEl) return;
    viewEl.classList.toggle('hidden', !!editing);
    editEl.classList.toggle('hidden', !editing);
    if (editing) {
      var input = editEl.querySelector('input');
      if (input) input.focus();
    }
  };

  window.saveSummaryEdit = function (key, lang) {
    var editEl = document.getElementById('summary-edit-' + key);
    var valueEl = document.getElementById('summary-val-' + key);
    var inputEl = editEl ? editEl.querySelector('input') : null;
    if (inputEl && valueEl && inputEl.value.trim()) {
      valueEl.textContent = inputEl.value.trim();
    }
    window.toggleSummaryEdit(key, false);
    notifyToast(lang === 'ar' ? 'تم تحديث المعطى بنجاح' : 'Information mise à jour dans le récapitulatif', 'success');
  };

  // 4.9 État vide (Empty State)
  var EMPTY_SCENARIOS = {
    fr: {
      demandes: {
        title: 'Aucune démarche en cours',
        desc: 'Vous n’avez déposé aucun dossier sur le guichet unique pour le moment. Commencez une nouvelle demande en ligne .',
        primary: 'Déposer une demande',
        secondary: 'Consulter le guide'
      },
      notifications: {
        title: 'Boîte de réception à jour',
        desc: 'Aucune alerte ou notification administrative non lue. Les prochains récépissés horodatés apparaîtront automatiquement ici.',
        primary: 'Actualiser le flux',
        secondary: 'Paramètres d’alerte'
      },
      filtre: {
        title: 'Aucun dossier pour ces filtres',
        desc: 'La combinaison de statut et de période sélectionnée ne retourne aucun résultat dans le registre.',
        primary: 'Réinitialiser les filtres',
        secondary: 'Exporter tout le registre'
      }
    },
    ar: {
      demandes: {
        title: 'لا توجد أي طلبات جارية حالياً',
        desc: 'لم تقم بإيداع أي ملف على البوابة الموحدة حتى الآن. يمكنك بدء طلب إلكتروني جديد خلال 3 دقائق.',
        primary: 'إيداع طلب جديد',
        secondary: 'الاطلاع على الدليل'
      },
      notifications: {
        title: 'صندوق الإشعارات محدّث بالكامل',
        desc: 'لا توجد إشعارات أو تنبيهات غير مقروءة. ستظهر وصولات الإيداع المؤرخة هنا تلقائياً فور صدورها.',
        primary: 'تحديث الإشعارات',
        secondary: 'إعدادات التنبيه'
      },
      filtre: {
        title: 'لا توجد ملفات مطابقة لمعايير الفرز',
        desc: 'مجموعة معايير الحالة والفترة المختارة لا تطابق أي سجل في قاعدة البيانات الحالية.',
        primary: 'إعادة ضبط الفلاتر',
        secondary: 'عرض السجل الكامل'
      }
    }
  };

  window.setEmptyStateScenario = function (lang, key, btn) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var data = (EMPTY_SCENARIOS[lang] && EMPTY_SCENARIOS[lang][key]) || EMPTY_SCENARIOS.fr.demandes;
    var titleEl = document.getElementById('empty-state-title' + suffix);
    var descEl = document.getElementById('empty-state-desc' + suffix);
    var priEl = document.getElementById('empty-state-pri' + suffix);
    var secEl = document.getElementById('empty-state-sec' + suffix);
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (priEl) priEl.textContent = data.primary;
    if (secEl) secEl.textContent = data.secondary;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll('[data-empty-tab]').forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('bg-ma-heritage-red-600', on);
        b.classList.toggle('text-white', on);
        b.classList.toggle('bg-ma-atlas-slate-100', !on);
        b.classList.toggle('dark:bg-slate-800', !on);
        b.classList.toggle('text-ma-atlas-slate-700', !on);
        b.classList.toggle('dark:text-slate-300', !on);
      });
    }
  };

  // 5.2 Onglets interactifs (Tabs)
  function initInteractiveTabs() {
    document.querySelectorAll('[data-ds-tabs]').forEach(function (tablist) {
      if (tablist.dataset.tabsReady === '1') return;
      tablist.dataset.tabsReady = '1';
      var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
      var style = tablist.getAttribute('data-ds-tabs') || 'green';
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute('aria-selected', String(on));
            t.classList.remove('border-ma-atlas-slate-300', 'bg-ma-atlas-slate-50', 'dark:bg-slate-800', 'bg-ma-heritage-red-50', 'bg-ma-royal-green-50', 'border-ma-heritage-red-300', 'border-ma-royal-green-300', 'text-ma-atlas-slate-900', 'text-ma-heritage-red-900', 'text-ma-royal-green-900', 'dark:text-white');
            if (style === 'ocean') {
              t.classList.toggle('border-ma-ocean-blue-700', on);
              t.classList.toggle('text-ma-ocean-blue-700', on);
              t.classList.toggle('dark:text-sky-400', on);
              t.classList.toggle('bg-ma-ocean-blue-50/40', on);
              t.classList.toggle('dark:bg-sky-950/40', on);
              t.classList.toggle('font-bold', on);
              t.classList.toggle('border-transparent', !on);
              t.classList.toggle('text-ma-atlas-slate-500', !on);
              t.classList.toggle('font-semibold', !on);
            } else if (style === 'red') {
              t.classList.toggle('border-ma-heritage-red-700', on);
              t.classList.toggle('text-ma-heritage-red-700', on);
              t.classList.toggle('dark:text-red-400', on);
              t.classList.toggle('bg-ma-heritage-red-50/40', on);
              t.classList.toggle('dark:bg-red-950/40', on);
              t.classList.toggle('font-bold', on);
              t.classList.toggle('border-transparent', !on);
              t.classList.toggle('text-ma-atlas-slate-500', !on);
              t.classList.toggle('font-semibold', !on);
            } else {
              t.classList.toggle('border-ma-royal-green-700', on);
              t.classList.toggle('text-ma-royal-green-700', on);
              t.classList.toggle('dark:text-emerald-400', on);
              t.classList.toggle('bg-ma-royal-green-50/40', on);
              t.classList.toggle('dark:bg-emerald-950/40', on);
              t.classList.toggle('font-bold', on);
              t.classList.toggle('border-transparent', !on);
              t.classList.toggle('text-ma-atlas-slate-500', !on);
              t.classList.toggle('font-semibold', !on);
            }
          });
        });
      });
    });
  }

  // 4.5 Info-bulle interactive (Tooltip)
  window.toggleDsTooltip = function (btn) {
    if (!btn) return;
    var tipId = btn.getAttribute('aria-describedby') || btn.getAttribute('aria-controls');
    var tip = tipId ? document.getElementById(tipId) : null;
    if (!tip) {
      var wrap = btn.closest('[data-ds-tooltip-wrap]');
      if (wrap) tip = wrap.querySelector('[role="tooltip"]');
    }
    if (!tip) return;
    var willShow = tip.classList.contains('hidden');
    tip.classList.toggle('hidden', !willShow);
    btn.setAttribute('aria-expanded', String(willShow));
  };

  // 6.1 Modale & 6.5 Tiroir latéral & 6.4 Partage
  window.openGovModal = function () {
    var m = document.getElementById('gov-modal');
    if (!m) return;
    m.classList.remove('hidden');
    m.classList.add('flex');
  };

  window.closeGovModal = function () {
    var m = document.getElementById('gov-modal');
    if (!m) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
  };

  window.openGovDrawer = function (lang) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var drawer = document.getElementById('gov-drawer' + suffix) || document.getElementById('gov-drawer');
    if (!drawer) return;
    if (drawer._closeTimer) {
      clearTimeout(drawer._closeTimer);
      drawer._closeTimer = null;
    }
    var wasHidden = drawer.classList.contains('hidden');
    if (wasHidden) {
      drawer.classList.remove('hidden');
      drawer.classList.add('flex');
      void drawer.offsetWidth;
    }
    window.requestAnimationFrame(function () {
      drawer.classList.add('is-open');
    });
  };

  window.closeGovDrawer = function (lang) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var drawer = document.getElementById('gov-drawer' + suffix) || document.getElementById('gov-drawer');
    if (!drawer || drawer.classList.contains('hidden')) return;
    drawer.classList.remove('is-open');
    if (drawer._closeTimer) clearTimeout(drawer._closeTimer);
    drawer._closeTimer = setTimeout(function () {
      drawer.classList.add('hidden');
      drawer.classList.remove('flex');
      drawer._closeTimer = null;
    }, 340);
  };

  window.copyShareLink = function (lang) {
    var ta = document.createElement('textarea');
    ta.value = window.location.href;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    notifyToast(lang === 'ar' ? 'تم نسخ الرابط الرسمي بنجاح' : 'Lien officiel copié dans le presse-papiers', 'success');
  };

  window.copyColor = function (hex, token) {
    var text = hex + ' /* var(' + token + ') */';
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    notifyToast('Couleur copiée : ' + hex + ' (' + token + ')', 'success');
  };

  // 6.3 Consentement aux cookies (CNDP · Loi 09-08)
  window.saveCookiePrefs = function (status, lang) {
    var isAr = lang === 'ar';
    var badgeFr = document.getElementById('cookie-status-badge');
    var badgeAr = document.getElementById('cookie-status-badge-ar');
    if (badgeFr) {
      badgeFr.textContent = isAr
        ? (status === 'الأساسية فقط' ? 'Essentiels uniquement' : 'Configuré')
        : status;
    }
    if (badgeAr) {
      badgeAr.textContent = isAr
        ? status
        : (status === 'Essentiels uniquement' ? 'الأساسية فقط' : 'تم الإعداد');
    }
    notifyToast((isAr ? 'تم حفظ تفضيلات ملفات الارتباط : ' : 'Préférences cookies enregistrées : ') + status, 'success');
  };

  window.openCookieModal = function () {
    var m = document.getElementById('cookie-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'cookie-modal';
      m.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.setAttribute('aria-labelledby', 'cookie-modal-title');
      m.innerHTML =
        '<div class="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-ma-atlas-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden">' +
          '<div class="p-6 space-y-4">' +
            '<div class="flex items-center justify-between">' +
              '<span class="px-2.5 py-0.5 text-[11px] font-bold bg-ma-ocean-blue-50 dark:bg-sky-950 text-ma-ocean-blue-700 dark:text-sky-300 rounded-full">CNDP · Loi 09-08</span>' +
              '<button type="button" onclick="closeCookieModal()" class="text-ma-atlas-slate-400 hover:text-ma-atlas-slate-700 dark:hover:text-white" aria-label="Fermer"><i data-lucide="x" class="w-5 h-5"></i></button>' +
            '</div>' +
            '<h4 id="cookie-modal-title" class="text-base font-normal text-ma-atlas-slate-900 dark:text-white">Paramétrer vos témoins de connexion</h4>' +
            '<div class="space-y-2.5 text-xs">' +
              '<div class="flex items-center justify-between p-3 rounded-lg bg-ma-atlas-slate-50 dark:bg-slate-800 border border-ma-atlas-slate-200 dark:border-slate-700">' +
                '<div><strong>Strictement nécessaires</strong><p class="text-[11px] text-ma-atlas-slate-500">Session sécurisée et langue active</p></div>' +
                '<span class="text-[11px] font-bold text-ma-royal-green-700 dark:text-emerald-400">Toujours actif</span>' +
              '</div>' +
              '<label class="flex items-center justify-between p-3 rounded-lg bg-ma-atlas-slate-50 dark:bg-slate-800 border border-ma-atlas-slate-200 dark:border-slate-700 cursor-pointer">' +
                '<div><strong>Mesure d\'audience publique</strong><p class="text-[11px] text-ma-atlas-slate-500">Statistiques anonymisées ADD</p></div>' +
                '<input type="checkbox" class="w-4 h-4 accent-ma-royal-green-700" checked>' +
              '</label>' +
            '</div>' +
            '<div class="flex justify-end gap-2">' +
              '<button type="button" onclick="closeCookieModal(); saveCookiePrefs(\'Essentiels uniquement\')" class="px-3.5 py-2 text-xs font-semibold border border-ma-atlas-slate-300 dark:border-slate-700 rounded-lg">Refuser optionnels</button>' +
              '<button type="button" onclick="closeCookieModal(); saveCookiePrefs(\'Choix personnalisés enregistrés\')" class="px-3.5 py-2 text-xs font-bold bg-ma-royal-green-700 text-white rounded-lg">Enregistrer mes choix</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(m);
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons({ nodes: [m] });
      }
    }
    m.classList.remove('hidden');
    m.classList.add('flex');
  };

  window.closeCookieModal = function () {
    var m = document.getElementById('cookie-modal');
    if (!m) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
  };

  // Modèles 12 (Documents) & 15 (Résultats recherche) & 9 (Sliders) & FAQ
  window.filterLayoutDocuments = function (language) {
    var suffix = language === 'ar' ? '-ar' : '';
    var sEl = document.getElementById('layout-doc-search' + suffix);
    var cEl = document.getElementById('layout-doc-category' + suffix);
    if (!sEl || !cEl) return;
    var query = sEl.value.trim().toLowerCase();
    var category = cEl.value;
    var rows = document.querySelectorAll('#layout-doc-rows' + suffix + ' tr');
    var visibleCount = 0;
    rows.forEach(function (row) {
      var matchesQuery = row.textContent.toLowerCase().includes(query);
      var matchesCategory = !category || row.dataset.category === category;
      var isVisible = matchesQuery && matchesCategory;
      row.classList.toggle('hidden', !isVisible);
      if (isVisible) visibleCount++;
    });
    var empty = document.getElementById('layout-doc-empty' + suffix);
    if (empty) empty.classList.toggle('hidden', visibleCount > 0);
  };

  window.filterSearchDemoResults = function (lang) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var queryEl = document.getElementById('search-demo-query' + suffix);
    var rubricEl = document.getElementById('search-demo-rubric' + suffix);
    var listEl = document.getElementById('search-results-list' + suffix);
    var countEl = document.getElementById('search-demo-count' + suffix);
    var emptyEl = document.getElementById('search-filter-empty' + suffix);
    if (!listEl) return;
    var q = (queryEl ? queryEl.value : '').trim().toLowerCase();
    var rubric = rubricEl ? rubricEl.value : '';
    var visible = 0;
    listEl.querySelectorAll('.search-demo-item').forEach(function (item) {
      var text = ((item.getAttribute('data-keywords') || '') + ' ' + item.textContent).toLowerCase();
      var show = (!q || text.includes(q)) && (!rubric || item.getAttribute('data-rubric') === rubric);
      item.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    if (emptyEl) emptyEl.classList.toggle('hidden', visible > 0);
    if (countEl) {
      countEl.textContent = lang === 'ar'
        ? visible + (visible <= 1 ? ' نتيجة مطابقة' : ' نتائج مطابقة') + (q ? ' لعبارة « ' + queryEl.value.trim() + ' »' : '')
        : visible + (visible <= 1 ? ' résultat affiché' : ' résultats affichés') + (q ? ' pour « ' + queryEl.value.trim() + ' »' : '');
    }
  };

  window.resetSearchDemo = function (lang) {
    var suffix = lang === 'ar' ? '-ar' : '';
    var queryEl = document.getElementById('search-demo-query' + suffix);
    var rubricEl = document.getElementById('search-demo-rubric' + suffix);
    if (queryEl) queryEl.value = '';
    if (rubricEl) rubricEl.value = '';
    window.filterSearchDemoResults(lang);
    notifyToast(lang === 'ar' ? 'تمت إعادة ضبط معايير البحث' : 'Critères de recherche réinitialisés', 'info');
  };

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-faq-cat]') : null;
    if (!btn) return;
    var nav = btn.closest('nav');
    if (!nav) return;
    nav.querySelectorAll('[data-faq-cat]').forEach(function (el) {
      var active = el === btn;
      if (active) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
      el.classList.toggle('bg-ma-royal-green-700', active);
      el.classList.toggle('text-white', active);
      el.classList.toggle('shadow-sm', active);
      el.classList.toggle('border', !active);
      el.classList.toggle('border-ma-atlas-slate-300', !active);
      el.classList.toggle('dark:border-slate-600', !active);
      el.classList.toggle('text-ma-atlas-slate-700', !active);
      el.classList.toggle('dark:text-slate-300', !active);
      el.classList.toggle('hover:bg-ma-atlas-slate-50', !active);
      el.classList.toggle('dark:hover:bg-slate-800', !active);
    });
  });

  function initPrimaryNavSubmenus() {
    var nav = document.getElementById('primary-navigation');
    if (!nav) return;
    var toggles = Array.prototype.slice.call(nav.querySelectorAll('.ds-nav-toggle'));
    if (!toggles.length) return;

    function closeAllSubmenus() {
      toggles.forEach(function (t) {
        t.setAttribute('aria-expanded', 'false');
        var item = t.closest('.ds-nav-item');
        if (item) item.classList.remove('is-open');
      });
    }

    toggles.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var item = t.closest('.ds-nav-item');
        var wasOpen = t.getAttribute('aria-expanded') === 'true';
        closeAllSubmenus();
        if (!wasOpen && item) {
          t.setAttribute('aria-expanded', 'true');
          item.classList.add('is-open');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) closeAllSubmenus();
    });
    nav.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !nav.contains(e.relatedTarget)) closeAllSubmenus();
    });
    var currentFile = (window.location.pathname.split('/').pop() || 'index.html').split('?')[0].split('#')[0] || 'index.html';
    var currentHash = window.location.hash || '';
    var subLinks = Array.prototype.slice.call(nav.querySelectorAll('.ds-nav-submenu a[href]'));
    var matchedSub = null;
    subLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var parts = href.split('#');
      var file = (parts[0] || '').split('/').pop() || 'index.html';
      var hash = parts[1] ? '#' + parts[1] : '';
      if (file === currentFile && (!matchedSub || (currentHash && hash === currentHash))) {
        if (!hash || hash === currentHash || !matchedSub) {
          matchedSub = a;
        }
      }
    });
    if (matchedSub) {
      matchedSub.setAttribute('aria-current', 'page');
      matchedSub.classList.add('is-active');
      var parentItem = matchedSub.closest('.ds-nav-item');
      if (parentItem) {
        var topLink = parentItem.querySelector('a[href]:not(.ds-nav-submenu a)');
        if (topLink && !topLink.hasAttribute('aria-current')) {
          topLink.setAttribute('aria-current', 'page');
        }
      }
    }
    var topLinks = Array.prototype.slice.call(nav.querySelectorAll('.ds-nav-item > div > a[href]'));
    topLinks.forEach(function (a) {
      var file = ((a.getAttribute('href') || '').split('#')[0] || '').split('/').pop() || 'index.html';
      if (file === currentFile && !a.hasAttribute('aria-current')) {
        a.setAttribute('aria-current', 'page');
      }
    });

    nav.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openToggle = toggles.find(function (t) { return t.getAttribute('aria-expanded') === 'true'; });
      if (openToggle) {
        closeAllSubmenus();
        openToggle.focus();
      }
    });
  }

  function initInteractiveAnatomy() {
    var section = document.getElementById('fiche-anatomie');
    if (!section) return;
    var img = section.querySelector('img[src*="anatomy.svg"]');
    var links = Array.prototype.slice.call(section.querySelectorAll('[data-anatomy-link]'));
    if (!img || !links.length) return;

    var src = img.getAttribute('src');
    if (!src) return;

    fetch(src)
      .then(function (res) {
        if (!res.ok) throw new Error('SVG fetch failed');
        return res.text();
      })
      .then(function (svgText) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(svgText, 'image/svg+xml');
        var svg = doc.querySelector('svg');
        if (!svg || doc.querySelector('parsererror')) return;

        var adopted = document.importNode(svg, true);
        adopted.setAttribute('class', (img.getAttribute('class') || '') + ' anatomy-svg-interactive');
        if (img.getAttribute('alt') && !adopted.getAttribute('aria-label')) {
          adopted.setAttribute('aria-label', img.getAttribute('alt'));
        }
        adopted.setAttribute('role', 'img');

        img.replaceWith(adopted);

        // Identifier les calques de fond à conserver toujours à 100%
        var children = Array.prototype.slice.call(adopted.children);
        var bgSet = new Set();
        children.forEach(function (el) {
          var tag = el.tagName.toLowerCase();
          if (tag === 'defs' || tag === 'title' || tag === 'desc') {
            bgSet.add(el);
            return;
          }
          if (tag === 'rect') {
            var w = parseFloat(el.getAttribute('width') || '0');
            var h = parseFloat(el.getAttribute('height') || '0');
            if (w >= 540 && h >= 200) {
              bgSet.add(el);
              return;
            }
          }
          el.setAttribute('data-anatomy-el', '1');
        });

        // Cartographier chaque pastille numérotée (line + circle + text n + légende éventuelle)
        var partEls = {};
        var anchorPts = {};
        var calloutEls = new Set();
        var calloutGroups = {};
        var SVG_NS = 'http://www.w3.org/2000/svg';

        children.forEach(function (el, idx) {
          if (bgSet.has(el)) return;
          if (el.tagName.toLowerCase() !== 'text') return;
          var txt = (el.textContent || '').trim();
          if (!/^[1-9]$/.test(txt)) return;

          var prev = children[idx - 1];
          if (!prev || prev.tagName.toLowerCase() !== 'circle') return;
          var r = parseFloat(prev.getAttribute('r') || '0');
          if (r < 8 || r > 15) return;

          var cx = parseFloat(prev.getAttribute('cx') || '0');
          var cy = parseFloat(prev.getAttribute('cy') || '0');
          var num = txt;
          partEls[num] = partEls[num] || [];

          var badgeList = [];
          var line = children[idx - 2];
          if (line && line.tagName.toLowerCase() === 'line') {
            badgeList.push(line);
            var x1 = parseFloat(line.getAttribute('x1') || '0');
            var y1 = parseFloat(line.getAttribute('y1') || '0');
            var x2 = parseFloat(line.getAttribute('x2') || '0');
            var y2 = parseFloat(line.getAttribute('y2') || '0');
            var d1 = Math.hypot(x1 - cx, y1 - cy);
            var d2 = Math.hypot(x2 - cx, y2 - cy);
            anchorPts[num] = d1 >= d2 ? { x: x1, y: y1 } : { x: x2, y: y2 };
          } else {
            anchorPts[num] = { x: cx, y: cy };
          }

          badgeList.push(prev, el);

          var next = children[idx + 1];
          if (next && next.tagName.toLowerCase() === 'text') {
            var nTxt = (next.textContent || '').trim();
            var nx = parseFloat(next.getAttribute('x') || '0');
            var ny = parseFloat(next.getAttribute('y') || '0');
            if (!/^[1-9]$/.test(nTxt) && Math.hypot(nx - cx, ny - cy) < 60) {
              badgeList.push(next);
            }
          }

          // Regrouper les nœuds de la légende dans un <g> unique pour une opacité 30% propre sans superposition
          var g = calloutGroups[num];
          if (!g) {
            g = document.createElementNS(SVG_NS, 'g');
            g.setAttribute('data-anatomy-callout', num);
            g.setAttribute('data-anatomy-el', '1');
            calloutGroups[num] = g;
            partEls[num].push(g);
          }

          badgeList.forEach(function (node) {
            node.removeAttribute('data-anatomy-el');
            calloutEls.add(node);
            g.appendChild(node);
          });
        });

        // Associer à chaque repère l'élément graphique le plus proche du point d'ancrage
        var shapes = children.filter(function (el) {
          return !bgSet.has(el) && !calloutEls.has(el);
        });

        // Garder les groupes de légendes au premier plan
        Object.keys(calloutGroups).forEach(function (num) {
          adopted.appendChild(calloutGroups[num]);
        });

        Object.keys(anchorPts).forEach(function (num) {
          var pt = anchorPts[num];
          var best = null;
          var bestDist = Infinity;
          shapes.forEach(function (sh) {
            try {
              var bb = sh.getBBox();
              var dx = Math.max(bb.x - pt.x, 0, pt.x - (bb.x + bb.width));
              var dy = Math.max(bb.y - pt.y, 0, pt.y - (bb.y + bb.height));
              var d = Math.hypot(dx, dy);
              // Privilégier légèrement les formes plus précises quand la distance est identique
              var areaPenalty = Math.min(bb.width * bb.height, 40000) / 100000;
              var score = d + areaPenalty;
              if (score < bestDist) {
                bestDist = score;
                best = sh;
              }
            } catch (_) {}
          });
          if (best && bestDist < 28 && partEls[num].indexOf(best) === -1) {
            partEls[num].push(best);
            if (!best.getAttribute('data-anatomy-part')) {
              best.setAttribute('data-anatomy-part', num);
            }
          }
        });

        function setActive(num) {
          adopted.querySelectorAll('[data-anatomy-active]').forEach(function (el) {
            el.removeAttribute('data-anatomy-active');
          });
          links.forEach(function (l) {
            l.classList.toggle('is-active', !!num && l.getAttribute('data-anatomy-link') === num);
          });

          if (!num) {
            adopted.classList.remove('has-active');
            return;
          }

          adopted.classList.add('has-active');
          (partEls[num] || []).forEach(function (el) {
            el.setAttribute('data-anatomy-active', 'true');
          });
        }

        links.forEach(function (link) {
          var num = link.getAttribute('data-anatomy-link');
          link.addEventListener('mouseenter', function () { setActive(num); });
          link.addEventListener('focus', function () { setActive(num); });
          link.addEventListener('mouseleave', function () { setActive(null); });
          link.addEventListener('blur', function () { setActive(null); });
          link.addEventListener('click', function (e) {
            e.preventDefault();
            setActive(link.classList.contains('is-active') ? null : num);
          });
        });

        adopted.querySelectorAll('[data-anatomy-callout]').forEach(function (node) {
          var num = node.getAttribute('data-anatomy-callout');
          node.addEventListener('mouseenter', function () { setActive(num); });
          node.addEventListener('mouseleave', function () { setActive(null); });
        });

        adopted.querySelectorAll('[data-anatomy-part]').forEach(function (node) {
          var num = node.getAttribute('data-anatomy-part');
          node.addEventListener('mouseenter', function () { setActive(num); });
          node.addEventListener('mouseleave', function () { setActive(null); });
        });
      })
      .catch(function () {});
  }

  function initSliders() {
    document.querySelectorAll('.ds-slider').forEach(function (slider) {
      if (slider.dataset.dsReady === '1') return;
      slider.dataset.dsReady = '1';

      var track = slider.querySelector('.ds-track');
      if (!track) return;
      var slides = Array.prototype.slice.call(track.children);
      if (!slides.length) return;
      var rtl = !!slider.closest('[dir="rtl"]');
      var dotsBox = slider.querySelector('.ds-dots');
      var index = 0;

      function perView() {
        var max = parseInt(slider.dataset.perView || '1', 10) || 1;
        var w = slider.clientWidth;
        if (w > 0 && w < 640) return Math.min(max, 1);
        if (w > 0 && w < 1024) return Math.min(max, 2);
        return max;
      }

      function maxIndex() {
        return Math.max(0, slides.length - perView());
      }

      function render() {
        var pv = perView();
        slides.forEach(function (s) { s.style.flexBasis = (100 / pv) + '%'; });
        if (index > maxIndex()) index = maxIndex();
        if (index < 0) index = 0;
        var offset = index * (100 / pv);
        track.style.transform = 'translateX(' + (rtl ? '+' : '-') + offset + '%)';

        if (dotsBox) {
          var count = maxIndex() + 1;
          while (dotsBox.children.length > count) dotsBox.removeChild(dotsBox.lastChild);
          while (dotsBox.children.length < count) {
            (function () {
              var b = document.createElement('button');
              b.type = 'button';
              b.setAttribute('role', 'tab');
              b.className = 'ds-dot h-2.5 rounded-full transition-all';
              b.setAttribute('aria-label', 'Diapositive ' + (dotsBox.children.length + 1));
              b.addEventListener('click', function () {
                index = Array.prototype.indexOf.call(dotsBox.children, b);
                render();
              });
              dotsBox.appendChild(b);
            })();
          }
          var light = slider.dataset.dots === 'light';
          Array.prototype.slice.call(dotsBox.children).forEach(function (d, i) {
            var active = i === index;
            d.style.width = active ? '24px' : '10px';
            d.classList.toggle('ds-dot--light', light);
            d.classList.toggle('is-active', active);
            d.setAttribute('aria-selected', active ? 'true' : 'false');
          });
        }

        slider.querySelectorAll('.ds-thumb').forEach(function (t, i) {
          t.classList.toggle('border-ma-royal-green-700', i === index);
          t.classList.toggle('border-transparent', i !== index);
        });
      }

      slider.querySelectorAll('[data-dir]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          index += btn.getAttribute('data-dir') === 'next' ? 1 : -1;
          render();
        });
      });

      slider.querySelectorAll('.ds-thumb').forEach(function (t, i) {
        t.addEventListener('click', function () { index = i; render(); });
      });

      var rafId = 0;
      window.addEventListener('resize', function () {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      });

      render();
    });
  }

  function initColorSystemMatrix() {
    var scalesContainer = document.getElementById('ma-color-scales');
    var matrixContainer = document.getElementById('ma-contrast-matrix');
    var tabsContainer = document.getElementById('ma-contrast-tabs');
    var titleEl = document.getElementById('ma-contrast-title');
    if (!scalesContainer && !matrixContainer) return;

    var STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
    var FAMILY_DEFS = [
      { id: 'ma-royal-green', baseStep: '700', subtitle: 'Vert Souverain' },
      { id: 'ma-heritage-red', baseStep: '600', subtitle: 'Rouge Institutionnel' },
      { id: 'ma-sahara-gold', baseStep: '500', subtitle: 'Or Royal Saharien' },
      { id: 'ma-ocean-blue', baseStep: '700', subtitle: 'Bleu Océan Atlantique' },
      { id: 'ma-atlas-slate', baseStep: '700', subtitle: 'Ardoise de l\'Atlas' }
    ];

    var FAMILIES = FAMILY_DEFS.map(function (def) {
      var shades = {};
      STEPS.forEach(function (step) {
        shades[step] = cssVarToHex('--' + def.id + '-' + step);
      });
      return {
        id: def.id,
        label: def.id,
        subtitle: def.subtitle,
        baseStep: def.baseStep,
        baseHex: shades[def.baseStep],
        shades: shades
      };
    });

    function hexToLum(hex) {
      var clean = hex.replace('#', '');
      var r = parseInt(clean.slice(0, 2), 16) / 255;
      var g = parseInt(clean.slice(2, 4), 16) / 255;
      var b = parseInt(clean.slice(4, 6), 16) / 255;
      function ch(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
      return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
    }

    function contrastRatio(hexA, hexB) {
      var l1 = hexToLum(hexA);
      var l2 = hexToLum(hexB);
      var hi = Math.max(l1, l2);
      var lo = Math.min(l1, l2);
      return (hi + 0.05) / (lo + 0.05);
    }

    var activeId = 'ma-sahara-gold';

    function hexBadge(hex) {
      return '<span class="inline-flex items-center rounded-md border border-ma-atlas-slate-200 bg-ma-atlas-slate-100 px-1.5 py-0.5 font-mono text-[9px] font-semibold leading-none text-ma-atlas-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">' + hex + '</span>';
    }

    function renderScales() {
      if (!scalesContainer) return;
      scalesContainer.innerHTML = '';
      FAMILIES.forEach(function (fam) {
        var row = document.createElement('div');
        row.className = 'flex flex-col lg:flex-row lg:items-start gap-3 pb-4 border-b border-ma-atlas-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0';

        var meta = document.createElement('button');
        meta.type = 'button';
        meta.className = 'lg:w-36 shrink-0 text-start group gov-focus rounded-lg p-1.5 -m-1.5 transition hover:bg-ma-atlas-slate-50 dark:hover:bg-slate-800/70';
        meta.setAttribute('aria-label', 'Afficher la matrice de contraste pour ' + fam.label);
        meta.innerHTML =
          '<div class="text-xs font-bold text-ma-atlas-slate-900 dark:text-white group-hover:text-ma-ocean-blue-700 dark:group-hover:text-sky-400 transition">' + fam.label + '</div>' +
          '<div class="mt-1">' + hexBadge(fam.baseHex) + '</div>' +
          '<div class="text-[10px] text-ma-atlas-slate-400 dark:text-slate-500 mt-1.5">' + fam.subtitle + '</div>';
        meta.addEventListener('click', function () {
          activeId = fam.id;
          renderTabs();
          renderMatrix(fam);
        });
        row.appendChild(meta);

        var grid = document.createElement('div');
        grid.className = 'flex-1 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-2';
        grid.setAttribute('dir', 'ltr');

        STEPS.forEach(function (step) {
          var hex = fam.shades[step];
          var sw = document.createElement('button');
          sw.type = 'button';
          sw.className = 'text-start group gov-focus rounded-lg';
          sw.title = 'Copier ' + fam.label + '-' + step + ' (' + hex + ')';
          sw.innerHTML =
            '<div class="h-12 w-full rounded-lg border border-black/10 dark:border-white/10 transition group-hover:scale-[1.04]" style="background:' + hex + '"></div>' +
            '<div class="mt-1.5 text-[10px] font-bold text-ma-atlas-slate-700 dark:text-slate-200 leading-none">' + step + '</div>' +
            '<div class="mt-1">' + hexBadge(hex) + '</div>';
          sw.addEventListener('click', function () {
            if (typeof window.copyColor === 'function') {
              window.copyColor(hex, fam.label + '-' + step);
            }
          });
          grid.appendChild(sw);
        });

        row.appendChild(grid);
        scalesContainer.appendChild(row);
      });
    }

    var TAB_THEMES = {
      'ma-royal-green': {
        active: 'border-ma-royal-green-700 text-ma-royal-green-700 dark:border-emerald-400 dark:text-emerald-400 bg-ma-royal-green-50/60 dark:bg-emerald-950/40',
        inactive: 'border-transparent text-ma-atlas-slate-500 dark:text-slate-400 hover:border-ma-royal-green-200 hover:text-ma-royal-green-700 dark:hover:border-emerald-800 dark:hover:text-emerald-300 hover:bg-ma-royal-green-50/40 dark:hover:bg-emerald-950/20'
      },
      'ma-heritage-red': {
        active: 'border-ma-heritage-red-700 text-ma-heritage-red-700 dark:border-red-400 dark:text-red-400 bg-ma-heritage-red-50/60 dark:bg-red-950/40',
        inactive: 'border-transparent text-ma-atlas-slate-500 dark:text-slate-400 hover:border-ma-heritage-red-200 hover:text-ma-heritage-red-700 dark:hover:border-red-800 dark:hover:text-red-300 hover:bg-ma-heritage-red-50/40 dark:hover:bg-red-950/20'
      },
      'ma-sahara-gold': {
        active: 'border-ma-sahara-gold-700 text-ma-sahara-gold-700 dark:border-ma-sahara-gold-300 dark:text-ma-sahara-gold-300 bg-ma-sahara-gold-50/70 dark:bg-amber-950/35',
        inactive: 'border-transparent text-ma-atlas-slate-500 dark:text-slate-400 hover:border-ma-sahara-gold-300 hover:text-ma-sahara-gold-700 dark:hover:border-amber-700 dark:hover:text-ma-sahara-gold-300 hover:bg-ma-sahara-gold-50/40 dark:hover:bg-amber-950/20'
      },
      'ma-ocean-blue': {
        active: 'border-ma-ocean-blue-700 text-ma-ocean-blue-700 dark:border-sky-400 dark:text-sky-400 bg-ma-ocean-blue-50/60 dark:bg-sky-950/40',
        inactive: 'border-transparent text-ma-atlas-slate-500 dark:text-slate-400 hover:border-ma-ocean-blue-200 hover:text-ma-ocean-blue-700 dark:hover:border-sky-800 dark:hover:text-sky-300 hover:bg-ma-ocean-blue-50/40 dark:hover:bg-sky-950/20'
      },
      'ma-atlas-slate': {
        active: 'border-ma-atlas-slate-700 text-ma-atlas-slate-900 dark:border-slate-300 dark:text-white bg-ma-atlas-slate-100/80 dark:bg-slate-800/80',
        inactive: 'border-transparent text-ma-atlas-slate-500 dark:text-slate-400 hover:border-ma-atlas-slate-300 hover:text-ma-atlas-slate-900 dark:hover:border-slate-600 dark:hover:text-white hover:bg-ma-atlas-slate-50 dark:hover:bg-slate-800/50'
      }
    };

    function renderTabs() {
      if (!tabsContainer) return;
      tabsContainer.innerHTML = '';
      FAMILIES.forEach(function (fam) {
        var on = fam.id === activeId;
        var theme = TAB_THEMES[fam.id] || TAB_THEMES['ma-atlas-slate'];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(on));
        btn.setAttribute('aria-controls', 'ma-contrast-matrix');
        btn.className = 'shrink-0 inline-flex items-center gap-2 px-4 py-2.5 border-b-2 transition whitespace-nowrap rounded-t-md gov-focus ' +
          (on ? theme.active + ' font-bold' : theme.inactive + ' font-semibold');
        btn.innerHTML = '<span class="w-2.5 h-2.5 rounded-full border border-black/15 dark:border-white/20 shrink-0" style="background:' + fam.baseHex + '"></span><span>' + fam.label + '</span>';
        btn.addEventListener('click', function () {
          activeId = fam.id;
          renderTabs();
          renderMatrix(fam);
        });
        tabsContainer.appendChild(btn);
      });
    }

    function renderMatrix(fam) {
      if (!matrixContainer) return;
      if (titleEl) titleEl.textContent = 'C. Matrice de contraste';

      var table = document.createElement('table');
      table.className = 'w-full border-separate border-spacing-1 text-[10px]';
      table.setAttribute('dir', 'ltr');

      var thead = document.createElement('thead');
      var hrow = document.createElement('tr');
      var corner = document.createElement('th');
      corner.className = 'py-1.5 px-1 text-[10px] font-mono font-medium text-ma-atlas-slate-400 dark:text-slate-500 text-end align-bottom';
      corner.textContent = 'fg \\ bg';
      hrow.appendChild(corner);

      STEPS.forEach(function (step) {
        var th = document.createElement('th');
        th.className = 'py-1.5 px-1 text-[10px] font-bold text-ma-atlas-slate-700 dark:text-slate-300 text-center min-w-[54px]';
        th.textContent = step;
        hrow.appendChild(th);
      });
      thead.appendChild(hrow);
      table.appendChild(thead);

      var tbody = document.createElement('tbody');
      STEPS.forEach(function (fgStep) {
        var tr = document.createElement('tr');
        var th = document.createElement('th');
        th.className = 'py-1 pe-2 text-[10px] font-bold text-ma-atlas-slate-700 dark:text-slate-300 text-end align-middle';
        th.textContent = fgStep;
        tr.appendChild(th);

        var fgHex = fam.shades[fgStep];
        STEPS.forEach(function (bgStep) {
          var td = document.createElement('td');
          td.className = 'p-0 align-top';
          var bgHex = fam.shades[bgStep];
          var ratio = contrastRatio(fgHex, bgHex);
          var ratioText = ratio.toFixed(1);

          var cell = document.createElement('button');
          cell.type = 'button';
          cell.className = 'w-full rounded-lg overflow-hidden border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ma-sahara-gold-500 ';

          if (fgStep === bgStep) {
            cell.className += 'border-ma-atlas-slate-100 dark:border-slate-800 bg-ma-atlas-slate-50/70 dark:bg-slate-800/40 cursor-default';
            cell.disabled = true;
            cell.innerHTML =
              '<div class="h-7 flex items-center justify-center text-[11px] font-semibold opacity-0">Aa</div>' +
              '<div class="py-0.5 text-[9.5px] font-mono text-ma-atlas-slate-300 dark:text-slate-600 text-center">1.0</div>';
          } else {
            var statusCls = '';
            var badgeCls = '';
            var statusLabel = '';
            if (ratio >= 4.5) {
              statusCls = 'border-emerald-200/80 dark:border-emerald-900/70 hover:scale-[1.05]';
              badgeCls = 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-bold';
              statusLabel = 'Pass WCAG AA';
            } else if (ratio >= 3.0) {
              statusCls = 'border-amber-200/80 dark:border-amber-900/70 hover:scale-[1.05]';
              badgeCls = 'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 font-bold';
              statusLabel = 'Partiel (grand texte)';
            } else {
              statusCls = 'border-ma-atlas-slate-200/60 dark:border-slate-800 opacity-75 hover:opacity-100';
              badgeCls = 'bg-white dark:bg-slate-900 text-ma-atlas-slate-400 dark:text-slate-500';
              statusLabel = 'Échec (< 3:1)';
            }
            cell.className += statusCls;
            cell.title = 'Texte ' + fgStep + ' (' + fgHex + ') sur fond ' + bgStep + ' (' + bgHex + ') · Ratio ' + ratioText + ':1 · ' + statusLabel;
            cell.innerHTML =
              '<div class="h-7 flex items-center justify-center text-[11.5px] font-bold" style="background:' + bgHex + '; color:' + fgHex + ';">Aa</div>' +
              '<div class="py-0.5 text-[9.5px] font-mono text-center ' + badgeCls + '">' + ratioText + '</div>';
            cell.addEventListener('click', function () {
              var css = 'color: ' + fgHex + '; background-color: ' + bgHex + ';';
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(css).then(function () {
                  if (typeof window.showToast === 'function') {
                    window.showToast('Paire ' + fgStep + '/' + bgStep + ' (' + ratioText + ':1) copiée', 'success');
                  }
                }).catch(function () {});
              }
            });
          }

          td.appendChild(cell);
          tr.appendChild(td);
        });

        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      matrixContainer.innerHTML = '';
      matrixContainer.appendChild(table);
    }

    renderScales();
    renderTabs();
    var initial = FAMILIES.filter(function (f) { return f.id === activeId; })[0] || FAMILIES[0];
    renderMatrix(initial);
  }

  function initColorDemoProposal() {
    var accentPicker = document.getElementById('v2-accent-picker');
    var surfacePicker = document.getElementById('v2-surface-picker');
    var card = document.getElementById('v2-live-card');
    if (!accentPicker || !surfacePicker || !card) return;

    var band = document.getElementById('v2-live-band');
    var kicker = document.getElementById('v2-live-kicker');
    var heading = document.getElementById('v2-live-heading');
    var body = document.getElementById('v2-live-body');
    var ratioBadge = document.getElementById('v2-live-ratio');
    var alertBox = document.getElementById('v2-live-alert');
    var btnPrimary = document.getElementById('v2-live-btn-primary');
    var btnSecondary = document.getElementById('v2-live-btn-secondary');
    var focusHint = document.getElementById('v2-live-focus');

    var ACCENTS = {
      green: {
        main: 'var(--ma-royal-green-700)',
        darkText: 'var(--ma-royal-green-800)',
        softBg: 'var(--ma-royal-green-50)',
        softBorder: 'var(--ma-royal-green-200)',
        darkAccent: 'var(--ma-royal-green-400)',
        darkSoftBg: 'color-mix(in srgb, var(--ma-royal-green-800) 28%, transparent)',
        darkSoftBorder: 'color-mix(in srgb, var(--ma-royal-green-400) 45%, transparent)',
        ratio: 'AAA · 7.5:1',
        badgeBg: 'var(--ma-royal-green-100)',
        badgeText: 'var(--ma-royal-green-800)'
      },
      red: {
        main: 'var(--ma-heritage-red-600)',
        darkText: 'var(--ma-heritage-red-800)',
        softBg: 'var(--ma-heritage-red-50)',
        softBorder: 'var(--ma-heritage-red-200)',
        darkAccent: 'var(--ma-heritage-red-400)',
        darkSoftBg: 'color-mix(in srgb, var(--ma-heritage-red-800) 30%, transparent)',
        darkSoftBorder: 'color-mix(in srgb, var(--ma-heritage-red-400) 45%, transparent)',
        ratio: 'AAA · 5.8:1',
        badgeBg: 'var(--ma-royal-green-100)',
        badgeText: 'var(--ma-royal-green-800)'
      },
      gold: {
        main: 'var(--ma-sahara-gold-700)',
        darkText: 'var(--ma-sahara-gold-800)',
        softBg: 'var(--ma-sahara-gold-50)',
        softBorder: 'var(--ma-sahara-gold-300)',
        darkAccent: 'var(--ma-sahara-gold-300)',
        darkSoftBg: 'color-mix(in srgb, var(--ma-sahara-gold-700) 28%, transparent)',
        darkSoftBorder: 'color-mix(in srgb, var(--ma-sahara-gold-300) 45%, transparent)',
        ratio: 'AA · 5.5:1',
        badgeBg: 'var(--ma-sahara-gold-100)',
        badgeText: 'var(--ma-sahara-gold-900)'
      },
      ocean: {
        main: 'var(--ma-ocean-blue-700)',
        darkText: 'var(--ma-ocean-blue-800)',
        softBg: 'var(--ma-ocean-blue-50)',
        softBorder: 'var(--ma-ocean-blue-200)',
        darkAccent: 'var(--ma-info-400)',
        darkSoftBg: 'color-mix(in srgb, var(--ma-ocean-blue-900) 22%, transparent)',
        darkSoftBorder: 'color-mix(in srgb, var(--ma-info-400) 45%, transparent)',
        ratio: 'AAA · 8.9:1',
        badgeBg: 'var(--ma-royal-green-100)',
        badgeText: 'var(--ma-royal-green-800)'
      },
      slate: {
        main: 'var(--ma-atlas-slate-600)',
        darkText: 'var(--ma-atlas-slate-800)',
        softBg: 'var(--ma-atlas-slate-50)',
        softBorder: 'var(--ma-atlas-slate-300)',
        darkAccent: 'var(--ma-atlas-slate-400)',
        darkSoftBg: 'color-mix(in srgb, var(--ma-atlas-slate-600) 30%, transparent)',
        darkSoftBorder: 'color-mix(in srgb, var(--ma-atlas-slate-400) 45%, transparent)',
        ratio: 'AAA · 7.6:1',
        badgeBg: 'var(--ma-royal-green-100)',
        badgeText: 'var(--ma-royal-green-800)'
      }
    };

    var currentAccent = 'ocean';
    var currentSurface = 'light';

    function render() {
      var a = ACCENTS[currentAccent] || ACCENTS.ocean;
      var isDark = currentSurface === 'dark';
      var isTinted = currentSurface === 'tinted';

      card.style.backgroundColor = isDark ? 'var(--ma-atlas-slate-900)' : (isTinted ? a.softBg : 'var(--ma-white)');
      card.style.borderColor = isDark ? 'var(--ma-atlas-slate-700)' : (isTinted ? a.softBorder : 'var(--ma-atlas-slate-200)');
      if (band) band.style.backgroundColor = isDark ? a.darkAccent : a.main;
      if (heading) heading.style.color = isDark ? 'var(--ma-atlas-slate-50)' : 'var(--ma-atlas-slate-900)';
      if (body) body.style.color = isDark ? 'var(--ma-atlas-slate-300)' : 'var(--ma-atlas-slate-600)';
      if (focusHint) focusHint.style.color = isDark ? 'var(--ma-atlas-slate-400)' : 'var(--ma-atlas-slate-600)';

      if (kicker) {
        kicker.style.backgroundColor = isDark ? a.darkSoftBg : (isTinted ? 'var(--ma-white)' : a.softBg);
        kicker.style.color = isDark ? a.darkAccent : a.main;
      }
      if (ratioBadge) {
        ratioBadge.textContent = a.ratio;
        ratioBadge.style.backgroundColor = isDark ? 'color-mix(in srgb, var(--ma-royal-green-800) 35%, transparent)' : a.badgeBg;
        ratioBadge.style.color = isDark ? 'var(--ma-royal-green-300)' : a.badgeText;
      }
      if (alertBox) {
        alertBox.style.backgroundColor = isDark ? a.darkSoftBg : (isTinted ? 'var(--ma-white)' : a.softBg);
        alertBox.style.borderColor = isDark ? a.darkSoftBorder : a.softBorder;
        alertBox.style.color = isDark ? 'var(--ma-atlas-slate-200)' : a.darkText;
      }
      if (btnPrimary) {
        btnPrimary.style.backgroundColor = a.main;
        btnPrimary.style.color = 'var(--ma-white)';
      }
      if (btnSecondary) {
        btnSecondary.style.borderColor = isDark ? a.darkAccent : a.main;
        btnSecondary.style.color = isDark ? a.darkAccent : a.main;
      }

      accentPicker.querySelectorAll('[data-accent]').forEach(function (btn) {
        var on = btn.getAttribute('data-accent') === currentAccent;
        btn.setAttribute('aria-pressed', String(on));
        btn.style.opacity = on ? '1' : '0.68';
        btn.classList.toggle('ring-2', on);
      });

      surfacePicker.querySelectorAll('[data-surface]').forEach(function (btn) {
        var on = btn.getAttribute('data-surface') === currentSurface;
        btn.setAttribute('aria-pressed', String(on));
        btn.className = on
          ? 'px-3 py-1 rounded-md text-[11px] font-bold bg-ma-atlas-slate-900 text-white dark:bg-white dark:text-slate-900 transition'
          : 'px-3 py-1 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 border border-ma-atlas-slate-200 dark:border-slate-700 text-ma-atlas-slate-600 dark:text-slate-300 hover:border-ma-atlas-slate-400 transition';
      });
    }

    accentPicker.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-accent]');
      if (!btn) return;
      currentAccent = btn.getAttribute('data-accent') || 'ocean';
      render();
    });

    surfacePicker.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-surface]');
      if (!btn) return;
      currentSurface = btn.getAttribute('data-surface') || 'light';
      render();
    });

    render();
  }

  function initColorDemoProposal2() {
    var fgBox = document.getElementById('v3-fg-swatches');
    var bgBox = document.getElementById('v3-bg-swatches');
    var preview = document.getElementById('v3-preview');
    var codeOut = document.getElementById('v3-code-output');
    if (!fgBox && !codeOut) return;

    var SWATCHES = [
      { label: 'Blanc', token: '--ma-white' },
      { label: 'Ardoise 50', token: '--ma-atlas-slate-50' },
      { label: 'Ardoise 600', token: '--ma-atlas-slate-600' },
      { label: 'Ardoise 900', token: '--ma-atlas-slate-900' },
      { label: 'Vert 700', token: '--ma-royal-green-700' },
      { label: 'Rouge 600', token: '--ma-heritage-red-600' },
      { label: 'Or 500', token: '--ma-sahara-gold-500' },
      { label: 'Or 700', token: '--ma-sahara-gold-700' },
      { label: 'Océan 700', token: '--ma-ocean-blue-700' }
    ];
    SWATCHES.forEach(function (sw) { sw.hex = cssVarToHex(sw.token); });

    var fgHex = cssVarToHex('--ma-white');
    var bgHex = cssVarToHex('--ma-ocean-blue-700');

    function lum(hex) {
      var c = hex.replace('#', '');
      var r = parseInt(c.slice(0, 2), 16) / 255;
      var g = parseInt(c.slice(2, 4), 16) / 255;
      var b = parseInt(c.slice(4, 6), 16) / 255;
      function ch(v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
      return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
    }

    function ratio(a, b) {
      var la = lum(a);
      var lb = lum(b);
      return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    }

    function setVerdict(id, ok, label) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = label + ' · ' + (ok ? 'Pass' : 'Échec');
      el.className = 'px-2 py-0.5 rounded ' + (ok
        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
        : 'bg-red-100 dark:bg-red-950/60 text-red-800 dark:text-red-300');
    }

    function renderChecker() {
      if (!fgBox || !bgBox || !preview) return;
      var r = ratio(fgHex, bgHex);
      preview.style.backgroundColor = bgHex;
      preview.style.color = fgHex;
      var fgLabel = document.getElementById('v3-fg-hex');
      var bgLabel = document.getElementById('v3-bg-hex');
      var ratioEl = document.getElementById('v3-ratio-value');
      if (fgLabel) fgLabel.textContent = fgHex;
      if (bgLabel) bgLabel.textContent = bgHex;
      if (ratioEl) ratioEl.textContent = r.toFixed(1) + ':1';

      setVerdict('v3-verdict-aa', r >= 4.5, 'AA Normal');
      setVerdict('v3-verdict-large', r >= 3.0, 'AA Grand');
      setVerdict('v3-verdict-aaa', r >= 7.0, 'AAA');

      function drawDots(container, selected, onPick) {
        container.innerHTML = '';
        SWATCHES.forEach(function (sw) {
          var on = sw.hex.toUpperCase() === selected.toUpperCase();
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.title = sw.label + ' (' + sw.hex + ')';
          btn.setAttribute('aria-label', sw.label);
          btn.setAttribute('aria-pressed', String(on));
          btn.style.backgroundColor = sw.hex;
          btn.className = 'w-6 h-6 rounded-full border transition ' + (on
            ? 'border-white ring-2 ring-ma-ocean-blue-700 dark:ring-sky-400 scale-110'
            : 'border-black/20 dark:border-white/25 hover:scale-105');
          btn.addEventListener('click', function () { onPick(sw.hex); });
          container.appendChild(btn);
        });
      }

      drawDots(fgBox, fgHex, function (hex) { fgHex = hex; renderChecker(); });
      drawDots(bgBox, bgHex, function (hex) { bgHex = hex; renderChecker(); });
    }

    var swapBtn = document.getElementById('v3-swap-btn');
    if (swapBtn) {
      swapBtn.addEventListener('click', function () {
        var tmp = fgHex;
        fgHex = bgHex;
        bgHex = tmp;
        renderChecker();
      });
    }

    var copyPairBtn = document.getElementById('v3-copy-pair');
    if (copyPairBtn) {
      copyPairBtn.addEventListener('click', function () {
        var css = 'color: ' + fgHex + '; background-color: ' + bgHex + ';';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(css).then(function () {
            if (typeof window.showToast === 'function') window.showToast('Paire CSS copiée (' + ratio(fgHex, bgHex).toFixed(1) + ':1)', 'success');
          }).catch(function () {});
        }
      });
    }

    function buildSnippets() {
      var c = cssVarToHex;
      return {
        css: ':root {\n  --ma-royal-green: ' + c('--ma-royal-green') + ';\n  --ma-heritage-red: ' + c('--ma-heritage-red') + ';\n  --ma-sahara-gold: ' + c('--ma-sahara-gold') + ';\n  --ma-ocean-blue: ' + c('--ma-ocean-blue') + ';\n  --ma-bg-page: ' + c('--ma-atlas-slate-50') + ';\n  --ma-bg-surface: ' + c('--ma-white') + ';\n  --ma-text-primary: ' + c('--ma-atlas-slate-900') + ';\n  --ma-focus-ring: ' + c('--ma-sahara-gold-500') + ';\n}',
        tailwind: 'colors: {\n  ma: {\n    green: { 700: "' + c('--ma-royal-green-700') + '", 800: "' + c('--ma-royal-green-800') + '" },\n    red: { 600: "' + c('--ma-heritage-red-600') + '", 700: "' + c('--ma-heritage-red-700') + '" },\n    gold: { 500: "' + c('--ma-sahara-gold-500') + '", 700: "' + c('--ma-sahara-gold-700') + '" },\n    ocean: { 700: "' + c('--ma-ocean-blue-700') + '", 800: "' + c('--ma-ocean-blue-800') + '" }\n  }\n}',
        json: '{\n  "color": {\n    "green": { "sovereign": "' + c('--ma-royal-green-700') + '", "surface": "' + c('--ma-royal-green-50') + '" },\n    "red": { "primary": "' + c('--ma-heritage-red-600') + '", "surface": "' + c('--ma-heritage-red-50') + '" },\n    "gold": { "royal": "' + c('--ma-sahara-gold-500') + '", "dark": "' + c('--ma-sahara-gold-700') + '" },\n    "ocean": { "atlantic": "' + c('--ma-ocean-blue-700') + '", "surface": "' + c('--ma-ocean-blue-50') + '" }\n  }\n}'
      };
    }

    var codeFormat = 'css';
    var codeTabs = document.getElementById('v3-code-tabs');
    function renderCode() {
      var snippets = buildSnippets();
      if (codeOut) codeOut.textContent = snippets[codeFormat] || snippets.css;
      if (codeTabs) {
        codeTabs.querySelectorAll('[data-format]').forEach(function (t) {
          var on = t.getAttribute('data-format') === codeFormat;
          t.setAttribute('aria-selected', String(on));
          t.className = on
            ? 'px-2.5 py-1 rounded text-[11px] font-bold bg-slate-800 text-white transition'
            : 'px-2.5 py-1 rounded text-[11px] font-semibold text-slate-400 hover:text-white transition';
        });
      }
    }
    if (codeTabs) {
      codeTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-format]');
        if (!btn) return;
        codeFormat = btn.getAttribute('data-format') || 'css';
        renderCode();
      });
    }
    var copyCodeBtn = document.getElementById('v3-copy-code');
    if (copyCodeBtn) {
      copyCodeBtn.addEventListener('click', function () {
        var snippets = buildSnippets();
        var txt = snippets[codeFormat] || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            if (typeof window.showToast === 'function') window.showToast('Jetons ' + codeFormat.toUpperCase() + ' copiés', 'success');
          }).catch(function () {});
        }
      });
    }

    renderChecker();
    renderCode();
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.renderAdminTable();
    window.updateIncomeRange();
    window.updateChildrenRange();
    initInteractiveTabs();
    initFlatpickrDemos();
    initPrimaryNavSubmenus();
    initInteractiveAnatomy();
    initSliders();
    initColorSystemMatrix();
    initColorDemoProposal();
    initColorDemoProposal2();
  });
})();



