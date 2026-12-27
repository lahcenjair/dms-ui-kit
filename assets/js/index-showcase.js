// Accueil : carrousel des composants, parallaxe, ancres et retour en haut (index.html)
// ==========================================
// 2. DONNÉES DES 6 RANGÉES × 10 COMPOSANTS (60 TOTAL)
// (Remplacez chaque URL img par vos screenshots)
// ==========================================
const rowsData = [
  // Rangée 1 -> DROITE (10)
  [
    { title: "Couleurs et jetons de couleur", tag: "Fondations & jetons de design", img: "assets/img/foundations/1.1.comp-colors.png" },
    { title: "Typographie et jetons typographiques", tag: "Fondations & jetons de design", img: "assets/img/foundations/1.2.comp-typography.png" },
    { title: "Espacement, rayons et ombres", tag: "Fondations & jetons de design", img: "assets/img/foundations/1.3.comp-layout-tokens.png" },
    { title: "Grille responsive à 12 colonnes", tag: "Fondations & jetons de design", img: "assets/img/foundations/1.4.comp-grid-system.png" },
    { title: "Bilinguisme et RTL", tag: "Fondations & jetons de design", img: "assets/img/foundations/1.5.comp-bilingual-rtl.png" },
    { title: "Jetons de design", tag: "Fondations & jetons de design", img: "assets/img/foundations/1.6.comp-design-tokens.png" },
    { title: "Bouton", tag: "Actions & déclencheurs", img: "assets/img/components/2.1.comp-button.png" },
    { title: "Groupe de boutons", tag: "Actions & déclencheurs", img: "assets/img/components/2.2.comp-button-group.png" },
    { title: "Lien", tag: "Actions & déclencheurs", img: "assets/img/components/2.3.comp-link.png" },
    { title: "Retour en haut", tag: "Actions & déclencheurs", img: "assets/img/components/2.4.comp-back-to-top.png" },
  ],
  // Rangée 2 -> GAUCHE (10)
  [
    { title: "Contrôle segmenté", tag: "Actions & déclencheurs", img: "assets/img/components/2.5.comp-segmented.png" },
    { title: "Champ de saisie", tag: "Formulaires administratifs", img: "assets/img/components/3.1.comp-text-input.png" },
    { title: "Liste déroulante", tag: "Formulaires administratifs", img: "assets/img/components/3.2.comp-select.png" },
    { title: "Case à cocher", tag: "Formulaires administratifs", img: "assets/img/components/3.3.comp-checkbox.png" },
    { title: "Radio enrichi", tag: "Formulaires administratifs", img: "assets/img/components/3.4.comp-radio.png" },
    { title: "Interrupteur", tag: "Formulaires administratifs", img: "assets/img/components/3.5.comp-toggle.png" },
    { title: "Téléversement de fichier", tag: "Formulaires administratifs", img: "assets/img/components/3.6.comp-file-upload.png" },
    { title: "Barre de recherche", tag: "Formulaires administratifs", img: "assets/img/components/3.7.comp-search-bar.png" },
    { title: "Mot de passe", tag: "Formulaires administratifs", img: "assets/img/components/3.8.comp-password.png" },
    { title: "Sélecteur de date", tag: "Formulaires administratifs", img: "assets/img/components/3.9.comp-date-picker.png" },
  ],
  // Rangée 3 -> DROITE (10)
  [
    { title: "Code de vérification (OTP)", tag: "Formulaires administratifs", img: "assets/img/components/3.10.comp-otp.png" },
    { title: "Curseur de plage", tag: "Formulaires administratifs", img: "assets/img/components/3.11.comp-range-slider.png" },
    { title: "Carte", tag: "Contenu éditorial & métier", img: "assets/img/components/4.1.comp-card.png" },
    { title: "Tuile", tag: "Contenu éditorial & métier", img: "assets/img/components/4.2.comp-tile.png" },
    { title: "Tableau", tag: "Contenu éditorial & métier", img: "assets/img/components/4.3.comp-table.png" },
    { title: "Téléchargement de fichier", tag: "Contenu éditorial & métier", img: "assets/img/components/4.4.comp-file-download.png" },
    { title: "Encadré", tag: "Contenu éditorial & métier", img: "assets/img/components/4.5.comp-callout.png" },
    { title: "Mise en exergue", tag: "Contenu éditorial & métier", img: "assets/img/components/4.6.comp-highlight.png" },
    { title: "Citation", tag: "Contenu éditorial & métier", img: "assets/img/components/4.7.comp-quote.png" },
    { title: "Média", tag: "Contenu éditorial & métier", img: "assets/img/components/4.8.comp-media.png" },
  ],
  // Rangée 4 -> GAUCHE (10)
  [
    { title: "Transcription accessible", tag: "Contenu éditorial & métier", img: "assets/img/components/4.9.comp-transcription.png" },
    { title: "Pictogramme / icône", tag: "Contenu éditorial & métier", img: "assets/img/components/4.10.comp-pictogram.png" },
    { title: "Alerte", tag: "Statut & retours", img: "assets/img/components/5.1.comp-alert.png" },
    { title: "Bandeau d'avis important", tag: "Statut & retours", img: "assets/img/components/5.2.comp-notice-banner.png" },
    { title: "Badge", tag: "Statut & retours", img: "assets/img/components/5.3.comp-badge.png" },
    { title: "Étiquette", tag: "Statut & retours", img: "assets/img/components/5.4.comp-tag.png" },
    { title: "Info-bulle", tag: "Statut & retours", img: "assets/img/components/5.5.comp-tooltip.png" },
    { title: "Indicateur d'étapes", tag: "Statut & retours", img: "assets/img/components/5.6.comp-stepper.png" },
    { title: "Fil d'Ariane", tag: "Navigation & architecture", img: "assets/img/components/6.1.comp-breadcrumb.png" },
    { title: "Onglets", tag: "Navigation & architecture", img: "assets/img/components/6.2.comp-tabs.png" },
  ],
  // Rangée 5 -> DROITE (10)
  [
    { title: "Accordéon", tag: "Navigation & architecture", img: "assets/img/components/6.3.comp-accordion.png" },
    { title: "Pagination", tag: "Navigation & architecture", img: "assets/img/components/6.4.comp-pagination.png" },
    { title: "Liens d'évitement", tag: "Navigation & architecture", img: "assets/img/components/6.5.comp-skip-links.png" },
    { title: "Sélecteur de langue", tag: "Navigation & architecture", img: "assets/img/components/6.6.comp-lang-selector.png" },
    { title: "Menu latéral", tag: "Navigation & architecture", img: "assets/img/components/6.7.comp-side-menu.png" },
    { title: "Table des matières", tag: "Navigation & architecture", img: "assets/img/components/6.8.comp-toc.png" },
    { title: "Modale", tag: "Éléments transverses & conformité", img: "assets/img/components/7.1.comp-modal.png" },
    { title: "Paramètres d'affichage", tag: "Éléments transverses & conformité", img: "assets/img/components/7.2.comp-display-settings.png" },
    { title: "Consentement aux cookies", tag: "Éléments transverses & conformité", img: "assets/img/components/7.3.comp-cookie.png" },
    { title: "Partage", tag: "Éléments transverses & conformité", img: "assets/img/components/7.4.comp-share.png" },
  ],
  // Rangée 6 -> GAUCHE (10)
  [
    { title: "En-tête", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.1.comp-header.png" },
    { title: "Bloc de marque / logo", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.2.comp-brand.png" },
    { title: "Navigation principale et méga-menu", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.3.comp-mega-menu.png" },
    { title: "Pied de page", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.4.comp-footer.png" },
    { title: "Bannière d'accueil", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.5.comp-layout-home.png" },
    { title: "Services", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.6.comp-layout-services.png" },
    { title: "Actualités", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.7.comp-layout-news.png" },
    { title: "Articles", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.8.comp-layout-articles.png" },
    { title: "Diaporamas et carrousel", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.9.comp-layout-sliders.png" },
    { title: "Chiffres clés", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.10.comp-layout-stats.png" },
    { title: "FAQ", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.11.comp-layout-faq.png" },
    { title: "Documents", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.12.comp-layout-documents.png" },
    { title: "Contact", tag: "Blocs de mise en page & gabarits", img: "assets/img/templates/8.13.comp-layout-contact.png" },
  ]
];

const cardIconByTitle = {
  // Fondations
  "Couleurs et jetons de couleur": "palette",
  "Typographie et jetons typographiques": "type",
  "Espacement, rayons et ombres": "ruler",
  "Grille responsive à 12 colonnes": "layout-grid",
  "Bilinguisme et RTL": "languages",
  "Jetons de design": "braces",
  // Actions
  "Bouton": "square-mouse-pointer",
  "Groupe de boutons": "ellipsis-vertical",
  "Lien": "link-2",
  "Retour en haut": "arrow-up-circle",
  "Contrôle segmenté": "split-square-horizontal",
  // Formulaires
  "Champ de saisie": "text-cursor-input",
  "Liste déroulante": "chevrons-up-down",
  "Case à cocher": "check-square",
  "Radio enrichi": "circle-dot",
  "Interrupteur": "toggle-right",
  "Téléversement de fichier": "upload-cloud",
  "Barre de recherche": "search",
  "Mot de passe": "key-round",
  "Sélecteur de date": "calendar-days",
  "Code de vérification (OTP)": "shield-check",
  "Curseur de plage": "sliders-horizontal",
  // Contenu
  "Carte": "credit-card",
  "Tuile": "layout-dashboard",
  "Tableau": "table-2",
  "Téléchargement de fichier": "download",
  "Encadré": "info",
  "Mise en exergue": "highlighter",
  "Citation": "quote",
  "Média": "clapperboard",
  "Transcription accessible": "captions",
  "Pictogramme / icône": "shapes",
  // Statut & retours
  "Alerte": "triangle-alert",
  "Bandeau d'avis important": "megaphone",
  "Badge": "badge-check",
  "Étiquette": "tag",
  "Info-bulle": "message-square-quote",
  "Indicateur d'étapes": "list-ordered",
  // Navigation
  "Fil d'Ariane": "chevron-right",
  "Onglets": "folder-kanban",
  "Accordéon": "chevrons-down",
  "Pagination": "more-horizontal",
  "Liens d'évitement": "corner-down-right",
  "Sélecteur de langue": "globe",
  "Menu latéral": "panel-left",
  "Table des matières": "list-tree",
  // Transverses
  "Modale": "app-window",
  "Paramètres d'affichage": "sun-moon",
  "Consentement aux cookies": "cookie",
  "Partage": "share-2",
  // Gabarits / Modèles
  "En-tête": "panel-top",
  "Bloc de marque / logo": "landmark",
  "Navigation principale et méga-menu": "menu",
  "Pied de page": "panel-bottom",
  "Bannière d'accueil": "presentation",
  "Services": "briefcase",
  "Actualités": "newspaper",
  "Articles": "file-text",
  "Diaporamas et carrousel": "gallery-horizontal",
  "Chiffres clés": "bar-chart-3",
  "FAQ": "help-circle",
  "Documents": "folder-open",
  "Contact": "mail"
};

function getCardIcon(item) {
  return cardIconByTitle[item.title] || "component";
}

function buildRowCards(items, isClone) {
  return items.map((item) => `
    <div
      class="flex flex-col w-[126px] sm:w-[164px] shrink-0 overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm shadow-slate-300/40 dark:border-white/10 dark:bg-ma-atlas-slate-950 dark:shadow-md dark:shadow-black/50 select-none"
    >
      <div class="flex items-center gap-1.5 px-2 py-1.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200/80 dark:border-white/10">
        <i data-lucide="${getCardIcon(item)}" class="w-3 h-3 shrink-0 text-ma-royal-green-800 dark:text-ma-royal-green-400" aria-hidden="true"></i>
        <span class="truncate text-[10px] font-semibold text-slate-700 dark:text-slate-200 leading-tight">${item.title}</span>
      </div>
      <div class="h-[84px] sm:h-[109px] w-full bg-white dark:bg-ma-atlas-slate-950 overflow-hidden">
        <img
          src="${item.img}"
          alt="${isClone ? '' : item.title}"
          loading="eager"
          decoding="async"
          class="h-full w-full object-contain object-top-left"
        />
      </div>
    </div>
  `).join("");
}

function renderRow(containerId, items) {
  const container = document.getElementById(containerId);
  const track1 = `<div class="flex shrink-0 gap-3 sm:gap-3.5">${buildRowCards(items, false)}</div>`;
  const track2 = `<div class="flex shrink-0 gap-3 sm:gap-3.5" aria-hidden="true">${buildRowCards(items, true)}</div>`;
  const track3 = `<div class="flex shrink-0 gap-3 sm:gap-3.5" aria-hidden="true">${buildRowCards(items, true)}</div>`;
  container.innerHTML = track1 + track2 + track3;
}

const rowIds = ["row-1", "row-2", "row-3", "row-4", "row-5", "row-6"];
rowIds.forEach((id, index) => renderRow(id, rowsData[index]));
if (window.lucide && typeof window.lucide.createIcons === 'function') {
  lucide.createIcons();
}

// ==========================================
// 3. ANIMATION : ROTATE + DÉFILEMENT CONTINU + PARALLAXE 6 RANGÉES
// ==========================================
const stage = document.getElementById("tilt-stage");
const rowEls = rowIds.map((id) => document.getElementById(id));
const rowSpeeds = [28, 34, 24, 30, 32, 26]; // px/s par rangée pour un défilement vivant
const reducedMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

let targetScroll = window.scrollY;
let currentScroll = window.scrollY;
let lastTime = performance.now();
let autoDistance = 0;
let lastScrollTime = -Infinity;
let scrollSpeedMultiplier = 1;

window.addEventListener("scroll", () => {
  targetScroll = window.scrollY;
  lastScrollTime = performance.now();
}, { passive: true });

function animate(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
  lastTime = now;
  const isScrolling = (now - lastScrollTime) < 280;
  const targetMultiplier = isScrolling ? 2 : 1;
  scrollSpeedMultiplier += (targetMultiplier - scrollSpeedMultiplier) * (isScrolling ? 0.25 : 0.08);
  if (!reducedMotionQuery || !reducedMotionQuery.matches) {
    autoDistance += dt * scrollSpeedMultiplier;
  }

  currentScroll += (targetScroll - currentScroll) * 0.1;

  const winW = window.innerWidth;
  const isMobile = winW < 640;

  // Redressement au scroll (échelle fixe à 100 %)
  const tiltDistance = isMobile ? 350 : 500;
  const tiltP = Math.min(Math.max(currentScroll / tiltDistance, 0), 1);

  const tiltEase = 1 - Math.pow(1 - tiltP, 2.2);
  const opacityEase = Math.min(1, tiltP * 1.45);
  const inv = 1 - tiltEase;

  const rotateZ = 13 * inv;
  const rotateX = 8 * inv;
  const rotateY = -5 * inv;

  const startOpacity = document.documentElement.getAttribute('data-theme') === 'dark' ? 0.16 : 0.18;
  const opacity = startOpacity + (1 - startOpacity) * opacityEase;

  // Départ 200 px plus haut, puis redescente progressive de 200 px au scroll
  const startY = isMobile ? -355 : -445;
  const translateY = startY * inv;

  stage.style.opacity = opacity.toFixed(3);
  stage.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`;
  stage.style.pointerEvents = "none";

  // Défilement horizontal continu + parallaxe au scroll (boucle infinie sans coupure)
  const parallaxDistance = isMobile ? 1050 : 1450;
  const parallaxP = Math.min(Math.max(currentScroll / parallaxDistance, 0), 1);
  const rowGap = isMobile ? 12 : 14;

  rowEls.forEach((el, idx) => {
    const firstTrack = el.firstElementChild;
    const period = (firstTrack ? firstTrack.offsetWidth : 2086) + rowGap;
    const maxTravel = Math.min(340, Math.max(120, (period - winW) / 2 - 16));
    const goesRight = idx % 2 === 0;
    const staggerOffset = (idx % 3 - 1) * 90;
    const autoOffset = autoDistance * rowSpeeds[idx];
    const rawX = goesRight
      ? staggerOffset + autoOffset + parallaxP * maxTravel
      : staggerOffset - autoOffset - parallaxP * maxTravel;
    const wrappedX = (((rawX % period) + period) % period) - period * 1.5;

    el.style.transform = `translate3d(${wrappedX.toFixed(1)}px, 0, 0)`;
  });

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

document.addEventListener('click', (event) => {
  const link = event.target && event.target.closest('a[href^="#"]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.length < 2) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;
  event.preventDefault();
  const reduced = reducedMotionQuery && reducedMotionQuery.matches;
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  if (window.history && typeof window.history.replaceState === 'function') {
    try { window.history.replaceState(null, '', href); } catch (_) {}
  }
});

(function initFitTitlePairs() {
  function fitAll() {
    document.querySelectorAll('[data-fit-title-pair]').forEach((container) => {
      const targetW = container.clientWidth;
      if (!targetW || targetW < 80) return;
      Array.from(container.children).forEach((child) => {
        if (window.getComputedStyle(child).display === 'none') return;
        child.style.fontSize = '';
        const basePx = parseFloat(window.getComputedStyle(child).fontSize);
        if (!basePx || basePx <= 0) return;
        const range = document.createRange();
        range.selectNodeContents(child);
        const w1 = range.getBoundingClientRect().width;
        if (!w1 || w1 <= 0) return;
        const nextPx = basePx * (targetW / w1);
        child.style.fontSize = nextPx.toFixed(2) + 'px';
        range.selectNodeContents(child);
        const w2 = range.getBoundingClientRect().width;
        if (w2 && w2 > 0) {
          child.style.fontSize = (nextPx * (targetW / w2)).toFixed(2) + 'px';
        }
      });
    });
  }
  let rafId = null;
  function scheduleFit() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(fitAll);
  }
  window.addEventListener('load', scheduleFit);
  window.addEventListener('resize', scheduleFit);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleFit);
  }
  scheduleFit();
})();

(function initFloatingBackToTop() {
  function setup() {
    const slot = document.querySelector('[data-back-to-top-slot]');
    const btn = slot ? slot.querySelector('[data-back-to-top]') : document.querySelector('[data-back-to-top]');
    if (!slot || !btn) return;

    let rafId = null;
    function update() {
      rafId = null;
      const slotRect = slot.getBoundingClientRect();
      const atBottom = (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8);
      const slotVisibleInFooter = slotRect.bottom <= window.innerHeight - 10;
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
