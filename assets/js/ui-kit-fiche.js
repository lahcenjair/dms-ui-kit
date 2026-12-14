    document.addEventListener('DOMContentLoaded', () => {
      lucide.createIcons();
      initAlertTicker();
      initDemo();
      initCodeTabs();
      initTocSpy();

      window.addEventListener('scroll', () => {
        const btn = document.getElementById('floating-back-to-top');
        if (window.scrollY > 400) {
          btn.classList.remove('hidden');
          btn.classList.add('inline-flex');
        } else {
          btn.classList.add('hidden');
          btn.classList.remove('inline-flex');
        }
      });
    });

    // 1. Thème clair / sombre & contraste renforcé
    function setTheme(mode) {
      const html = document.documentElement;
      const moon = document.getElementById('theme-icon-moon');
      const sun = document.getElementById('theme-icon-sun');
      const label = document.getElementById('theme-label');

      if (mode === 'dark') {
        html.classList.add('dark');
        moon.classList.add('hidden');
        sun.classList.remove('hidden');
        label.textContent = 'Mode Clair';
        showToast('Thème Sombre activé', 'info');
      } else {
        html.classList.remove('dark');
        sun.classList.add('hidden');
        moon.classList.remove('hidden');
        label.textContent = 'Mode Sombre';
        showToast('Thème Clair activé', 'info');
      }
    }

    function toggleDarkMode() {
      setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
    }

    function toggleHighContrast() {
      document.documentElement.classList.toggle('high-contrast');
      showToast('Contraste renforcé basculé', 'info');
    }

    // 2. Bandeau d'actualités : 5 messages, défilement vers le haut en boucle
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

    // 3. Menu mobile
    function toggleMobileMenu(forceOpen) {
      const menu = document.getElementById('primary-navigation');
      const button = document.getElementById('mobile-menu-btn');
      const isOpen = !menu.classList.contains('hidden');
      const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;
      menu.classList.toggle('hidden', !shouldOpen);
      button.setAttribute('aria-expanded', String(shouldOpen));
    }

    // 4. Toasts & raccourci Ctrl/⌘ + K
    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const styles = {
        success: 'bg-ma-green-800 border-ma-green-600 text-white',
        info: 'bg-ma-slate-900 border-ma-ocean-500 text-white',
        error: 'bg-ma-red-700 border-ma-red-500 text-white'
      };
      toast.className = `pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-semibold transition-all duration-300 ${styles[type] || styles.info}`;
      toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-ma-gold-300"></span><span>${message}</span>`;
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

    // 5. Recherche : filtre le sommaire de la fiche
    function filterComponents(query) {
      const input = document.getElementById('component-search');
      if (input && input.value !== query) input.value = query;
      const q = (query || '').trim().toLowerCase();
      const links = Array.from(document.querySelectorAll('#fiche-toc a[href^="#"]'));
      let visible = 0;
      links.forEach((a) => {
        const match = !q || a.textContent.toLowerCase().includes(q);
        a.classList.toggle('hidden', !match);
        if (match) visible++;
      });
      const empty = document.getElementById('toc-empty-state');
      if (empty) empty.classList.toggle('hidden', visible > 0);
    }

    // 6. Démo interactive de la fiche
    const DEMO_VARIANTS = {
      red: {
        name: 'rouge institutionnel',
        cls: 'text-white bg-[#C1272D] shadow-sm',
        code: 'ds-btn ds-btn--primary'
      },
      green: {
        name: 'vert souverain',
        cls: 'text-white bg-[#006233] shadow-sm',
        code: 'ds-btn ds-btn--success'
      },
      secondary: {
        name: 'secondaire',
        cls: 'text-ma-slate-800 dark:text-slate-200 bg-ma-slate-100 dark:bg-slate-800 border border-ma-slate-300 dark:border-slate-700',
        code: 'ds-btn ds-btn--secondary'
      },
      outline: {
        name: 'outline',
        cls: 'text-ma-ocean-700 dark:text-sky-300 border border-ma-ocean-700 dark:border-sky-400',
        code: 'ds-btn ds-btn--outline'
      }
    };

    const DEMO_SIZES = {
      sm: { name: 'SM', cls: 'px-3 py-1.5 text-xs', code: 'ds-btn--sm', height: '32 px' },
      md: { name: 'MD', cls: 'px-4 py-2 text-xs', code: 'ds-btn--md', height: '40 px' },
      lg: { name: 'LG', cls: 'px-6 py-3 text-sm', code: 'ds-btn--lg', height: '48 px' }
    };

    const DEMO_STATES = {
      default: { name: 'défaut' },
      hover: { name: 'survol simulé' },
      focus: { name: 'focus simulé' },
      loading: { name: 'chargement' },
      error: { name: 'erreur' },
      disabled: { name: 'désactivé' }
    };

    const DEMO_LABELS = { fr: 'Continuer la démarche', ar: 'متابعة الإجراء' };

    const demo = { variant: 'red', size: 'md', state: 'default', lang: 'fr' };

    function demoChipGroup(btn) {
      return Array.from(btn.parentElement.querySelectorAll('.demo-chip'));
    }

    function demoSelect(group, btn) {
      demoChipGroup(btn).forEach((c) => {
        const on = c === btn;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      if (group === 'variant') demo.variant = btn.dataset.demoVariant;
      if (group === 'size') demo.size = btn.dataset.demoSize;
      if (group === 'state') demo.state = btn.dataset.demoState;
      if (group === 'lang') {
        demo.lang = btn.dataset.demoLang;
        const input = document.getElementById('demo-label');
        if (input) input.value = DEMO_LABELS[demo.lang];
      }
      renderDemo();
    }

    function renderDemo() {
      const btn = document.getElementById('demo-btn');
      const labelEl = document.getElementById('demo-btn-label');
      const live = document.getElementById('demo-live');
      const snippet = document.getElementById('demo-snippet');
      const error = document.getElementById('demo-error');
      const input = document.getElementById('demo-label');
      if (!btn) return;

      const variant = DEMO_VARIANTS[demo.variant];
      const size = DEMO_SIZES[demo.size];
      const state = DEMO_STATES[demo.state];
      const label = (input && input.value.trim()) || DEMO_LABELS[demo.lang];

      const classes = ['inline-flex', 'items-center', 'justify-center', 'gap-1.5', 'rounded-lg', 'font-semibold', 'transition', variant.cls, size.cls];

      if (demo.state === 'hover') classes.push('fiche-hover-sim');
      if (demo.state === 'focus') classes.push('fiche-sim-focus');
      if (demo.state === 'loading') classes.push('opacity-80', 'cursor-wait');
      if (demo.state === 'error') classes.push('ring-2', 'ring-ma-red-500', 'ring-offset-2', 'ring-offset-white', 'dark:ring-offset-slate-900');
      if (demo.state === 'disabled') classes.push('opacity-60', 'cursor-not-allowed', 'text-ma-slate-400', 'dark:text-slate-500', 'bg-ma-slate-100', 'dark:bg-slate-800', 'border', 'border-ma-slate-200', 'dark:border-slate-700');

      btn.className = classes.join(' ');
      btn.lang = demo.lang;
      btn.dir = demo.lang === 'ar' ? 'rtl' : 'ltr';

      const busy = demo.state === 'loading';
      btn.disabled = demo.state === 'loading' || demo.state === 'disabled';
      if (busy) btn.setAttribute('aria-busy', 'true'); else btn.removeAttribute('aria-busy');
      if (demo.state === 'error') btn.setAttribute('aria-describedby', 'demo-error');
      else btn.removeAttribute('aria-describedby');

      const spinner = '<i data-lucide="loader-circle" class="w-3.5 h-3.5 animate-spin" aria-hidden="true"></i>';
      const arrow = demo.lang === 'ar'
        ? '<i data-lucide="arrow-left" class="w-3.5 h-3.5" aria-hidden="true"></i>'
        : '<i data-lucide="arrow-right" class="w-3.5 h-3.5" aria-hidden="true"></i>';

      btn.innerHTML = (busy ? spinner : arrow) + '<span id="demo-btn-label"></span>';
      btn.querySelector('#demo-btn-label').textContent = label;

      if (error) error.classList.toggle('hidden', demo.state !== 'error');

      if (live) {
        live.textContent = 'État affiché : ' + state.name
          + ' · variante ' + variant.name
          + ' · taille ' + size.name + ' (' + size.height + ')'
          + ' · ' + (demo.lang === 'ar' ? 'arabe, RTL' : 'français') + '.';
      }

      if (snippet) {
        snippet.textContent = '<button type="button" class="' + variant.code + ' ' + size.code + '"'
          + (busy ? ' aria-busy="true" disabled' : '')
          + (demo.state === 'disabled' ? ' aria-disabled="true"' : '')
          + (demo.state === 'error' ? ' aria-describedby="aide-erreur"' : '')
          + '>' + label + '</button>';
      }

      if (window.lucide) lucide.createIcons();
    }

    function initDemo() {
      document.querySelectorAll('[data-demo-variant]').forEach((b) =>
        b.addEventListener('click', () => demoSelect('variant', b)));
      document.querySelectorAll('[data-demo-size]').forEach((b) =>
        b.addEventListener('click', () => demoSelect('size', b)));
      document.querySelectorAll('[data-demo-state]').forEach((b) =>
        b.addEventListener('click', () => demoSelect('state', b)));
      document.querySelectorAll('[data-demo-lang]').forEach((b) =>
        b.addEventListener('click', () => demoSelect('lang', b)));

      const input = document.getElementById('demo-label');
      if (input) input.addEventListener('input', renderDemo);

      renderDemo();
    }

    // 7. Onglets de code + copie
    function initCodeTabs() {
      const tabs = Array.from(document.querySelectorAll('.fiche-tab'));
      if (!tabs.length) return;

      function select(tab) {
        tabs.forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
      }

      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(tab));
        tab.addEventListener('keydown', (e) => {
          let next = null;
          if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
          if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
          if (e.key === 'Home') next = tabs[0];
          if (e.key === 'End') next = tabs[tabs.length - 1];
          if (!next) return;
          e.preventDefault();
          select(next);
          next.focus();
        });
      });

      const copyBtn = document.getElementById('copy-code-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          const active = document.querySelector('.fiche-tab[aria-selected="true"]');
          const panel = active && document.getElementById(active.getAttribute('aria-controls'));
          const code = panel && panel.querySelector('code');
          if (!code) return;
          try {
            await navigator.clipboard.writeText(code.textContent);
            showToast('Code copié dans le presse-papiers', 'success');
          } catch (err) {
            showToast('Copie impossible : sélectionnez le code manuellement', 'error');
          }
        });
      }
    }

    // 8. Sommaire : surlignage de la rubrique courante
    function initTocSpy() {
      const links = Array.from(document.querySelectorAll('#fiche-toc a[href^="#"]'));
      const sections = links
        .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
        .filter(Boolean);
      if (!sections.length) return;

      let ticking = false;
      const update = () => {
        ticking = false;
        const line = window.innerHeight * 0.3;
        let current = sections[0];
        sections.forEach((sec) => {
          if (sec.getBoundingClientRect().top <= line) current = sec;
        });
        links.forEach((a) => {
          const on = a.getAttribute('href') === '#' + current.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      };

      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      }, { passive: true });
      update();
    }
