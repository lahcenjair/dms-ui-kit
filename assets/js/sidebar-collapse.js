(function () {
  'use strict';

  var STORAGE_KEY = 'dsm-sidebar-collapsed';
  var aside = document.getElementById('sidebar') || document.getElementById('fiche-toc');
  if (!aside || aside.dataset.sidebarCollapseReady === '1') return;
  aside.dataset.sidebarCollapseReady = '1';

  var parent = aside.parentElement;
  if (!parent) return;

  // Les fiches 18 à 23 utilisent un aside sans carte dont le contenu est sticky.
  var isFloatingVariant = !!aside.querySelector(':scope > .sticky');

  var ICON_CLOSE =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>';
  var ICON_OPEN =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>';

  function readPreference() {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function savePreference(collapsed) {
    try {
      localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
    } catch (_) {}
  }

  function transferClasses(from, to, names) {
    names.forEach(function (name) {
      if (from.classList.contains(name)) {
        from.classList.remove(name);
        to.classList.add(name);
      }
    });
  }

  // 1. Colonne enveloppante : la carte latérale puis le lien de repli en dessous.
  var col = document.createElement('div');
  col.className = 'ds-sidebar-col' + (isFloatingVariant ? ' ds-sidebar-col--floating' : '');
  parent.insertBefore(col, aside);

  if (isFloatingVariant) {
    transferClasses(aside, col, ['hidden', 'lg:block', 'w-72', 'shrink-0', 'py-8']);
    var stickyInner = aside.querySelector(':scope > .sticky');
    if (stickyInner) stickyInner.classList.remove('sticky', 'top-28');
  } else {
    transferClasses(aside, col, [
      'hidden', 'lg:block', 'lg:sticky', 'lg:top-[137px]', 'z-30', 'lg:w-72',
      'self-start', 'shrink-0', 'my-8'
    ]);
  }
  aside.classList.add('ds-sidebar-card');
  col.appendChild(aside);

  // 2. Bouton pleine largeur avec texte, placé après la carte.
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ds-sidebar-toggle gov-focus';
  btn.setAttribute('aria-controls', aside.id);
  btn.innerHTML =
    '<span class="ds-sidebar-ico ds-sidebar-ico-close">' + ICON_CLOSE + '</span>' +
    '<span class="ds-sidebar-ico ds-sidebar-ico-open">' + ICON_OPEN + '</span>' +
    '<span class="ds-sidebar-toggle-text"></span>';
  var labelEl = btn.querySelector('.ds-sidebar-toggle-text');
  col.appendChild(btn);

  function placeToggle(collapsed) {
    if (collapsed) {
      if (btn.parentNode !== document.body) document.body.appendChild(btn);
      btn.classList.add('ds-sidebar-toggle--floating');
    } else {
      if (btn.parentNode !== col) col.appendChild(btn);
      btn.classList.remove('ds-sidebar-toggle--floating');
    }
  }

  function applyState(collapsed, persist, keepFocus) {
    placeToggle(collapsed);
    col.classList.toggle('ds-sidebar-collapsed', collapsed);
    btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    var label = collapsed ? 'Déplier le menu latéral' : 'Réduire le menu latéral';
    labelEl.textContent = label;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    if (persist) savePreference(collapsed);
    if (keepFocus) {
      try {
        btn.focus({ preventScroll: true });
      } catch (_) {
        btn.focus();
      }
    }
  }

  applyState(readPreference(), false, false);

  btn.addEventListener('click', function () {
    applyState(!col.classList.contains('ds-sidebar-collapsed'), true, true);
  });
})();
