    let activeCategoryFilter = 'all';

    document.addEventListener('DOMContentLoaded', () => {
      lucide.createIcons();
      initSidebarAccordion();
      initSidebarSpy();
      initAlertTicker();

    });

    // 1. Thème Clair / Sombre & Contraste élevé
    function setTheme(mode) {
      const html = document.documentElement;
      const moon = document.getElementById('theme-icon-moon');
      const sun = document.getElementById('theme-icon-sun');
      const label = document.getElementById('theme-label');

      if (mode === 'dark') {
        html.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('portfolio-theme', 'dark'); } catch (_) {}
        if (moon) moon.classList.add('hidden');
        if (sun) sun.classList.remove('hidden');
        if (label) label.textContent = 'Mode Clair';
        showToast('Thème Sombre activé', 'info');
      } else {
        html.setAttribute('data-theme', 'light');
        try { localStorage.setItem('portfolio-theme', 'light'); } catch (_) {}
        if (sun) sun.classList.add('hidden');
        if (moon) moon.classList.remove('hidden');
        if (label) label.textContent = 'Mode Sombre';
        showToast('Thème Clair activé', 'info');
      }
    }

    function toggleDarkMode() {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    }

    function toggleHighContrast() {
      document.documentElement.classList.toggle('high-contrast');
      showToast('Contraste renforcé basculé', 'info');
    }

    // 2. Flash d'actualité du bandeau
    const ALERT_COUNT = 5;
    const ALERT_STEPS = ALERT_COUNT + 1;
    const ALERT_DELAY = 4000;
    const ALERT_TRANSITION = 700;
    let alertPos = 0;
    let alertTimer = null;
    let alertSnap = null;

    function alertRender() {
      const rot = document.getElementById('alert-rotator');
      if (!rot) return;
      const step = +(100 / ALERT_STEPS).toFixed(4);
      rot.style.transform = 'translateY(-' + (alertPos * step) + '%)';
      const items = rot.querySelectorAll('.alert-item');
      items.forEach((el, k) => {
        if (k === alertPos) el.removeAttribute('aria-hidden');
        else el.setAttribute('aria-hidden', 'true');
      });
    }

    function alertAdvance() {
      alertPos += 1;
      alertRender();
      if (alertPos < ALERT_COUNT) return;
      clearTimeout(alertSnap);
      alertSnap = setTimeout(() => {
        alertPos = 0;
        const rot = document.getElementById('alert-rotator');
        if (!rot) return;
        const prev = rot.style.transition;
        rot.style.transition = 'none';
        alertRender();
        void rot.offsetHeight;
        rot.style.transition = prev;
      }, ALERT_TRANSITION);
    }

    function alertStop() { if (alertTimer) { clearInterval(alertTimer); alertTimer = null; } }
    function alertStart() { alertStop(); alertTimer = setInterval(alertAdvance, ALERT_DELAY); }

    function initAlertTicker() {
      const ticker = document.getElementById('alert-ticker');
      if (!ticker) return;
      alertRender();
      ticker.addEventListener('mouseenter', alertStop);
      ticker.addEventListener('mouseleave', alertStart);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) alertStop(); else alertStart();
      });
      alertStart();
    }

    // 3. Toggle Mobile menu 
    
    function toggleMobileMenu(forceOpen) {
      const menu = document.getElementById('primary-navigation');
      const button = document.getElementById('mobile-menu-btn');
      if (!menu || !button) return;
      const isOpen = !menu.classList.contains('hidden');
      const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;
      menu.classList.toggle('hidden', !shouldOpen);
      button.setAttribute('aria-expanded', String(shouldOpen));
    }

    // 4. Accordéon du menu latéral + Scroll Spy
    const acc = { nav: null, aside: null, items: [], links: [], filtering: false };
    const sidebarSpy = { sections: [], last: null, ticking: false };

    function accSetOpen(item, open) {
      item.head.setAttribute('aria-expanded', open ? 'true' : 'false');
      item.panel.hidden = !open;
    }

    function accOpenExclusive(item) {
      acc.items.forEach((it) => accSetOpen(it, it === item));
    }

    function sidebarMarkActive(hash) {
      let active = null;
      acc.links.forEach((a) => {
        const on = !!hash && a.getAttribute('href') === hash;
        a.classList.toggle('ds-nav-active', on);
        if (on) { a.setAttribute('aria-current', 'location'); active = a; }
        else a.removeAttribute('aria-current');
      });
      const item = active ? acc.items.find((it) => it.panel === active.closest('ul')) : null;
      acc.items.forEach((it) => { it.head.classList.toggle('ds-nav-parent', it === item); });
      if (item && !acc.filtering) accOpenExclusive(item);
    }

    function initSidebarAccordion() {
      const nav = document.querySelector('#sidebar nav');
      if (!nav || nav.dataset.accReady === '1') return;
      nav.dataset.accReady = '1';
      acc.nav = nav;
      acc.aside = document.getElementById('sidebar');
      acc.items = Array.from(nav.querySelectorAll('.ds-acc-item')).map((root) => ({
        root,
        head: root.querySelector('.ds-acc-head'),
        panel: root.querySelector('.ds-acc-panel'),
        links: Array.from(root.querySelectorAll('a[href^="#"]'))
      })).filter((it) => it.head && it.panel);
      acc.items.forEach((it) => { acc.links = acc.links.concat(it.links); });

      nav.addEventListener('click', (e) => {
        const head = e.target.closest('.ds-acc-head');
        if (head && nav.contains(head)) {
          const item = acc.items.find((it) => it.head === head);
          if (!item) return;
          const open = item.head.getAttribute('aria-expanded') !== 'true';
          if (open) accOpenExclusive(item); else accSetOpen(item, false);
          return;
        }
        const link = e.target.closest('a[href^="#"]');
        if (link && nav.contains(link)) {
          const targetId = link.getAttribute('href').slice(1);
          if (activeCategoryFilter !== 'all') selectCategoryFilter('all');
          sidebarMarkActive('#' + targetId);
          const card = document.getElementById(targetId);
          if (card) {
            document.querySelectorAll('.ds-card-highlight').forEach(c => c.classList.remove('ds-card-highlight'));
            card.classList.add('ds-card-highlight');
            setTimeout(() => card.classList.remove('ds-card-highlight'), 1800);
          }
        }
      });
    }

    function initSidebarSpy() {
      if (!acc.nav) return;
      const sections = Array.from(document.querySelectorAll('.ds-category-section'));
      if (!sections.length) return;
      sidebarSpy.sections = sections;

      const onScroll = () => {
        if (sidebarSpy.ticking) return;
        sidebarSpy.ticking = true;
        window.requestAnimationFrame(() => {
          sidebarSpy.ticking = false;
          const line = window.innerHeight * 0.3;
          let currentCat = null;
          sections.forEach((sec) => {
            if (!sec.classList.contains('hidden') && sec.getBoundingClientRect().top <= line) {
              currentCat = sec.getAttribute('data-cat-section');
            }
          });
          if (currentCat && !acc.filtering) {
            const catMap = {
              foundations: 'ds-cat-1',
              actions: 'ds-cat-2',
              forms: 'ds-cat-3',
              content: 'ds-cat-4',
              status: 'ds-cat-5',
              navigation: 'ds-cat-6',
              crosscutting: 'ds-cat-7',
              layout: 'ds-cat-8'
            };
            const targetItem = acc.items.find(it => it.panel.id === catMap[currentCat]);
            if (targetItem) accOpenExclusive(targetItem);
          }
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // 5. Filtrage combiné : Recherche texte + Pills de catégories
    function applyCombinedFilters() {
      const searchInput = document.getElementById('component-search');
      const q = (searchInput ? searchInput.value : '').toLowerCase().trim();
      let totalVisible = 0;

      document.querySelectorAll('.ds-category-section').forEach(section => {
        const secCat = section.getAttribute('data-cat-section');
        const catAllowed = activeCategoryFilter === 'all' || activeCategoryFilter === secCat;
        let secVisible = 0;

        section.querySelectorAll('.ds-card').forEach(card => {
          const text = ((card.getAttribute('data-keywords') || '') + ' ' + card.innerText).toLowerCase();
          const matchSearch = !q || text.includes(q);
          const show = catAllowed && matchSearch;
          card.classList.toggle('hidden', !show);
          if (show) {
            secVisible++;
            totalVisible++;
          }
        });

        section.classList.toggle('hidden', secVisible === 0);
      });

      const vc = document.getElementById('visible-count');
      if (vc) vc.textContent = totalVisible;
      const emptyState = document.getElementById('empty-search-state');
      if (emptyState) emptyState.classList.toggle('hidden', totalVisible > 0);
      filterSidebarMenu(q);
    }

    function filterComponents(query) {
      const desktopSearch = document.getElementById('component-search');
      if (desktopSearch && desktopSearch.value !== query) desktopSearch.value = query;
      applyCombinedFilters();
    }

    function selectCategoryFilter(cat) {
      activeCategoryFilter = cat;
      document.querySelectorAll('.cat-filter-btn').forEach(btn => {
        const isActive = btn.getAttribute('data-cat-btn') === cat;
        btn.classList.toggle('bg-ma-atlas-slate-900', isActive);
        btn.classList.toggle('dark:bg-white', isActive);
        btn.classList.toggle('text-white', isActive);
        btn.classList.toggle('dark:text-slate-900', isActive);
        btn.classList.toggle('font-bold', isActive);

        btn.classList.toggle('bg-white', !isActive);
        btn.classList.toggle('dark:bg-slate-900', !isActive);
        btn.classList.toggle('border', !isActive);
        btn.classList.toggle('border-ma-atlas-slate-200', !isActive);
        btn.classList.toggle('dark:border-slate-700', !isActive);
        btn.classList.toggle('text-ma-atlas-slate-700', !isActive);
        btn.classList.toggle('dark:text-slate-300', !isActive);
        btn.classList.toggle('font-semibold', !isActive);
      });
      applyCombinedFilters();
    }

    function resetAllFilters() {
      const searchInput = document.getElementById('component-search');
      if (searchInput) searchInput.value = '';
      selectCategoryFilter('all');
    }

    function filterSidebarMenu(q) {
      if (!acc.nav) return;
      acc.filtering = !!q;
      acc.items.forEach((item) => {
        let visible = 0;
        item.links.forEach((a) => {
          const match = !q || a.textContent.toLowerCase().includes(q);
          const li = a.closest('li');
          if (li) li.classList.toggle('hidden', !match);
          if (match) visible++;
        });
        const show = !q || visible > 0;
        item.root.classList.toggle('hidden', !show);
        if (q && show) accSetOpen(item, true);
      });
    }

    // 6. Toasts & Raccourci Ctrl+K
    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      const styles = {
        success: 'bg-ma-royal-green-800 border-ma-royal-green-600 text-white',
        info: 'bg-ma-atlas-slate-900 border-ma-ocean-blue-500 text-white',
        error: 'bg-ma-heritage-red-700 border-ma-heritage-red-500 text-white'
      };
      toast.className = `pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-semibold transition-all duration-300 ${styles[type] || styles.info}`;
      toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-ma-sahara-gold-300"></span><span>${message}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
      }, 2600);
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('component-search')?.focus();
      }
    });
