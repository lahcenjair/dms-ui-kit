    // Initialise les icônes Lucide
    lucide.createIcons();

    // ==========================================
    // 1. GESTION DU THÈME LIGHT / DARK
    //    (mêmes fonctions que ui-kit_components_details.html,
    //     avec mémorisation de la préférence en localStorage)
    // ==========================================
    const htmlEl = document.documentElement;

    function applyTheme(mode) {
      if (mode === 'dark') htmlEl.classList.add('dark');
      else htmlEl.classList.remove('dark');

      const moon = document.getElementById('theme-icon-moon');
      const sun = document.getElementById('theme-icon-sun');
      const label = document.getElementById('theme-label');
      if (moon) moon.classList.toggle('hidden', mode !== 'dark');
      if (sun) sun.classList.toggle('hidden', mode === 'dark');
      if (label) label.textContent = mode === 'dark' ? 'Mode Clair' : 'Mode Sombre';
    }

    function setTheme(mode) {
      applyTheme(mode);
      showToast(mode === 'dark' ? 'Thème Sombre activé' : 'Thème Clair activé', 'info');
      try { localStorage.setItem('portfolio-theme', mode); } catch (_) {}
    }

    function toggleDarkMode() {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'light' : 'dark');
    }

    function toggleHighContrast() {
      document.documentElement.classList.toggle('high-contrast');
      showToast('Contraste renforcé basculé', 'info');
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;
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

    // Restauration de la préférence mémorisée au chargement (sans toast)
    try {
      const savedTheme = localStorage.getItem('portfolio-theme');
      applyTheme(savedTheme === 'dark' || savedTheme === 'light'
        ? savedTheme
        : (htmlEl.classList.contains('dark') ? 'dark' : 'light'));
    } catch (_) {
      applyTheme(htmlEl.classList.contains('dark') ? 'dark' : 'light');
    }

    // ==========================================
    // 1bis. BANDEAU : flash d'actualité (5 messages défilants en boucle)
    // ==========================================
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
      // sans transition (boucle invisible).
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

    // ==========================================
    // 2. DONNÉES DES 6 RANGÉES × 10 COMPOSANTS (60 TOTAL)
    // (Remplacez chaque URL img par vos screenshots)
    // ==========================================
    const rowsData = [
      // Rangée 1 -> DROITE (10)
      [
        { title: "Couleurs et jetons de couleur", tag: "Fondations & jetons de design", img: "assets/img/svg/1.1.comp-colors.png" },
        { title: "Typographie et jetons typographiques", tag: "Fondations & jetons de design", img: "assets/img/svg/1.2.comp-typography.png" },
        { title: "Espacement, rayons et ombres", tag: "Fondations & jetons de design", img: "assets/img/svg/1.3.comp-layout-tokens.png" },
        { title: "Grille responsive à 12 colonnes", tag: "Fondations & jetons de design", img: "assets/img/svg/1.4.comp-grid-system.png" },
        { title: "Bilinguisme et RTL", tag: "Fondations & jetons de design", img: "assets/img/svg/1.5.comp-bilingual-rtl.png" },
        { title: "Jetons de design", tag: "Fondations & jetons de design", img: "assets/img/svg/1.6.comp-design-tokens.png" },
        { title: "Bouton", tag: "Actions & déclencheurs", img: "assets/img/svg/2.1.comp-button.png" },
        { title: "Groupe de boutons", tag: "Actions & déclencheurs", img: "assets/img/svg/2.2.comp-button-group.png" },
        { title: "Lien", tag: "Actions & déclencheurs", img: "assets/img/svg/2.3.comp-link.png" },
        { title: "Retour en haut", tag: "Actions & déclencheurs", img: "assets/img/svg/2.4.comp-back-to-top.png" },
      ],
      // Rangée 2 -> GAUCHE (10)
      [
        { title: "Contrôle segmenté", tag: "Actions & déclencheurs", img: "assets/img/svg/2.5.comp-segmented.png" },
        { title: "Champ de saisie", tag: "Formulaires administratifs", img: "assets/img/svg/3.1.comp-text-input.png" },
        { title: "Liste déroulante", tag: "Formulaires administratifs", img: "assets/img/svg/3.2.comp-select.png" },
        { title: "Case à cocher", tag: "Formulaires administratifs", img: "assets/img/svg/3.3.comp-checkbox.png" },
        { title: "Radio enrichi", tag: "Formulaires administratifs", img: "assets/img/svg/3.4.comp-radio.png" },
        { title: "Interrupteur", tag: "Formulaires administratifs", img: "assets/img/svg/3.5.comp-toggle.png" },
        { title: "Téléversement de fichier", tag: "Formulaires administratifs", img: "assets/img/svg/3.6.comp-file-upload.png" },
        { title: "Barre de recherche", tag: "Formulaires administratifs", img: "assets/img/svg/3.7.comp-search-bar.png" },
        { title: "Mot de passe", tag: "Formulaires administratifs", img: "assets/img/svg/3.8.comp-password.png" },
        { title: "Sélecteur de date", tag: "Formulaires administratifs", img: "assets/img/svg/3.9.comp-date-picker.png" },
      ],
      // Rangée 3 -> DROITE (10)
      [
        { title: "Code de vérification (OTP)", tag: "Formulaires administratifs", img: "assets/img/svg/3.10.comp-otp.png" },
        { title: "Curseur de plage", tag: "Formulaires administratifs", img: "assets/img/svg/3.11.comp-range-slider.png" },
        { title: "Carte", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.1.comp-card.png" },
        { title: "Tuile", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.2.comp-tile.png" },
        { title: "Tableau", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.3.comp-table.png" },
        { title: "Téléchargement de fichier", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.4.comp-file-download.png" },
        { title: "Encadré", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.5.comp-callout.png" },
        { title: "Mise en exergue", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.6.comp-highlight.png" },
        { title: "Citation", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.7.comp-quote.png" },
        { title: "Média", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.8.comp-media.png" },
      ],
      // Rangée 4 -> GAUCHE (10)
      [
        { title: "Transcription accessible", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.9.comp-transcription.png" },
        { title: "Pictogramme / icône", tag: "Contenu éditorial & métier", img: "assets/img/svg/4.10.comp-pictogram.png" },
        { title: "Alerte", tag: "Statut & retours", img: "assets/img/svg/5.1.comp-alert.png" },
        { title: "Bandeau d'avis important", tag: "Statut & retours", img: "assets/img/svg/5.2.comp-notice-banner.png" },
        { title: "Badge", tag: "Statut & retours", img: "assets/img/svg/5.3.comp-badge.png" },
        { title: "Étiquette", tag: "Statut & retours", img: "assets/img/svg/5.4.comp-tag.png" },
        { title: "Info-bulle", tag: "Statut & retours", img: "assets/img/svg/5.5.comp-tooltip.png" },
        { title: "Indicateur d'étapes", tag: "Statut & retours", img: "assets/img/svg/5.6.comp-stepper.png" },
        { title: "Fil d'Ariane", tag: "Navigation & architecture", img: "assets/img/svg/6.1.comp-breadcrumb.png" },
        { title: "Onglets", tag: "Navigation & architecture", img: "assets/img/svg/6.2.comp-tabs.png" },
      ],
      // Rangée 5 -> DROITE (10)
      [
        { title: "Accordéon", tag: "Navigation & architecture", img: "assets/img/svg/6.3.comp-accordion.png" },
        { title: "Pagination", tag: "Navigation & architecture", img: "assets/img/svg/6.4.comp-pagination.png" },
        { title: "Liens d'évitement", tag: "Navigation & architecture", img: "assets/img/svg/6.5.comp-skip-links.png" },
        { title: "Sélecteur de langue", tag: "Navigation & architecture", img: "assets/img/svg/6.6.comp-lang-selector.png" },
        { title: "Menu latéral", tag: "Navigation & architecture", img: "assets/img/svg/6.7.comp-side-menu.png" },
        { title: "Table des matières", tag: "Navigation & architecture", img: "assets/img/svg/6.8.comp-toc.png" },
        { title: "Modale", tag: "Éléments transverses & conformité", img: "assets/img/svg/7.1.comp-modal.png" },
        { title: "Paramètres d'affichage", tag: "Éléments transverses & conformité", img: "assets/img/svg/7.2.comp-display-settings.png" },
        { title: "Consentement aux cookies", tag: "Éléments transverses & conformité", img: "assets/img/svg/7.3.comp-cookie.png" },
        { title: "Partage", tag: "Éléments transverses & conformité", img: "assets/img/svg/7.4.comp-share.png" },
      ],
      // Rangée 6 -> GAUCHE (10)
      [
        { title: "En-tête", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.1.comp-header.png" },
        { title: "Bloc de marque / logo", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.2.comp-brand.png" },
        { title: "Navigation principale et méga-menu", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.3.comp-mega-menu.png" },
        { title: "Pied de page", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.4.comp-footer.png" },
        { title: "Bannière d'accueil", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.5.comp-layout-home.png" },
        { title: "Services", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.6.comp-layout-services.png" },
        { title: "Actualités", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.7.comp-layout-news.png" },
        { title: "Articles", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.8.comp-layout-articles.png" },
        { title: "Diaporamas et carrousel", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.9.comp-layout-sliders.png" },
        { title: "Chiffres clés", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.10.comp-layout-stats.png" },
        { title: "FAQ", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.11.comp-layout-faq.png" },
        { title: "Documents", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.12.comp-layout-documents.png" },
        { title: "Contact", tag: "Blocs de mise en page & gabarits", img: "assets/img/svg/8.13.comp-layout-contact.png" },
      ]
    ];

    function renderRow(containerId, items) {
      const container = document.getElementById(containerId);
      container.innerHTML = items.map((item) => `
        <a
          href="#rubriques"
          class="group relative block h-[120px] w-[180px] sm:h-[156px] sm:w-[234px] shrink-0 overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-md shadow-slate-300/40 dark:border-white/10 dark:bg-[#0d1511] dark:shadow-lg dark:shadow-black/50 transition-all hover:border-[#004D28] dark:hover:border-emerald-500/50"
        >
          <img
            src="${item.img}"
            alt="${item.title}"
            loading="lazy"
            class="h-full w-full object-contain object-top-left transition-transform duration-500 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#04140c]/90 via-[#04140c]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-2.5">
            <div class="min-w-0 pr-1">
              <p class="truncate text-xs font-semibold text-white">${item.title}</p>
              <p class="truncate text-[10px] text-emerald-300">${item.tag}</p>
            </div>
            <span class="shrink-0 rounded-full bg-[#004D28] px-2 py-0.5 text-[10px] font-medium text-white">
              Voir
            </span>
          </div>
        </a>
      `).join("");
    }

    const rowIds = ["row-1", "row-2", "row-3", "row-4", "row-5", "row-6"];
    rowIds.forEach((id, index) => renderRow(id, rowsData[index]));

    // ==========================================
    // 3. ANIMATION : SCALE 70%->100% + ROTATE + PARALLAXE 6 RANGÉES
    // ==========================================
    const stage = document.getElementById("tilt-stage");
    const rowEls = rowIds.map((id) => document.getElementById(id));

    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;

    window.addEventListener("scroll", () => {
      targetScroll = window.scrollY;
    }, { passive: true });

    function animate() {
      currentScroll += (targetScroll - currentScroll) * 0.1;

      const winW = window.innerWidth;
      const isMobile = winW < 640;

      // Redressement + passage de 70% à 100%
      const tiltDistance = isMobile ? 350 : 500;
      const tiltP = Math.min(Math.max(currentScroll / tiltDistance, 0), 1);

      const tiltEase = 1 - Math.pow(1 - tiltP, 2.2);
      const opacityEase = Math.min(1, tiltP * 1.45);
      const inv = 1 - tiltEase;

      const rotateZ = 13 * inv;
      const rotateX = 8 * inv;
      const rotateY = -5 * inv;
      const scale = 0.70 + 0.30 * tiltEase;

      const startOpacity = htmlEl.classList.contains("dark") ? 0.20 : 0.25;
      const opacity = startOpacity + (1 - startOpacity) * opacityEase;

      const startY = isMobile ? -155 : -245;
      const translateY = startY * inv;

      stage.style.opacity = opacity.toFixed(3);
      stage.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`;
      stage.style.pointerEvents = tiltP > 0.35 ? "auto" : "none";

      // Parallaxe horizontal calculé dynamiquement pour les 10 vignettes
      const parallaxDistance = isMobile ? 1050 : 1450;
      const parallaxP = Math.min(Math.max(currentScroll / parallaxDistance, 0), 1);

      const rowWidth = rowEls[0].scrollWidth || 2086;
      const centerX = (winW - rowWidth) / 2;
      const maxTravel = Math.min(340, Math.max(120, (rowWidth - winW) / 2 - 16));

      // Rangées paires (index 0, 2, 4 -> 1, 3, 5) vers la DROITE
      // Rangées impaires (index 1, 3, 5 -> 2, 4, 6) vers la GAUCHE
      rowEls.forEach((el, idx) => {
        const goesRight = idx % 2 === 0;
        const staggerOffset = (idx % 3 - 1) * 18;
        const x = goesRight
          ? centerX + staggerOffset + parallaxP * maxTravel
          : centerX + staggerOffset - parallaxP * maxTravel;

        el.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      });

      requestAnimationFrame(animate);
    }

    animate();
