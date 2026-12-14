function toggleDarkMode() {
  var html = document.documentElement;
  var isDark = html.classList.toggle('dark');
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
  var cards = Array.prototype.slice.call(document.querySelectorAll('.ds-category-section .ds-card[id]'));
  var lastHash = null;
  var ticking = false;

  function setOpen(item, open) {
    item.head.setAttribute('aria-expanded', open ? 'true' : 'false');
    item.panel.hidden = !open;
  }

  function openExclusive(item) {
    items.forEach(function (otherItem) { setOpen(otherItem, otherItem === item); });
  }

  function markActive(hash) {
    var active = null;
    links.forEach(function (link) {
      var isActive = !!hash && link.getAttribute('href') === hash;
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
    if (!aside) return;
    var link = nav.querySelector('.ds-nav-active');
    var panel = link && link.closest('.ds-acc-panel');
    if (!link || !panel || panel.hidden) return;

    var linkRect = link.getBoundingClientRect();
    var asideRect = aside.getBoundingClientRect();
    if (linkRect.bottom > asideRect.bottom) aside.scrollTop += linkRect.bottom - asideRect.bottom;
    else if (linkRect.top < asideRect.top) aside.scrollTop -= asideRect.top - linkRect.top;
  }

  function currentHash() {
    var threshold = window.innerHeight * 0.35;
    var current = null;
    var firstVisible = null;
    var lastVisible = null;

    cards.forEach(function (card) {
      var section = card.closest('.ds-category-section');
      if (card.classList.contains('hidden') || (section && section.classList.contains('hidden'))) return;

      var rect = card.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        if (!firstVisible) firstVisible = card;
        lastVisible = card;
      }
      if (rect.top <= threshold) current = card;
    });

    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && lastVisible) current = lastVisible;
    if (!current) current = firstVisible;
    return current ? '#' + current.id : '';
  }

  function applyScrollSpy(force) {
    var hash = currentHash();
    if (!force && hash === lastHash) return;
    lastHash = hash;
    markActive(hash);
    revealActive();
  }

  function scheduleScrollSpy() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      applyScrollSpy(false);
    });
  }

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
      markActive(link.getAttribute('href'));
      lastHash = link.getAttribute('href');
      revealActive();
    }
  });

  window.addEventListener('scroll', scheduleScrollSpy, { passive: true });
  window.addEventListener('resize', scheduleScrollSpy);
  window.addEventListener('hashchange', scheduleScrollSpy);
  applyScrollSpy(true);
});
lucide.createIcons();
