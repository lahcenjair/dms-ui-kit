    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide && typeof window.lucide.createIcons === 'function') lucide.createIcons();
      renderAdminTable();
      updateIncomeRange();
      updateChildrenRange();
      initSliders();
      initSidebarAccordion();
      initSidebarSpy();
      initAlertTicker();
      initInteractiveTabs();
      initFlatpickrDemos();
      // Sélecteur de langue du bandeau : bascule visuelle de la langue active
      document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const group = btn.closest('[role="group"]');
          if (!group) return;
          group.querySelectorAll('.lang-btn').forEach((b) => {
            const on = b === btn;
            b.setAttribute('aria-pressed', String(on));
            b.classList.toggle('bg-white', on);
            b.classList.toggle('text-ma-royal-green-800', on);
            b.classList.toggle('text-white/75', !on);
          });
        });
      });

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
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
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
      if (!menu || !button) return;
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
      button.classList.toggle('border-ma-heritage-red-hover', shouldOpen);
      button.classList.toggle('text-ma-heritage-red-700', shouldOpen);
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
      if (!container) return;
      const toast = document.createElement('div');
      const styles = {
        success: 'bg-ma-royal-green-800 border-ma-royal-green-600 text-white',
        info: 'bg-ma-atlas-slate-900 border-ma-ocean-blue-500 text-white',
        warning: 'bg-amber-600 border-amber-400 text-white',
        error: 'bg-ma-heritage-red-700 border-ma-heritage-red-500 text-white'
      };
      toast.className = `pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-semibold transition-all duration-300 ${styles[type] || styles.info}`;
      toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-ma-sahara-gold-400"></span><span>${message}</span>`;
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
    function openFileUploadPicker(inputId) {
      const input = document.getElementById(inputId || 'file-upload-input-default');
      if (input) input.click();
    }

    function handleFileUploadChange(input, listId, lang) {
      const list = document.getElementById(listId || 'uploaded-files-list');
      if (!input || !input.files || !input.files.length || !list) return;
      Array.from(input.files).forEach((file) => {
        const kb = Math.max(1, Math.round(file.size / 1024));
        const sizeText = kb >= 1024 ? `${(kb / 1024).toFixed(1)} ${lang === 'ar' ? 'ميغابايت' : 'Mo'}` : `${kb} ${lang === 'ar' ? 'كيلوبايت' : 'Ko'}`;
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs';
        const left = document.createElement('span');
        left.className = 'font-medium flex items-center gap-2 min-w-0 truncate';
        left.innerHTML = '<i data-lucide="file-check" class="w-4 h-4 text-ma-royal-green-700 shrink-0"></i>';
        const nameNode = document.createElement('span');
        nameNode.className = 'truncate';
        nameNode.textContent = `${file.name} (${sizeText}) — ${lang === 'ar' ? 'مقبول' : 'Validé'}`;
        left.appendChild(nameNode);
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'text-ma-atlas-slate-400 hover:text-red-600 shrink-0 gov-focus rounded';
        rm.setAttribute('aria-label', lang === 'ar' ? 'حذف الملف' : 'Supprimer le fichier');
        rm.innerHTML = '<i data-lucide="x" class="w-4 h-4"></i>';
        rm.addEventListener('click', () => div.remove());
        div.appendChild(left);
        div.appendChild(rm);
        list.appendChild(div);
      });
      input.value = '';
      if (window.lucide && typeof window.lucide.createIcons === 'function') lucide.createIcons();
      showToast(lang === 'ar' ? 'تم تحميل الملف بنجاح' : 'Fichier téléversé avec succès', 'success');
    }

    function simulateFileUpload(listId, lang) {
      const list = document.getElementById(listId || 'uploaded-files-list');
      if (!list) return;
      const div = document.createElement('div');
      div.className = 'flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs';
      div.innerHTML = `<span class="font-medium flex items-center gap-2"><i data-lucide="file-check" class="w-4 h-4 text-ma-royal-green-700 shrink-0"></i> Justificatif_${Math.floor(Math.random()*900+100)}.pdf (850 Ko) — ${lang === 'ar' ? 'مقبول' : 'Validé'}</span><button type="button" onclick="this.parentElement.remove()" class="text-ma-atlas-slate-400 hover:text-red-600" aria-label="Supprimer"><i data-lucide="x" class="w-4 h-4"></i></button>`;
      list.appendChild(div);
      if (window.lucide && typeof window.lucide.createIcons === 'function') lucide.createIcons();
      showToast(lang === 'ar' ? 'تم تحميل الملف بنجاح' : 'Fichier téléversé avec succès', 'success');
    }

    function togglePasswordVisibility(id, btn) {
      const inp = document.getElementById(id || 'demo-password');
      if (!inp) return;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      const toggleBtn = btn || (inp.parentElement && inp.parentElement.querySelector('button[aria-label]'));
      if (toggleBtn) {
        const isRtl = !!toggleBtn.closest('[dir="rtl"]');
        toggleBtn.setAttribute('aria-pressed', String(show));
        toggleBtn.setAttribute('aria-label', isRtl ? (show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور') : (show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'));
        const oldIcon = toggleBtn.querySelector('svg, i[data-lucide]');
        if (oldIcon) {
          const newIcon = document.createElement('i');
          newIcon.setAttribute('data-lucide', show ? 'eye-off' : 'eye');
          newIcon.className = 'w-4 h-4';
          newIcon.setAttribute('aria-hidden', 'true');
          oldIcon.replaceWith(newIcon);
          if (window.lucide && typeof window.lucide.createIcons === 'function') {
            lucide.createIcons({ nodes: [toggleBtn] });
          }
        }
      }
    }

    function checkPasswordStrength(val, labelId, lang) {
      const lbl = document.getElementById(labelId || 'pwd-strength-label');
      if (!lbl) return;
      const ar = lang === 'ar';
      if (val.length >= 10) {
        lbl.textContent = ar ? 'القوة: عالية' : 'Robustesse : Élevée';
        lbl.className = 'text-[11px] font-bold text-ma-royal-green-700 dark:text-emerald-400';
      } else if (val.length >= 6) {
        lbl.textContent = ar ? 'القوة: متوسطة' : 'Robustesse : Moyenne';
        lbl.className = 'text-[11px] font-bold text-amber-600';
      } else {
        lbl.textContent = ar ? 'القوة: ضعيفة' : 'Robustesse : Faible';
        lbl.className = 'text-[11px] font-bold text-ma-heritage-red-600';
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
      const filterEl = document.getElementById('table-status-filter');
      const tbody = document.getElementById('admin-table-body');
      if (!filterEl || !tbody) return;
      const f = filterEl.value;
      const badges = {
        'Validé': 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
        'En cours': 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
        'Complément': 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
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
          <td class="py-3 px-5 text-ma-atlas-slate-500">${r.region}</td>
          <td class="py-3 px-5"><span class="inline-flex items-center px-2 py-0.5 text-[10px] leading-tight whitespace-nowrap font-bold border rounded-full ${badges[r.status] || ''}">${r.status}</span></td>
        </tr>
      `).join('');
      const rangeLbl = document.getElementById('table-range-label');
      if (rangeLbl) {
        rangeLbl.textContent = rows.length
          ? `Affichage ${start + 1}–${Math.min(start + TABLE_PAGE_SIZE, rows.length)} sur ${rows.length} dossiers`
          : 'Aucun dossier';
      }
      const pageNums = document.getElementById('table-page-numbers');
      if (pageNums) {
        let nums = '';
        for (let p = 1; p <= pages; p++) {
          const cur = p === tablePageNum;
          nums += `<button type="button" onclick="tableGoPage(${p})" class="w-8 h-8 text-[11px] font-bold rounded-lg border transition ${cur ? 'bg-ma-ocean-blue-700 border-ma-ocean-blue-700 text-white' : 'border-ma-atlas-slate-300 dark:border-slate-600 text-ma-atlas-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'}"${cur ? ' aria-current="page"' : ''}>${p}</button>`;
        }
        pageNums.innerHTML = nums;
      }
      const prevBtn = document.getElementById('table-prev-btn');
      const nextBtn = document.getElementById('table-next-btn');
      if (prevBtn) prevBtn.disabled = tablePageNum <= 1;
      if (nextBtn) nextBtn.disabled = tablePageNum >= pages;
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
      const track = document.getElementById('income-range-track');
      const out = document.getElementById('income-output');
      if (!minEl || !maxEl || !track || !out) return;
      let lo = Number(minEl.value);
      let hi = Number(maxEl.value);
      if (lo > hi) {
        if (changed === 'min') { lo = hi; minEl.value = lo; }
        else if (changed === 'max') { hi = lo; maxEl.value = hi; }
      }
      const minLimit = Number(minEl.min);
      const maxLimit = Number(maxEl.max);
      const span = (maxLimit - minLimit) || 1;
      const pct = v => ((v - minLimit) / span) * 100;
      track.style.left = pct(lo) + '%';
      track.style.width = (pct(hi) - pct(lo)) + '%';
      if (lo === hi && lo >= maxLimit) {
        minEl.style.zIndex = '4';
        maxEl.style.zIndex = '3';
      } else {
        minEl.style.zIndex = changed === 'min' ? '4' : '3';
        maxEl.style.zIndex = changed === 'min' ? '3' : '4';
      }
      const fmt = v => Number(v).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');
      out.textContent = fmt(lo) + ' – ' + fmt(hi) + ' DH';
    }

    function updateChildrenRange() {
      const el = document.getElementById('children-count');
      const track = document.getElementById('children-range-track');
      const out = document.getElementById('children-count-output');
      if (!el || !track || !out) return;
      const span = (Number(el.max) - Number(el.min)) || 1;
      const pct = ((Number(el.value) - Number(el.min)) / span) * 100;
      track.style.width = pct + '%';
      out.textContent = el.value;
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
      if (!m) return;
      m.classList.remove('hidden');
      m.classList.add('flex');
    }
    function closeGovModal() {
      const m = document.getElementById('gov-modal');
      if (!m) return;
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
              d.classList.toggle('ds-dot--light', light);
              d.classList.toggle('is-active', active);
              d.setAttribute('aria-selected', active ? 'true' : 'false');
            });
          }

          slider.querySelectorAll('.ds-thumb').forEach((t, i) => {
            t.classList.toggle('border-ma-royal-green-700', i === index);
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
      const sEl = document.getElementById(`layout-doc-search${suffix}`);
      const cEl = document.getElementById(`layout-doc-category${suffix}`);
      if (!sEl || !cEl) return;
      const query = sEl.value.trim().toLowerCase();
      const category = cEl.value;
      const rows = document.querySelectorAll(`#layout-doc-rows${suffix} tr`);
      let visibleCount = 0;

      rows.forEach(row => {
        const matchesQuery = row.textContent.toLowerCase().includes(query);
        const matchesCategory = !category || row.dataset.category === category;
        const isVisible = matchesQuery && matchesCategory;
        row.classList.toggle('hidden', !isVisible);
        if (isVisible) visibleCount++;
      });

      const empty = document.getElementById(`layout-doc-empty${suffix}`);
      if (empty) empty.classList.toggle('hidden', visibleCount > 0);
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

    // 8. Nouveaux helpers : Zone de texte, Autocomplétion (Combobox), Drawer, Progression, Résultats de recherche
    function updateTextareaCounter(el, outId, max) {
      const out = document.getElementById(outId);
      if (!el || !out) return;
      const limit = Number(max) || 500;
      const len = el.value.length;
      out.textContent = len + ' / ' + limit;
      out.classList.toggle('text-ma-heritage-red-600', len >= limit);
      out.classList.toggle('text-amber-600', len >= limit * 0.85 && len < limit);
    }

    function toggleComboboxList(lang, forceOpen) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const list = document.getElementById('combobox-list' + suffix);
      const input = document.getElementById('combobox-input' + suffix);
      if (!list || !input) return;
      const open = typeof forceOpen === 'boolean' ? forceOpen : list.classList.contains('hidden');
      list.classList.toggle('hidden', !open);
      input.setAttribute('aria-expanded', String(open));
    }

    function filterCombobox(lang) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const input = document.getElementById('combobox-input' + suffix);
      const list = document.getElementById('combobox-list' + suffix);
      const empty = document.getElementById('combobox-empty' + suffix);
      if (!input || !list) return;
      const q = input.value.trim().toLowerCase();
      let count = 0;
      list.querySelectorAll('[data-combobox-option]').forEach((opt) => {
        const match = !q || opt.textContent.toLowerCase().includes(q);
        opt.classList.toggle('hidden', !match);
        if (match) count++;
      });
      if (empty) empty.classList.toggle('hidden', count > 0);
      list.classList.remove('hidden');
      input.setAttribute('aria-expanded', 'true');
    }

    function selectComboboxOption(lang, value) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const input = document.getElementById('combobox-input' + suffix);
      const list = document.getElementById('combobox-list' + suffix);
      const chosen = document.getElementById('combobox-selected' + suffix);
      if (input) {
        input.value = value;
        input.setAttribute('aria-expanded', 'false');
      }
      if (list) list.classList.add('hidden');
      if (chosen) chosen.textContent = value;
      showToast((lang === 'ar' ? 'تم اختيار : ' : 'Sélection confirmée : ') + value, 'success');
    }

    function openGovDrawer(lang) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const drawer = document.getElementById('gov-drawer' + suffix) || document.getElementById('gov-drawer');
      if (!drawer) return;
      if (drawer._closeTimer) {
        clearTimeout(drawer._closeTimer);
        drawer._closeTimer = null;
      }
      if (drawer.classList.contains('hidden')) {
        drawer.classList.remove('hidden');
        drawer.classList.add('flex');
        void drawer.offsetWidth;
      }
      window.requestAnimationFrame(() => drawer.classList.add('is-open'));
    }

    function closeGovDrawer(lang) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const drawer = document.getElementById('gov-drawer' + suffix) || document.getElementById('gov-drawer');
      if (!drawer || drawer.classList.contains('hidden')) return;
      drawer.classList.remove('is-open');
      if (drawer._closeTimer) clearTimeout(drawer._closeTimer);
      drawer._closeTimer = setTimeout(() => {
        drawer.classList.add('hidden');
        drawer.classList.remove('flex');
        drawer._closeTimer = null;
      }, 340);
    }

    function filterSearchDemoResults(lang) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const queryEl = document.getElementById('search-demo-query' + suffix);
      const rubricEl = document.getElementById('search-demo-rubric' + suffix);
      const listEl = document.getElementById('search-results-list' + suffix);
      const countEl = document.getElementById('search-demo-count' + suffix);
      const emptyEl = document.getElementById('search-filter-empty' + suffix);
      if (!listEl) return;

      const q = (queryEl ? queryEl.value : '').trim().toLowerCase();
      const rubric = rubricEl ? rubricEl.value : '';
      const items = listEl.querySelectorAll('.search-demo-item');
      let visible = 0;

      items.forEach((item) => {
        const text = ((item.getAttribute('data-keywords') || '') + ' ' + item.textContent).toLowerCase();
        const matchesQuery = !q || text.includes(q);
        const matchesRubric = !rubric || item.getAttribute('data-rubric') === rubric;
        const show = matchesQuery && matchesRubric;
        item.classList.toggle('hidden', !show);
        if (show) visible++;
      });

      if (emptyEl) emptyEl.classList.toggle('hidden', visible > 0);
      if (countEl) {
        if (lang === 'ar') {
          countEl.textContent = visible + (visible <= 1 ? ' نتيجة مطابقة' : ' نتائج مطابقة') + (q ? ' لعبارة « ' + queryEl.value.trim() + ' »' : '');
        } else {
          countEl.textContent = visible + (visible <= 1 ? ' résultat affiché' : ' résultats affichés') + (q ? ' pour « ' + queryEl.value.trim() + ' »' : '');
        }
      }
    }

    function resetSearchDemo(lang) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const queryEl = document.getElementById('search-demo-query' + suffix);
      const rubricEl = document.getElementById('search-demo-rubric' + suffix);
      if (queryEl) queryEl.value = '';
      if (rubricEl) rubricEl.value = '';
      filterSearchDemoResults(lang);
      showToast(lang === 'ar' ? 'تمت إعادة ضبط معايير البحث' : 'Critères de recherche réinitialisés', 'info');
    }

    // 9. Parité interactive avec site.js (Dropdowns 1.6, Switch 2.5, Flatpickr 2.9, Téléphone 2.14, Créneaux 2.15, Summary 3.11, Empty 4.9, Onglets 5.2)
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
      document.querySelectorAll('[data-ds-dropdown]').forEach((wrap) => {
        if (exceptWrap && wrap === exceptWrap) return;
        setDsMenuOpen(getDsTrigger(wrap), wrap.querySelector('[data-ds-dropdown-menu]'), false);
      });
    }

    function toggleDsDropdown(btn, event) {
      if (event) event.stopPropagation();
      const wrap = btn && btn.closest('[data-ds-dropdown]');
      if (!wrap) return;
      const menu = wrap.querySelector('[data-ds-dropdown-menu]');
      if (!menu) return;
      const willOpen = isDsMenuHidden(menu);
      closeAllDsDropdowns(wrap);
      setDsMenuOpen(btn, menu, willOpen);
      if (willOpen) {
        const firstItem = menu.querySelector('[role="menuitem"]:not([disabled])');
        if (firstItem) firstItem.focus();
      }
    }

    function selectDsDropdownAction(item, feedbackOrLabel, maybeLabel, maybeLang) {
      const wrap = item && item.closest('[data-ds-dropdown]');
      const hasSeparate = typeof maybeLabel === 'string';
      const feedbackId = hasSeparate ? feedbackOrLabel : null;
      const label = hasSeparate ? maybeLabel : feedbackOrLabel;
      const lang = maybeLang || ((item && item.closest('[dir="rtl"]')) ? 'ar' : 'fr');
      closeAllDsDropdowns();
      const trigger = getDsTrigger(wrap);
      if (trigger) trigger.focus();
      let out = feedbackId ? document.getElementById(feedbackId) : null;
      if (!out && wrap && wrap.parentElement) out = wrap.parentElement.querySelector('[data-ds-dropdown-status]');
      if (out) out.textContent = label;
      showToast((lang === 'ar' ? 'تم اختيار الإجراء : ' : 'Action déclenchée : ') + label, 'success');
    }

    document.addEventListener('click', (e) => {
      if (!e.target || !e.target.closest('[data-ds-dropdown]')) closeAllDsDropdowns();
      ['', '-ar'].forEach((suffix) => {
        const list = document.getElementById('combobox-list' + suffix);
        const input = document.getElementById('combobox-input' + suffix);
        if (!list || !input || list.classList.contains('hidden')) return;
        const wrap = input.closest('.relative');
        if (wrap && !wrap.contains(e.target)) {
          list.classList.add('hidden');
          input.setAttribute('aria-expanded', 'false');
        }
      });
    });

    function toggleDemoSwitch(btn, lang) {
      if (!btn || btn.disabled) return;
      const next = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', String(next));
      btn.classList.toggle('bg-ma-royal-green-700', next);
      btn.classList.toggle('bg-ma-atlas-slate-300', !next);
      btn.classList.toggle('dark:bg-slate-600', !next);
      const knob = btn.querySelector('[data-switch-knob]') || btn.querySelector('span');
      const isRtl = lang === 'ar' || !!btn.closest('[dir="rtl"]');
      if (knob) {
        knob.classList.remove('translate-x-5', '-translate-x-5');
        if (next) knob.classList.add(isRtl ? '-translate-x-5' : 'translate-x-5');
      }
      const row = btn.closest('div');
      const labelEl = row ? row.querySelector('[data-switch-label]') : null;
      if (labelEl) {
        labelEl.textContent = isRtl
          ? (next ? '1. مفعّل (On)' : '1. متوقف (افتراضي)')
          : (next ? '1. On (Activé)' : '1. Off (Default)');
        labelEl.classList.toggle('text-ma-royal-green-700', next);
        labelEl.classList.toggle('dark:text-emerald-400', next);
        labelEl.classList.toggle('font-bold', next);
      }
    }

    function initFlatpickrDemos() {
      if (typeof window.flatpickr !== 'function') return;
      const frLoc = (window.flatpickr.l10ns && window.flatpickr.l10ns.fr) || 'default';
      const arLoc = (window.flatpickr.l10ns && window.flatpickr.l10ns.ar) || 'default';
      function setupFp(id, opts, outId, emptyText, prefixText) {
        const el = document.getElementById(id);
        if (!el || el._flatpickr) return;
        const out = outId ? document.getElementById(outId) : null;
        opts.onChange = (_dates, dateStr) => {
          if (out) out.textContent = dateStr ? (prefixText + dateStr) : emptyText;
        };
        window.flatpickr(el, opts);
      }
      setupFp('date-inline-fr', { inline: true, locale: frLoc, dateFormat: 'd/m/Y', defaultDate: 'today' }, 'date-inline-output-fr', 'Sélectionnez une date', 'Date sélectionnée : ');
      setupFp('date-inline-ar', { inline: true, locale: arLoc, dateFormat: 'd/m/Y', defaultDate: 'today' }, 'date-inline-output-ar', 'اختر تاريخاً', 'التاريخ المختار : ');
      setupFp('date-range-double-fr', { mode: 'range', showMonths: 2, locale: frLoc, dateFormat: 'd/m/Y' }, 'date-range-output-fr', 'Sélectionnez une date de début et de fin', 'Période : ');
      setupFp('date-range-double-ar', { mode: 'range', showMonths: 2, locale: arLoc, dateFormat: 'd/m/Y' }, 'date-range-output-ar', 'اختر تاريخ البداية والنهاية', 'الفترة : ');
    }

    const PHONE_SPECS = {
      '+212': { placeholder: '612345678', min: 9, max: 9, hintFr: 'Maroc (+212) : 9 chiffres après l’indicatif (06 / 07 / 05)', hintAr: 'المغرب (+212) : 9 أرقام بدون الصفر الأول (06 / 07 / 05)' },
      '+33':  { placeholder: '612345678', min: 9, max: 9, hintFr: 'France (+33) : 9 chiffres sans le 0 initial', hintAr: 'فرنسا (+33) : 9 أرقام بدون الصفر الأول' },
      '+34':  { placeholder: '612345678', min: 9, max: 9, hintFr: 'Espagne (+34) : 9 chiffres', hintAr: 'إسبانيا (+34) : 9 أرقام' },
      '+32':  { placeholder: '470123456', min: 8, max: 9, hintFr: 'Belgique (+32) : 8 à 9 chiffres sans le 0 initial', hintAr: 'بلجيكا (+32) : 8 إلى 9 أرقام' },
      '+39':  { placeholder: '3123456789', min: 9, max: 10, hintFr: 'Italie (+39) : 9 à 10 chiffres', hintAr: 'إيطاليا (+39) : 9 إلى 10 أرقام' }
    };

    function enforcePhoneKey(e) {
      if (!e) return true;
      if (e.ctrlKey || e.metaKey || e.altKey) return true;
      const nav = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (nav.includes(e.key) || /^[0-9]$/.test(e.key)) return true;
      e.preventDefault();
      return false;
    }

    function restrictPhoneDigits(input) {
      if (!input) return;
      const cleaned = String(input.value || '').replace(/\D+/g, '');
      if (input.value !== cleaned) input.value = cleaned;
    }

    function updatePhoneDemo(lang) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const codeEl = document.getElementById('phone-country' + suffix);
      const inputEl = document.getElementById('phone-number' + suffix);
      const hintEl = document.getElementById('phone-hint' + suffix);
      const statusEl = document.getElementById('phone-status' + suffix);
      if (!codeEl || !inputEl) return;
      restrictPhoneDigits(inputEl);
      const code = codeEl.value || '+212';
      const spec = PHONE_SPECS[code] || PHONE_SPECS['+212'];
      inputEl.placeholder = spec.placeholder;
      if (hintEl) hintEl.textContent = lang === 'ar' ? spec.hintAr : spec.hintFr;
      const digits = inputEl.value.replace(/\D+/g, '').replace(/^0/, '');
      if (!digits) {
        if (statusEl) {
          statusEl.textContent = lang === 'ar' ? 'في انتظار إدخال الرقم...' : 'En attente de saisie';
          statusEl.className = 'text-[11px] font-medium text-ma-atlas-slate-500 dark:text-slate-400';
        }
        return;
      }
      const valid = digits.length >= spec.min && digits.length <= spec.max;
      if (statusEl) {
        statusEl.textContent = valid
          ? ((lang === 'ar' ? 'صيغة معتمدة : ' : 'Format E.164 valide : ') + code + ' ' + digits)
          : (lang === 'ar' ? `أدخل ${spec.min} أرقام (${digits.length} حالياً)` : `Saisissez ${spec.min}${spec.max > spec.min ? '–' + spec.max : ''} chiffres (${digits.length} saisis)`);
        statusEl.className = valid
          ? 'text-[11px] font-bold text-ma-royal-green-700 dark:text-emerald-400'
          : 'text-[11px] font-bold text-amber-600 dark:text-amber-400';
      }
    }

    function filterTimeSlotPeriod(lang, period, tabBtn) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const wrap = document.getElementById('timeslot-grid' + suffix);
      if (!wrap) return;
      if (tabBtn && tabBtn.parentElement) {
        tabBtn.parentElement.querySelectorAll('[data-period-btn]').forEach((b) => {
          const on = b === tabBtn;
          b.setAttribute('aria-pressed', String(on));
          b.classList.toggle('bg-ma-royal-green-700', on);
          b.classList.toggle('text-white', on);
          b.classList.toggle('bg-ma-atlas-slate-100', !on);
          b.classList.toggle('dark:bg-slate-800', !on);
          b.classList.toggle('text-ma-atlas-slate-700', !on);
          b.classList.toggle('dark:text-slate-300', !on);
        });
      }
      wrap.querySelectorAll('[data-slot-period]').forEach((slot) => {
        const show = period === 'all' || slot.getAttribute('data-slot-period') === period;
        slot.classList.toggle('hidden', !show);
      });
    }

    function selectTimeSlot(btn, lang) {
      if (!btn || btn.disabled) return;
      const suffix = lang === 'ar' ? '-ar' : '';
      const isAr = lang === 'ar';
      const group = btn.closest('[role="radiogroup"]');
      if (group) {
        group.querySelectorAll('[role="radio"]:not([disabled])').forEach((r) => {
          const on = r === btn;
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
          const badge = r.querySelector('[data-slot-badge]');
          if (badge) {
            badge.textContent = isAr ? (on ? 'مختار' : 'متاح') : (on ? 'Sélectionné' : 'Disponible');
            badge.className = on
              ? 'mt-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-ma-royal-green-700 text-white'
              : 'mt-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-ma-royal-green-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          }
        });
      }
      const val = btn.getAttribute('data-slot-value') || btn.textContent.trim();
      const out = document.getElementById('timeslot-selected' + suffix);
      if (out) out.textContent = val;
      showToast((isAr ? 'تم حجز الموعد : ' : 'Créneau sélectionné : ') + val, 'success');
    }

    function toggleSummaryEdit(key, editing) {
      const viewEl = document.getElementById('summary-view-' + key);
      const editEl = document.getElementById('summary-edit-' + key);
      if (!viewEl || !editEl) return;
      viewEl.classList.toggle('hidden', !!editing);
      editEl.classList.toggle('hidden', !editing);
      if (editing) editEl.querySelector('input')?.focus();
    }

    function saveSummaryEdit(key, lang) {
      const editEl = document.getElementById('summary-edit-' + key);
      const valueEl = document.getElementById('summary-val-' + key);
      const inputEl = editEl ? editEl.querySelector('input') : null;
      if (inputEl && valueEl && inputEl.value.trim()) valueEl.textContent = inputEl.value.trim();
      toggleSummaryEdit(key, false);
      showToast(lang === 'ar' ? 'تم تحديث المعطى بنجاح' : 'Information mise à jour dans le récapitulatif', 'success');
    }

    const EMPTY_SCENARIOS = {
      fr: {
        demandes: { title: 'Aucune démarche en cours', desc: 'Vous n’avez déposé aucun dossier sur le guichet unique pour le moment. Commencez une nouvelle demande en ligne .', primary: 'Déposer une demande', secondary: 'Consulter le guide' },
        notifications: { title: 'Boîte de réception à jour', desc: 'Aucune alerte ou notification administrative non lue. Les prochains récépissés horodatés apparaîtront automatiquement ici.', primary: 'Actualiser le flux', secondary: 'Paramètres d’alerte' },
        filtre: { title: 'Aucun dossier pour ces filtres', desc: 'La combinaison de statut et de période sélectionnée ne retourne aucun résultat dans le registre.', primary: 'Réinitialiser les filtres', secondary: 'Exporter tout le registre' }
      },
      ar: {
        demandes: { title: 'لا توجد أي طلبات جارية حالياً', desc: 'لم تقم بإيداع أي ملف على البوابة الموحدة حتى الآن. يمكنك بدء طلب إلكتروني جديد خلال 3 دقائق.', primary: 'إيداع طلب جديد', secondary: 'الاطلاع على الدليل' },
        notifications: { title: 'صندوق الإشعارات محدّث بالكامل', desc: 'لا توجد إشعارات أو تنبيهات غير مقروءة. ستظهر وصولات الإيداع المؤرخة هنا تلقائياً فور صدورها.', primary: 'تحديث الإشعارات', secondary: 'إعدادات التنبيه' },
        filtre: { title: 'لا توجد ملفات مطابقة لمعايير الفرز', desc: 'مجموعة معايير الحالة والفترة المختارة لا تطابق أي سجل في قاعدة البيانات الحالية.', primary: 'إعادة ضبط الفلاتر', secondary: 'عرض السجل الكامل' }
      }
    };

    function setEmptyStateScenario(lang, key, btn) {
      const suffix = lang === 'ar' ? '-ar' : '';
      const data = (EMPTY_SCENARIOS[lang] && EMPTY_SCENARIOS[lang][key]) || EMPTY_SCENARIOS.fr.demandes;
      const titleEl = document.getElementById('empty-state-title' + suffix);
      const descEl = document.getElementById('empty-state-desc' + suffix);
      const priEl = document.getElementById('empty-state-pri' + suffix);
      const secEl = document.getElementById('empty-state-sec' + suffix);
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (priEl) priEl.textContent = data.primary;
      if (secEl) secEl.textContent = data.secondary;
      if (btn && btn.parentElement) {
        btn.parentElement.querySelectorAll('[data-empty-tab]').forEach((b) => {
          const on = b === btn;
          b.setAttribute('aria-pressed', String(on));
          b.classList.toggle('bg-ma-heritage-red-600', on);
          b.classList.toggle('text-white', on);
          b.classList.toggle('bg-ma-atlas-slate-100', !on);
          b.classList.toggle('dark:bg-slate-800', !on);
          b.classList.toggle('text-ma-atlas-slate-700', !on);
          b.classList.toggle('dark:text-slate-300', !on);
        });
      }
    }

    function initInteractiveTabs() {
      document.querySelectorAll('[data-ds-tabs]').forEach((tablist) => {
        if (tablist.dataset.tabsReady === '1') return;
        tablist.dataset.tabsReady = '1';
        const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
        const style = tablist.getAttribute('data-ds-tabs') || 'green';
        tabs.forEach((tab) => {
          tab.addEventListener('click', () => {
            tabs.forEach((t) => {
              const on = t === tab;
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

    function toggleDsTooltip(btn) {
      if (!btn) return;
      const tipId = btn.getAttribute('aria-describedby') || btn.getAttribute('aria-controls');
      let tip = tipId ? document.getElementById(tipId) : null;
      if (!tip) {
        const wrap = btn.closest('[data-ds-tooltip-wrap]');
        if (wrap) tip = wrap.querySelector('[role="tooltip"]');
      }
      if (!tip) return;
      const willShow = tip.classList.contains('hidden');
      tip.classList.toggle('hidden', !willShow);
      btn.setAttribute('aria-expanded', String(willShow));
    }

    function saveCookiePrefs(status, lang) {
      const isAr = lang === 'ar';
      const badgeFr = document.getElementById('cookie-status-badge');
      const badgeAr = document.getElementById('cookie-status-badge-ar');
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
      showToast((isAr ? 'تم حفظ تفضيلات ملفات الارتباط : ' : 'Préférences cookies enregistrées : ') + status, 'success');
    }

    function openCookieModal() {
      const m = document.getElementById('cookie-modal');
      if (!m) return;
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeCookieModal() {
      const m = document.getElementById('cookie-modal');
      if (!m) return;
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('component-search')?.focus();
      }
      if (e.key === 'Escape') {
        closeGovModal();
        closeCookieModal();
        closeGovDrawer();
        closeGovDrawer('ar');
        closeAllDsDropdowns();
      }
    });

