    document.addEventListener('DOMContentLoaded', () => {
      lucide.createIcons();
      renderAdminTable();
      updateIncomeRange();
      updateChildrenRange();
      initSliders();
      initSidebarAccordion();
      initSidebarSpy();
      initAlertTicker();
      // Sélecteur de langue du bandeau : bascule visuelle de la langue active
      document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const group = btn.closest('[role="group"]');
          if (!group) return;
          group.querySelectorAll('.lang-btn').forEach((b) => {
            const on = b === btn;
            b.setAttribute('aria-pressed', String(on));
            b.classList.toggle('bg-white', on);
            b.classList.toggle('text-ma-green-800', on);
            b.classList.toggle('text-white/75', !on);
          });
        });
      });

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

    // 1. Thème Clair / Sombre & Contraste élevé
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
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'light' : 'dark');
    }

    function toggleHighContrast() {
      document.documentElement.classList.toggle('high-contrast');
      showToast('Contraste renforcé basculé', 'info');
    }

    // 1bis. Flash d'actualité du bandeau : 5 messages qui défilent vers le haut, en boucle
    const ALERT_COUNT = 5;               // messages réels
    const ALERT_STEPS = ALERT_COUNT + 1; // + 1 doublon du 1er message : boucle sans à-coup
    const ALERT_DELAY = 4000;
    const ALERT_TRANSITION = 700;        // ms, aligné sur la transition CSS
    let alertPos = 0;                    // 0..5 (5 = doublon du 1er message)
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
      const win = document.getElementById('alert-window');
      if (win && items[alertPos]) win.title = items[alertPos].textContent.trim();
    }

    function alertShow(i) {
      clearTimeout(alertSnap);
      alertPos = ((i % ALERT_STEPS) + ALERT_STEPS) % ALERT_STEPS;
      alertRender();
    }

    function alertAdvance() {
      alertPos += 1;
      alertRender();
      if (alertPos < ALERT_COUNT) return; // messages réels encore à afficher
      // Doublon du 1er message atteint : on termine la glissée, puis on repart de 0
      // sans transition. Doublon et message réel étant identiques, la boucle est
      // invisible — plus de retour en arrière à travers les items précédents.
      clearTimeout(alertSnap);
      alertSnap = setTimeout(() => {
        alertPos = 0;
        const rot = document.getElementById('alert-rotator');
        if (!rot) return;
        const prev = rot.style.transition;
        rot.style.transition = 'none';
        alertRender();
        void rot.offsetHeight; // force le recalcul avant de réactiver la transition
        rot.style.transition = prev;
      }, ALERT_TRANSITION);
    }

    function alertStop() {
      if (alertTimer) { clearInterval(alertTimer); alertTimer = null; }
    }

    function alertStart() {
      alertStop();
      alertTimer = setInterval(alertAdvance, ALERT_DELAY);
    }

    function initAlertTicker() {
      const ticker = document.getElementById('alert-ticker');
      if (!ticker) return;
      alertShow(0);
      // WCAG 2.2.2 : pause au survol et onglet inactif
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
      const isOpen = !menu.classList.contains('hidden');
      const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;
      menu.classList.toggle('hidden', !shouldOpen);
      button.setAttribute('aria-expanded', String(shouldOpen));
      button.setAttribute('aria-label', shouldOpen ? 'Fermer le menu' : 'Ouvrir le menu');
      if (!shouldOpen) closeMegaMenu();
    }

    function toggleMegaMenu(forceOpen) {
      const panel = document.getElementById('primary-mega-menu');
      const button = document.getElementById('services-menu-btn');
      const chevron = document.getElementById('services-menu-chevron');
      if (!panel || !button) return;
      const isOpen = !panel.classList.contains('hidden');
      const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;
      panel.classList.toggle('hidden', !shouldOpen);
      button.setAttribute('aria-expanded', String(shouldOpen));
      button.classList.toggle('border-ma-red-hover', shouldOpen);
      button.classList.toggle('text-ma-red-700', shouldOpen);
      button.classList.toggle('dark:text-red-400', shouldOpen);
      if (chevron) chevron.classList.toggle('rotate-180', shouldOpen);
    }

    function closeMegaMenu() {
      toggleMegaMenu(false);
    }

    document.querySelectorAll('#primary-navigation a').forEach((link) => {
      link.addEventListener('click', () => {
        closeMegaMenu();
        if (window.innerWidth < 1024) toggleMobileMenu(false);
      });
    });

    document.addEventListener('click', (event) => {
      const servicesMenu = document.getElementById('services-menu');
      if (servicesMenu && !servicesMenu.contains(event.target)) closeMegaMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMegaMenu();
        document.getElementById('services-menu-btn')?.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) toggleMobileMenu(false);
    });

    // 2bis. Accordéon du menu latéral #sidebar (rubriques repliables + suivi de défilement)
    const acc = { nav: null, aside: null, items: [], links: [], filtering: false };
    const sidebarSpy = { sections: [], last: null, ticking: false };

    function accSetOpen(item, open) {
      item.head.setAttribute('aria-expanded', open ? 'true' : 'false');
      item.panel.hidden = !open;
    }

    // Accordéon exclusif : une seule rubrique ouverte à la fois
    function accOpenExclusive(item) {
      acc.items.forEach((it) => accSetOpen(it, it === item));
    }

    // Marque le lien courant et ouvre automatiquement sa rubrique (même si elle était fermée)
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

    // Fait défiler le menu pour garder le lien courant dans le champ visible
    function sidebarRevealActive() {
      if (!acc.nav || !acc.aside) return;
      const link = acc.nav.querySelector('.ds-nav-active');
      if (!link) return;
      const panel = link.closest('.ds-acc-panel');
      if (!panel || panel.hidden) return;
      const lr = link.getBoundingClientRect();
      const ar = acc.aside.getBoundingClientRect();
      if (lr.bottom > ar.bottom) acc.aside.scrollTop += lr.bottom - ar.bottom;
      else if (lr.top < ar.top) acc.aside.scrollTop -= ar.top - lr.top;
    }

    function initSidebarAccordion() {
      const nav = document.querySelector('#sidebar nav');
      if (!nav || nav.dataset.accReady === '1') return;
      nav.dataset.accReady = '1';
      acc.nav = nav;
      acc.aside = document.getElementById('sidebar');
      acc.items = Array.prototype.slice.call(nav.querySelectorAll('.ds-acc-item'))
        .map((root) => ({
          root: root,
          head: root.querySelector('.ds-acc-head'),
          panel: root.querySelector('.ds-acc-panel'),
          links: Array.prototype.slice.call(root.querySelectorAll('a[href^="#"]'))
        }))
        .filter((it) => it.head && it.panel);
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
          sidebarMarkActive(link.getAttribute('href'));
        }
      });

      if (window.location.hash.length > 1) sidebarMarkActive(window.location.hash);
      window.addEventListener('hashchange', () => sidebarMarkActive(window.location.hash));
    }

    // Section courante : la dernière dont le haut a dépassé 35 % de la fenêtre
    function sidebarSpyCurrent() {
      const line = window.innerHeight * 0.35;
      let current = null;
      let lastVisible = null;
      sidebarSpy.sections.forEach((s) => {
        if (s.classList.contains('hidden')) return; // masqué par la recherche
        lastVisible = s;
        if (s.getBoundingClientRect().top <= line) current = s;
      });
      // Dernière section de la page : elle reste courante même si son haut passe sous la ligne
      const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 4);
      if (atBottom && lastVisible) current = lastVisible;
      return current ? '#' + current.id : '';
    }

    function sidebarSpyApply(force) {
      const hash = sidebarSpyCurrent();
      if (!force && hash === sidebarSpy.last) return;
      sidebarSpy.last = hash;
      sidebarMarkActive(hash);
      sidebarRevealActive();
    }

    // Suivi de défilement : ouvre la rubrique de la section affichée et ferme la précédente
    function initSidebarSpy() {
      if (!acc.nav) return;
      const sections = Array.prototype.slice.call(document.querySelectorAll('section.ds-component[id]'));
      if (!sections.length) return;
      sidebarSpy.sections = sections;

      const onScroll = () => {
        if (sidebarSpy.ticking) return;
        sidebarSpy.ticking = true;
        window.requestAnimationFrame(() => {
          sidebarSpy.ticking = false;
          sidebarSpyApply();
        });
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      sidebarSpyApply(true);
    }

    // 3. Copie presse-papiers & Toasts
    function copyText(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }

    function copyColor(hex, token) {
      copyText(`${hex} /* var(${token}) */`);
      showToast(`Couleur copiée : ${hex} (${token})`, 'success');
    }

    function copyShareLink() {
      copyText(window.location.href);
      showToast('Lien officiel copié dans le presse-papiers', 'success');
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const styles = {
        success: 'bg-ma-green-800 border-ma-green-600 text-white',
        info: 'bg-ma-slate-900 border-ma-ocean-500 text-white',
        error: 'bg-ma-red-700 border-ma-red-500 text-white'
      };
      toast.className = `pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-semibold transition-all duration-300 ${styles[type] || styles.info}`;
      toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-ma-gold-400"></span><span>${message}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
      }, 2800);
    }

    function readAccessibleTranscript() {
      const transcript = document.getElementById('accessible-transcript-text');
      if (!transcript) {
        showToast('Transcription introuvable.', 'error');
        return;
      }

      if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
        showToast('La lecture audio n’est pas prise en charge par ce navigateur.', 'error');
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(transcript.textContent.trim());
      utterance.lang = 'fr-FR';
      window.speechSynthesis.speak(utterance);
    }

    // 4. Interactions formulaires & table
    function simulateFileUpload() {
      const list = document.getElementById('uploaded-files-list');
      const div = document.createElement('div');
      div.className = 'flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs';
      div.innerHTML = `<span class="font-medium flex items-center gap-2"><i data-lucide="file-check" class="w-4 h-4 text-ma-green-700"></i> Justificatif_${Math.floor(Math.random()*900+100)}.pdf (850 Ko) — Validé</span><button onclick="this.parentElement.remove()" class="text-ma-slate-400 hover:text-red-600"><i data-lucide="x" class="w-4 h-4"></i></button>`;
      list.appendChild(div);
      lucide.createIcons();
      showToast('Fichier téléversé avec succès', 'success');
    }

    function togglePasswordVisibility(id) {
      const inp = document.getElementById(id || 'demo-password');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    }

    function checkPasswordStrength(val, labelId, lang) {
      const lbl = document.getElementById(labelId || 'pwd-strength-label');
      const ar = lang === 'ar';
      if (val.length >= 10) {
        lbl.textContent = ar ? 'القوة: عالية' : 'Robustesse : Élevée';
        lbl.className = 'text-[11px] font-bold text-ma-green-700 dark:text-emerald-400';
      } else if (val.length >= 6) {
        lbl.textContent = ar ? 'القوة: متوسطة' : 'Robustesse : Moyenne';
        lbl.className = 'text-[11px] font-bold text-amber-600';
      } else {
        lbl.textContent = ar ? 'القوة: ضعيفة' : 'Robustesse : Faible';
        lbl.className = 'text-[11px] font-bold text-ma-red-600';
      }
    }

    const TABLE_PAGE_SIZE = 5;
    let tablePageNum = 1;

    const adminRecords = [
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

    function renderAdminTable() {
      const f = document.getElementById('table-status-filter').value;
      const tbody = document.getElementById('admin-table-body');
      const badges = {
        'Validé': 'bg-emerald-50 text-emerald-800 border-emerald-200',
        'En cours': 'bg-sky-50 text-sky-800 border-sky-200',
        'Complément': 'bg-amber-50 text-amber-800 border-amber-200'
      };
      const rows = adminRecords.filter(r => f === 'ALL' || r.status === f);
      const pages = Math.max(1, Math.ceil(rows.length / TABLE_PAGE_SIZE));
      if (tablePageNum > pages) tablePageNum = pages;
      if (tablePageNum < 1) tablePageNum = 1;
      const start = (tablePageNum - 1) * TABLE_PAGE_SIZE;
      tbody.innerHTML = rows.slice(start, start + TABLE_PAGE_SIZE).map(r => `
        <tr>
          <td class="py-3 px-5 font-mono font-bold">${r.id}</td>
          <td class="py-3 px-5">${r.citizen}</td>
          <td class="py-3 px-5">${r.service}</td>
          <td class="py-3 px-5 text-ma-slate-500">${r.region}</td>
          <td class="py-3 px-5"><span class="px-2.5 py-0.5 text-[11px] font-bold border rounded-full ${badges[r.status] || ''}">${r.status}</span></td>
        </tr>
      `).join('');
      document.getElementById('table-range-label').textContent = rows.length
        ? `Affichage ${start + 1}–${Math.min(start + TABLE_PAGE_SIZE, rows.length)} sur ${rows.length} dossiers`
        : 'Aucun dossier';
      let nums = '';
      for (let p = 1; p <= pages; p++) {
        const cur = p === tablePageNum;
        nums += `<button type="button" onclick="tableGoPage(${p})" class="w-8 h-8 text-[11px] font-bold rounded-lg border transition ${cur ? 'bg-ma-ocean-700 border-ma-ocean-700 text-white' : 'border-ma-slate-300 dark:border-slate-600 text-ma-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'}"${cur ? ' aria-current="page"' : ''}>${p}</button>`;
      }
      document.getElementById('table-page-numbers').innerHTML = nums;
      document.getElementById('table-prev-btn').disabled = tablePageNum <= 1;
      document.getElementById('table-next-btn').disabled = tablePageNum >= pages;
    }

    function tablePageStep(d) {
      tablePageNum += d;
      renderAdminTable();
    }

    function tableGoPage(p) {
      tablePageNum = p;
      renderAdminTable();
    }

    function tableFilterChange() {
      tablePageNum = 1;
      renderAdminTable();
    }

    function updateIncomeRange(changed) {
      const minEl = document.getElementById('income-min');
      const maxEl = document.getElementById('income-max');
      let lo = Number(minEl.value);
      let hi = Number(maxEl.value);
      if (lo > hi) {
        if (changed === 'min') { lo = hi; minEl.value = lo; }
        else if (changed === 'max') { hi = lo; maxEl.value = hi; }
      }
      const span = Number(maxEl.max) - Number(minEl.min);
      const pct = v => ((v - Number(minEl.min)) / span) * 100;
      const track = document.getElementById('income-range-track');
      track.style.left = pct(lo) + '%';
      track.style.width = (pct(hi) - pct(lo)) + '%';
      const fmt = v => Number(v).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');
      document.getElementById('income-output').textContent = fmt(lo) + ' – ' + fmt(hi) + ' DH';
    }

    function updateChildrenRange() {
      const el = document.getElementById('children-count');
      const span = Number(el.max) - Number(el.min);
      const pct = ((Number(el.value) - Number(el.min)) / span) * 100;
      document.getElementById('children-range-track').style.width = pct + '%';
      document.getElementById('children-count-output').textContent = el.value;
    }

    function exportTableCSV() {
      const csv = 'data:text/csv;charset=utf-8,' + ['Dossier;Usager;Service;Region;Statut', ...adminRecords.map(r => `${r.id};${r.citizen};${r.service};${r.region};${r.status}`)].join('\n');
      const a = document.createElement('a');
      a.href = encodeURI(csv);
      a.download = 'registre_ds_ma.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('Export CSV téléchargé', 'success');
    }

    // 5. Modales (7.1 & 7.3)
    function openGovModal() {
      const m = document.getElementById('gov-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }
    function closeGovModal() {
      const m = document.getElementById('gov-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    } 

    // 7. Sliders & carrousels (sections 8.9)
    function initSliders() {
      document.querySelectorAll('.ds-slider').forEach((slider) => {
        if (slider.dataset.dsReady === '1') return;
        slider.dataset.dsReady = '1';

        const track = slider.querySelector('.ds-track');
        if (!track) return;
        const slides = Array.from(track.children);
        if (!slides.length) return;
        const rtl = !!slider.closest('[dir="rtl"]');
        const dotsBox = slider.querySelector('.ds-dots');
        let index = 0;

        const perView = () => {
          const max = parseInt(slider.dataset.perView || '1', 10) || 1;
          const w = slider.clientWidth;
          if (w > 0 && w < 640) return Math.min(max, 1);
          if (w > 0 && w < 1024) return Math.min(max, 2);
          return max;
        };
        const maxIndex = () => Math.max(0, slides.length - perView());

        const render = () => {
          const pv = perView();
          slides.forEach((s) => { s.style.flexBasis = (100 / pv) + '%'; });
          if (index > maxIndex()) index = maxIndex();
          if (index < 0) index = 0;
          const offset = index * (100 / pv);
          track.style.transform = 'translateX(' + (rtl ? '+' : '-') + offset + '%)';

          if (dotsBox) {
            const count = maxIndex() + 1;
            while (dotsBox.children.length > count) dotsBox.removeChild(dotsBox.lastChild);
            while (dotsBox.children.length < count) {
              const b = document.createElement('button');
              b.type = 'button';
              b.setAttribute('role', 'tab');
              b.className = 'ds-dot h-2.5 rounded-full transition-all';
              b.setAttribute('aria-label', 'Diapositive ' + (dotsBox.children.length + 1));
              b.addEventListener('click', () => {
                index = Array.from(dotsBox.children).indexOf(b);
                render();
              });
              dotsBox.appendChild(b);
            }
            const light = slider.dataset.dots === 'light';
            Array.from(dotsBox.children).forEach((d, i) => {
              const active = i === index;
              d.style.width = active ? '24px' : '10px';
              d.style.backgroundColor = active
                ? (light ? '#ffffff' : '#006233')
                : (light ? 'rgba(255,255,255,0.5)' : '#cbd5e1');
              d.setAttribute('aria-selected', active ? 'true' : 'false');
            });
          }

          slider.querySelectorAll('.ds-thumb').forEach((t, i) => {
            t.classList.toggle('border-ma-green-700', i === index);
            t.classList.toggle('border-transparent', i !== index);
          });
        };

        slider.querySelectorAll('[data-dir]').forEach((btn) => {
          btn.addEventListener('click', () => {
            index += btn.getAttribute('data-dir') === 'next' ? 1 : -1;
            render();
          });
        });

        slider.querySelectorAll('.ds-thumb').forEach((t, i) => {
          t.addEventListener('click', () => { index = i; render(); });
        });

        let rafId = 0;
        window.addEventListener('resize', () => {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(render);
        });

        render();
      });
    }

    // Filtre du menu latéral : masque les rubriques sans correspondance, ouvre celles qui en ont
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
      if (!q) sidebarSpyApply(true);
    }

    // 6. Recherche instantanée
    function filterComponents(query) {
      const q = query.toLowerCase().trim();
      document.querySelectorAll('.ds-component').forEach(el => {
        const text = (el.getAttribute('data-keywords') || '') + ' ' + el.innerText.toLowerCase();
        el.classList.toggle('hidden', q && !text.includes(q));
      });
      filterSidebarMenu(q);
    }

    function filterLayoutDocuments(language = 'fr') {
      const suffix = language === 'ar' ? '-ar' : '';
      const query = document.getElementById(`layout-doc-search${suffix}`).value.trim().toLowerCase();
      const category = document.getElementById(`layout-doc-category${suffix}`).value;
      const rows = document.querySelectorAll(`#layout-doc-rows${suffix} tr`);
      let visibleCount = 0;

      rows.forEach(row => {
        const matchesQuery = row.textContent.toLowerCase().includes(query);
        const matchesCategory = !category || row.dataset.category === category;
        const isVisible = matchesQuery && matchesCategory;
        row.classList.toggle('hidden', !isVisible);
        if (isVisible) visibleCount++;
      });

      document.getElementById(`layout-doc-empty${suffix}`).classList.toggle('hidden', visibleCount > 0);
    }

    // Démonstration FAQ : sélection d'une catégorie, sans déplacement de page
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-faq-cat]') : null;
      if (!btn) return;
      const nav = btn.closest('nav');
      if (!nav) return;
      nav.querySelectorAll('[data-faq-cat]').forEach((el) => {
        const active = el === btn;
        if (active) el.setAttribute('aria-current', 'true');
        else el.removeAttribute('aria-current');
        el.classList.toggle('bg-ma-green-700', active);
        el.classList.toggle('text-white', active);
        el.classList.toggle('shadow-sm', active);
        el.classList.toggle('border', !active);
        el.classList.toggle('border-ma-slate-300', !active);
        el.classList.toggle('dark:border-slate-600', !active);
        el.classList.toggle('text-ma-slate-700', !active);
        el.classList.toggle('dark:text-slate-300', !active);
        el.classList.toggle('hover:bg-ma-slate-50', !active);
        el.classList.toggle('dark:hover:bg-slate-800', !active);
      });
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('component-search')?.focus();
      }
    });
