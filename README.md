# DSM Maroc — Design System des Services Publics Marocains

**`dms-ui-kit`** est le portail documentaire et la bibliothèque de référence du **Design System des Services Publics Marocains (DSM v2.1)**, porté par l'**Agence de Développement du Digital (ADD — Royaume du Maroc)**.

Il rassemble, dans un site **100 % statique (HTML / Tailwind CSS / JavaScript vanilla, sans étape de build)**, l'ensemble des briques nécessaires à la conception et à l'intégration de portails publics numériques cohérents, accessibles et multilingues :

- des **fondations visuelles** (couleurs, typographie, espacements, grille, RTL, design tokens) ;
- des **composants d'interface** prêts pour la production, documentés en fiches détaillées ;
- des **modèles de pages complets** (en-tête, pied de page, accueil, services, authentification, tableau de bord, paiement, prise de rendez-vous, etc.) ;
- des **outils** : configurateur interactif, playground, calculateur de contraste WCAG, checklist de conformité, pack intégrateur téléchargeable.

L'interface prend en charge le **français**, l'**arabe (RTL natif)**, l'**amazighe (Tifinagh)** et l'**anglais**, avec pour objectif la conformité **WCAG 2.1 / 2.2 AA** (et AAA sur les contrastes de texte courant), en s'appuyant opérationnellement sur le référentiel **RGAA 4.1.2** et les pratiques **WAI-ARIA**.

---

## Sommaire

- [Chiffres clés](#chiffres-clés)
- [Démarrage rapide](#démarrage-rapide)
- [Arborescence du projet](#arborescence-du-projet)
- [Contenu du portail](#contenu-du-portail)
  - [Pages du portail](#pages-du-portail)
  - [Fondamentaux (6 fiches)](#fondamentaux-6-fiches)
  - [Composants (54 fiches, 6 catégories)](#composants-54-fiches-6-catégories)
  - [Modèles de pages (23 fiches)](#modèles-de-pages-23-fiches)
- [Anatomie d'une fiche](#anatomie-dune-fiche)
- [Design tokens et thématisation](#design-tokens-et-thématisation)
- [Architecture technique](#architecture-technique)
- [Accessibilité](#accessibilité)
- [Multilinguisme et RTL](#multilinguisme-et-rtl)
- [Ressources graphiques et outils](#ressources-graphiques-et-outils)
- [SEO et métadonnées](#seo-et-métadonnées)
- [Contribuer et ajouter un composant](#contribuer-et-ajouter-un-composant)
- [Licence et conditions d'utilisation](#licence-et-conditions-dutilisation)
- [Points d'attention connus](#points-dattention-connus)

---

## Chiffres clés

| Indicateur | Valeur |
|---|---|
| Pages HTML | **99** pages du kit (+ `_css-audit.html`), dont 97 référencées dans `sitemap.xml` |
| Fiches composants | **54**, réparties en **6 catégories** |
| Fiches fondamentaux | **6** |
| Fiches modèles de pages | **23** (4 blocs de structure + 19 gabarits de pages et parcours) |
| Fiches documentaires au total | **83** (54 + 6 + 23) |
| Fichiers dans `assets/` | **379** (268 SVG, 83 PNG, 8 CSS, 21 JS) |
| Icônes SVG monochromes | **32** classes `.ico-*` dans `icons.css` (+ jeu complet **Lucide** via CDN) |
| SVG d'anatomie | **76** (un par fiche composant / fondation / modèle) |
| Palettes institutionnelles | **5** (`heritage-red`, `royal-green`, `sahara-gold`, `ocean-blue`, `atlas-slate`) dans `colors.css` |
| Modes d'affichage | **2** thèmes clair/sombre (`data-theme="light|dark"`) + contraste renforcé (`html.high-contrast`) |
| Frameworks ciblés dans les exemples de code | HTML/Tailwind, CSS Tokens natifs, React/Next.js, Vue 3, Angular |

---

## Démarrage rapide

### Prérequis

- **Node.js ≥ 18** (requis par Express 5)
- Un gestionnaire de paquets : `npm` (présent avec Node.js) ou `bun` (un `bun.lock` est fourni)
- Une connexion Internet pour les dépendances CDN (Tailwind CSS, Lucide, Google Fonts, Flatpickr) et les visuels distants

### Lancer le site en local

```bash
# 1. Installer les dépendances
npm install        # ou : bun install

# 2. Démarrer le serveur Express
npm run dev        # ou : npm start
```

Le serveur écoute par défaut sur **http://localhost:3000**. Pour changer de port :

```bash
# PowerShell (Windows)
$env:PORT=8080; npm start

# Bash / macOS / Linux
PORT=8080 npm start
```

> `server.js` sert le dossier racine en statique avec l'extension `.html` implicite (`/components` → `components.html`) et expose `/` vers `index.html`, sur l'hôte `0.0.0.0`.

### Autres scripts

| Script | Commande | Rôle |
|---|---|---|
| `npm run dev` | `node server.js` | Serveur de développement local |
| `npm start` | `node server.js` | Serveur (production / prévisualisation) |
| `npm run build` | `node --check server.js` | Vérification syntaxique du serveur (aucun build front-end nécessaire) |
| `npm run lint` | `node --check server.js` | Idem — le front-end n'a pas d'étape de compilation |

> **Astuce :** le site peut aussi être hébergé sur n'importe quel hébergeur de fichiers statiques (Nginx, Apache, GitHub Pages, Netlify, Vercel…). Le serveur Express n'est utile que pour la prévisualisation locale.

---

## Arborescence du projet

```text
dms-ui-kit/
├── index.html                     # Accueil du portail (vitrine, rubriques, KPI, palette)
├── getting-started.html           # Prise en main (designers, développeurs, checklist conformité)
├── fundamentals.html              # Index des fondamentaux
├── components.html                # Catalogue des 54 composants (filtres, 6 catégories)
├── page-templates.html            # Catalogue des 23 modèles de pages
├── accessibility.html             # Référentiel, guides par rôle, tests et checklist A11Y
├── resources.html                 # Kits, logos, icônes, playground, changelog, licence
├── about.html                     # Projet, principes, gouvernance ADD, contribution
├── contact.html                   # Formulaire de contact
├── faq.html                       # 12 questions fréquentes filtrables
├── legal.html / terms.html        # Mentions légales et conditions d'utilisation
├── 404.html                       # Page introuvable
│
├── 1.comp-colors.html             # Fiche fondamentale : couleurs et jetons
├── 2.comp-typography.html         # Fiche fondamentale : typographie
├── 3.comp-layout-tokens.html      # Fiche fondamentale : espacement, rayons, ombres
├── 4.comp-grid-system.html        # Fiche fondamentale : grille 12 colonnes
├── 5.comp-bilingual-rtl.html      # Fiche fondamentale : bilinguisme et RTL
├── 6.comp-design-tokens.html      # Fiche fondamentale : jetons de design
│
├── 1.1.comp-button.html → 6.5.comp-drawer.html   # 54 fiches composants (préfixe = catégorie)
├── 1.comp-header.html → 23.comp-layout-feedback.html  # 23 fiches modèles de pages
│
├── ui-kit_components_list.html    # (Annexe) liste exhaustive historique des composants
├── ui-kit_components_details.html # (Annexe) documentation intégrale historique
│
├── assets/
│   ├── css/
│   │   ├── colors.css             # Source unique des couleurs : 5 palettes dynamiques + --ma-theme-*
│   │   ├── themes.css             # Thème clair/sombre : tokens neutres + surcharges dark
│   │   ├── tokens.css             # Design tokens structurels, composants, focus, animations, loader d'accueil
│   │   ├── fonts.css              # Chargement centralisé des polices (Google Fonts)
│   │   ├── icons.css              # 32 icônes SVG monochromes (.ico-*)
│   │   ├── base.css               # Base canonique : scroll, body, contraste renforcé, ancres
│   │   ├── fiche.css              # Styles des fiches (sommaire, onglets de code, démos)
│   │   └── audit.css              # Styles dédiés à _css-audit.html
│   ├── js/
│   │   ├── tailwind-config.js     # Extension Tailwind dynamique (variables CSS, color-mix)
│   │   ├── themes.js              # Couleur active (data-color) + mode clair/sombre (data-theme)
│   │   ├── css-audit.js           # Filtre du rapport _css-audit.html
│   │   ├── site.js                # Socle interactif global (~2 600 lignes)
│   │   ├── comp-fiche.js          # Interactions communes aux fiches
│   │   ├── sidebar-collapse.js    # Menu latéral repliable (#sidebar / #fiche-toc)
│   │   ├── comp-button.js         # Playground du composant Bouton (1.1)
│   │   ├── comp-auth.js           # Interactions du modèle Connexion (17)
│   │   ├── comp-layout-tokens.js  # Laboratoire Espacement / rayons / ombres (3.)
│   │   ├── comp-templates-new.js  # Interactions des modèles 18 → 23
│   │   ├── page-loader.js         # Accueil : loader de page (barre de progression 8px, emblème, blur)
│   │   ├── index-header.js        # Accueil : thème clair/sombre, menus du header, toasts
│   │   ├── index-ticker.js        # Accueil : ticker du bandeau et sélecteur de langue
│   │   ├── index-showcase.js      # Accueil : carrousel 6 rangées, parallaxe, ancres, retour en haut
│   │   ├── getting-started.js, about.js, accessibility.js,
│   │   ├── resources.js, contact.js, faq.js   # Scripts dédiés aux pages du portail
│   │   ├── nav-mega.js            # Méga-menu de navigation
│   │   └── ui-kit-list.js, ui-kit-details.js, ui-kit-fiche.js  # Scripts des pages annexes
│   └── img/
│       ├── logos/{add,dsm,emblem,howiya}/     # Logos officiels (PNG + SVG, clair/sombre, LTR/RTL)
│       └── svg/
│           ├── brand/             # Bannières et carte de visite
│           ├── components/        # 1 SVG + PNG par composant + 54 SVG d'anatomie
│           ├── foundations/       # Visuels des fondamentaux + 6 SVG d'anatomie + palettes
│           ├── templates/         # Visuels des modèles + SVG d'anatomie + illustrations
│           ├── illustrations/     # Schémas, états vides, erreurs, accessibilité, à propos…
│           ├── icons/             # 32 icônes SVG sources
│           ├── kpi/               # Visuels d'indicateurs (composants, langues, thèmes, A11Y)
│           ├── contrast-legend.svg
├── _css-audit.html                 # Rapport d'audit CSS (doublons, conflits, couleurs en dur)
├── AGENTS.md                      # Règles de contribution (aucun CSS inline, couleurs centralisées)
├── metadata.json                  # Nom et description du projet
├── package.json / bun.lock        # Manifeste et verrouillage des dépendances
├── server.js                      # Serveur Express 5 (statique + route /)
├── sitemap.xml                    # 97 URL (hors 404.html)
├── robots.txt                     # Indexation autorisée + lien vers le sitemap
└── README.md
```

---

## Contenu du portail

### Pages du portail

| Page | Rôle |
|---|---|
| `index.html` | Vitrine : hero bilingue FR/AR, rubriques, parcours par rôle, identité chromatique, KPI, aperçu des composants |
| `getting-started.html` | Parcours  (designer / développeur / mise en ligne), kit Figma, intégration, bac à sable de thématisation, checklist de conformité (14 critères) |
| `fundamentals.html` | Point d'entrée vers les 6 fiches fondamentaux, avec filtre et recherche |
| `components.html` | Catalogue filtrable des 54 composants organisés en 6 catégories |
| `page-templates.html` | Catalogue des 23 modèles de pages (structure, pages éditoriales, parcours) |
| `accessibility.html` | Introduction, référentiel (WCAG 2.1/2.2, RGAA 4.1.2), guides par rôle, **calculateur de contraste**, checklist d'audit interactive |
| `resources.html` | Téléchargement des tokens (JSON), **pack intégrateur ZIP** (généré côté client), filtres d'icônes, **playground interactif**, changelog et feuille de route 2027, licence |
| `about.html` | Vision, 6 principes directeurs, gouvernance ADD, contribution (onglets interactifs + formulaire) |
| `contact.html` | Formulaire de contact accessible avec validation |
| `faq.html` | 12 questions fréquentes filtrables par thème (gouvernance, Figma, technique/RTL, accessibilité) |
| `legal.html` | Mentions légales (éditeur ADD, propriété intellectuelle, loi 09-08, accessibilité) |
| `terms.html` | Conditions d'utilisation et cadre de réutilisation |
| `404.html` | Page d'erreur 404 avec illustration et liens de secours |

### Fondamentaux (6 fiches)

| N° | Fiche | Sujet |
|---|---|---|
| 1 | `1.comp-colors.html` | Palette souveraine (Rouge, Vert, Or, Océan) et tokens Light/Dark WCAG AA/AAA |
| 2 | `2.comp-typography.html` | Échelle typographique trilingue (Plus Jakarta Sans, Cairo, Noto Kufi Arabic, Noto Sans Tifinagh, JetBrains Mono) |
| 3 | `3.comp-layout-tokens.html` | Espacement (base 4/8 px), rayons, ombres — avec laboratoire interactif |
| 4 | `4.comp-grid-system.html` | Grille responsive 12 colonnes (desktop 1440 px, tablette 8 col., mobile 4 col.) |
| 5 | `5.comp-bilingual-rtl.html` | Bilinguisme, propriétés CSS logiques, bascule LTR/RTL |
| 6 | `6.comp-design-tokens.html` | Jetons de design et correspondance Figma ↔ CSS |

Chaque fiche suit la même structure : identité/origine, aperçu FR & AR (RTL), anatomie et tokens CSS, déclinaisons et états, règles Do / Don't, exemples de code, accessibilité WAI-ARIA et contrastes, performance/responsive/RTL, règles éditoriales FR/AR/AMZ, historique des versions.

### Composants (54 fiches, 6 catégories)

Le préfixe numérique de chaque fichier correspond à sa catégorie dans `components.html`.

#### 1. Actions & Déclencheurs (6)

| Fiche | Composant | Description |
|---|---|---|
| `1.1.comp-button.html` | Bouton | Action immédiate ou validation d'étape (soumettre, confirmer, télécharger) ; variantes souveraines et 4 états UI |
| `1.2.comp-button-group.html` | Groupe de boutons | Regroupe des actions liées dans une barre unifiée (validation, brouillon, impression) |
| `1.3.comp-link.html` | Lien | Liens internes/externes avec icône directionnelle et soulignement au survol |
| `1.4.comp-back-to-top.html` | Retour en haut | Remontée rapide vers le sommet des pages longues, fixe ou intégrée |
| `1.5.comp-segmented.html` | Contrôle segmenté | Sélecteur exclusif de profils ou de vues (Particulier / Entreprise / MRE) |
| `1.6.comp-dropdown-menu.html` | Menu d'actions (Dropdown) | Menu flottant d'actions usager ou contextuelles (`role="menu"`) |

#### 2. Formulaires Administratifs (15)

| Fiche | Composant | Description |
|---|---|---|
| `2.1.comp-text-input.html` | Champ de saisie | Champs CNIE, téléphone, e-mail, zone de texte sur 6 états (Default → Disabled) |
| `2.2.comp-select.html` | Liste déroulante | Liste structurée (ex. 12 Régions du Maroc) avec états d'interaction |
| `2.3.comp-checkbox.html` | Case à cocher | Sélection multiple ou consentement CNDP / attestation Loi 55-19 (4 états) |
| `2.4.comp-radio.html` | Bouton radio et radio enrichi | Choix unique classique ou cartes illustrées (e-Document CEV, Barid Al-Maghrib, Guichet) |
| `2.5.comp-toggle.html` | Interrupteur | Activation binaire instantanée (notifications SMS, suivi temps réel) |
| `2.6.comp-file-upload.html` | Téléversement de fichier | Glisser-déposer de pièces justificatives avec validation de format et état d'erreur |
| `2.7.comp-search-bar.html` | Barre de recherche | Recherche administrative avec suggestions d'autocomplétion |
| `2.8.comp-password.html` | Mot de passe | Affichage masqué/clair et indicateur de robustesse |
| `2.9.comp-date-picker.html` | Sélecteur de date / Calendrier | Date unique (naissance, rendez-vous) ou plage Du/Au (Flatpickr) |
| `2.10.comp-otp.html` | Code de vérification (OTP) | Saisie à 6 chiffres pour MFA et signature électronique (Loi 43-20) |
| `2.11.comp-range-slider.html` | Curseur de plage | Curseur simple ou double min–max (montants, filtres numériques) |
| `2.12.comp-textarea.html` | Zone de texte (Textarea) | Saisie multi-lignes avec compteur de caractères et état d'erreur |
| `2.13.comp-combobox.html` | Autocomplétion (Combobox) | Champ filtrable avec liste ARIA (communes, préfectures, codes NACE) et état vide |
| `2.14.comp-phone-input.html` | Champ téléphone (+212 / Intl) | Indicatif Maroc (+212) et MRE, validation E.164, saisie LTR |
| `2.15.comp-time-slot.html` | Sélecteur de créneau horaire | Grille de créneaux de rendez-vous (disponible, complet, choisi) |

#### 3. Contenu Éditorial & Métier (11)

| Fiche | Composant | Description |
|---|---|---|
| `3.1.comp-card.html` | Carte | Carte de téléservice ou d'article avec badge, résumé, visuel optionnel, élévation |
| `3.2.comp-tile.html` | Tuile | Tuiles compactes d'accès rapide aux thématiques citoyennes et entreprises |
| `3.3.comp-table.html` | Tableau | Tableau de registres administratifs avec filtre, pagination et export CSV |
| `3.4.comp-file-download.html` | Téléchargement de fichier | Carte de téléchargement (format, poids, langue) |
| `3.5.comp-callout.html` | Encadré | Mise en avant d'une règle ou d'un principe administratif clé |
| `3.6.comp-highlight.html` | Mise en exergue | Exergue typographique à filet latéral or (délais légaux, articles) |
| `3.7.comp-quote.html` | Citation | Citation institutionnelle sourcée, compatible RTL/LTR |
| `3.8.comp-media.html` | Média | Image éditoriale et lecteur vidéo 16:9 avec sous-titrage multilingue |
| `3.9.comp-transcription.html` | Transcription accessible | Bloc dépliable de transcription textuelle conforme WCAG avec synthèse vocale |
| `3.10.comp-pictogram.html` | Pictogramme / icône | Pictogrammes sectoriels (Institutions, Justice, Santé, Éducation, MRE) |
| `3.11.comp-summary-list.html` | Liste récapitulative (Summary List) | Synthèse clé-valeur (`dl`/`dt`/`dd`) avec lien « Modifier » avant signature |

#### 4. Statut & Retour d'Information (9)

| Fiche | Composant | Description |
|---|---|---|
| `4.1.comp-alert.html` | Alerte | Messages contextuels sémantiques (Information, Succès, Attention, Erreur critique) |
| `4.2.comp-notice-banner.html` | Bandeau d'avis important | Annonce globale fermable (campagnes nationales, avis urgents) |
| `4.3.comp-badge.html` | Badge | Avancement d'un dossier (Brouillon, Soumis, En cours, Validé, Rejeté) |
| `4.4.comp-tag.html` | Étiquette | Étiquettes supprimables et filtrables |
| `4.5.comp-tooltip.html` | Info-bulle | Aide contextuelle à fort contraste (ICE, CNIE, CEV) |
| `4.6.comp-stepper.html` | Indicateur d'étapes | Progression multi-étapes (Complétée, Active, Survol, À venir) |
| `4.7.comp-toast.html` | Notification (Toast) | Retours éphémères non bloquants avec région `aria-live` |
| `4.8.comp-progress.html` | Chargement & squelettes | Barre de progression, spinner souverain, squelettes de chargement |
| `4.9.comp-empty-state.html` | État vide (Empty State) | Écran d'attente avec illustration, message clair et bouton de relance |

#### 5. Navigation & Architecture (8)

| Fiche | Composant | Description |
|---|---|---|
| `5.1.comp-breadcrumb.html` | Fil d'Ariane | Emplacement hiérarchique de la page courante |
| `5.2.comp-tabs.html` | Onglets | Navigation locale (Océan, Rouge, Vert) avec états Active, Hover, Default |
| `5.3.comp-accordion.html` | Accordéon | Panneaux dépliables pour information dense et FAQ |
| `5.4.comp-pagination.html` | Pagination | Navigation multi-pages (actif, survol, défaut, désactivé) |
| `5.5.comp-skip-links.html` | Liens d'évitement | Liens clavier vers le contenu principal, le menu, la recherche |
| `5.6.comp-lang-selector.html` | Sélecteur de langue | Sélecteur trilingue officiel (Français · العربية · ⵜⴰⵎⴰⵣⵉⵖⵜ) avec bascule LTR/RTL |
| `5.7.comp-side-menu.html` | Menu latéral | Menu de section avec repère actif et hiérarchie institutionnelle |
| `5.8.comp-toc.html` | Table des matières | Sommaire ancré pour les documents longs |

#### 6. Éléments Transverses & Conformité (5)

| Fiche | Composant | Description |
|---|---|---|
| `6.1.comp-modal.html` | Modale | Confirmation ou signature électronique (Loi 43-20 / Loi 55-19) |
| `6.2.comp-display-settings.html` | Paramètres d'affichage | Thème Clair / Sombre et contraste renforcé |
| `6.3.comp-cookie.html` | Consentement aux cookies | Gestionnaire CNDP conforme à la Loi 09-08 (Accepter, Refuser, Personnaliser) |
| `6.4.comp-share.html` | Partage | Copie de lien, courriel, impression, réseaux sociaux |
| `6.5.comp-drawer.html` | Tiroir latéral (Drawer) | Panneau coulissant (filtres avancés, détails de dossier) avec RTL automatique |

### Modèles de pages (23 fiches)

#### Structure de portail (4)

| Fiche | Modèle |
|---|---|
| `1.comp-header.html` | En-tête — bandeau souverain, flash d'actualité, langues, outils d'accessibilité |
| `2.comp-brand.html` | Bloc de marque / logo — emblème national, intitulé bilingue, recherche globale |
| `3.comp-mega-menu.html` | Navigation principale et méga-menu |
| `4.comp-footer.html` | Pied de page institutionnel |

#### Pages éditoriales et institutionnelles (12)

| Fiche | Modèle |
|---|---|
| `5.comp-layout-home.html` | Bannière d'accueil |
| `6.comp-layout-services.html` | Services |
| `7.comp-layout-news.html` | Actualités |
| `8.comp-layout-articles.html` | Articles |
| `9.comp-layout-sliders.html` | Diaporamas et carrousel |
| `10.comp-layout-stats.html` | Chiffres clés |
| `11.comp-layout-faq.html` | FAQ |
| `12.comp-layout-documents.html` | Documents (bibliothèque filtrable) |
| `13.comp-layout-contact.html` | Contact (coordonnées, carte, implantations) |
| `14.comp-layout-errors.html` | Pages d'erreur & maintenance (404, 503) |
| `15.comp-layout-search-results.html` | Résultats de recherche à facettes (état peuplé + néant) |
| `16.comp-layout-tracking.html` | Suivi de dossier & récépissé |

#### Parcours usagers (7)

| Fiche | Modèle | Interactions dédiées |
|---|---|---|
| `17.comp-layout-auth.html` | Connexion & création de compte (e-mail, +212, CNIE) | `comp-auth.js` |
| `18.comp-layout-dashboard.html` | Espace citoyen / Tableau de bord | `comp-templates-new.js` |
| `19.comp-layout-wizard.html` | Parcours de démarche multi-étapes | `comp-templates-new.js` |
| `20.comp-layout-payment.html` | Paiement en ligne & reçu (CMI, portefeuille mobile, Fatourati) | `comp-templates-new.js` |
| `21.comp-layout-directory.html` | Annuaire des agences & guichets | `comp-templates-new.js` |
| `22.comp-layout-appointment.html` | Prise de rendez-vous | `comp-templates-new.js` |
| `23.comp-layout-feedback.html` | Réclamation & satisfaction usager | `comp-templates-new.js` |

> Les fiches 18 à 23 ainsi que la fiche 1.1 chargent un script dédié (`comp-templates-new.js`, `comp-button.js`…) en plus de `comp-fiche.js`.

---

## Anatomie d'une fiche

Les fiches composants (`N.M.comp-*.html`) partagent un gabarit et des fonctionnalités communes :

1. **Aperçu & configurateur interactif** (`#fiche-apercu`) — démonstration en conditions réelles avec bascule d'aperçu **FR / AR (RTL)**, puces de commande (variantes, tailles, états), recherche dans le sommaire.
2. **Anatomie & Design Tokens** (`#fiche-anatomie`) — schéma SVG interactif (`assets/img/.../*-anatomy.svg`), structure constitutive, tokens CSS copiables au clic.
3. **Variantes & matrice d'états** (`#fiche-variantes`) — échelle dimensionnelle, hiérarchie visuelle, états (repos, survol, focus, erreur, désactivé…).
4. **Usage & Do / Don't** (`#fiche-usage`) — quand l'utiliser, comparaisons, éléments proches et alternatives.
5. **Exemples de code** (`#fiche-code`) — onglets **HTML/Tailwind**, **CSS Tokens natifs**, **React / Next.js**, **Vue 3**, **Angular**, avec copie en un clic.
6. **Accessibilité** (`#fiche-a11y`) — attributs ARIA, navigation clavier, contrastes WCAG 2.2.
7. **Spécifications techniques** (`#fiche-tech`) — performance, responsive, RTL, support navigateurs.
8. **Règles éditoriales** (`#fiche-contenu`) — rédaction et équivalences **FR / AR / AMZ**.
9. **Historique des versions** (`#fiche-changelog`).

**Comportements transverses présents sur les pages :**

- thème clair/sombre persistant (`localStorage`, clé `portfolio-theme`), couleur active persistante (`portfolio-color-theme`), bascule de contraste renforcé ;
- bandeau souverain avec **flash d'actualité** rotatif (5 messages, pause au survol, respect de `prefers-reduced-motion`) ;
- sélecteur de langue, menus d'accessibilité, menu mobile, méga-menu clavier ;
- sommaire collant avec **scrollspy** et liens d'évitement ;
- notifications **toast** non bloquantes ;
- raccourci de recherche **Ctrl / ⌘ + K** sur la majorité des pages du portail et des fiches ;
- retours en haut de page flottants.

---

## Design tokens et thématisation

Les jetons sont répartis en trois couches :

- **`assets/css/colors.css`** — **source unique de toutes les couleurs** : constantes (`--ma-white`, `--ma-black`, `--ma-info-400`, `--ma-night-950`), 5 palettes institutionnelles dynamiques (50 → 950), ombres `--ma-shadow-*`, mappings `html[data-color]` → `--ma-primary-*` → `--ma-theme-*` et utilitaires `ds-bg-*` / `ds-text-white`. Chaque niveau est calculé par `color-mix(in oklab, …)` depuis le jeton de base (`--ma-heritage-red`, `--ma-royal-green`, `--ma-sahara-gold`, `--ma-ocean-blue`, `--ma-atlas-slate`) : modifier un seul de ces jetons recalcule automatiquement toute son échelle et ses usages ;
- **`assets/css/themes.css`** — les jetons neutres des modes clair et sombre et toutes les surcharges `html[data-theme="dark"]` (logos, navigation, composants). Aucune couleur n'y est codée en dur : la feuille référence uniquement les jetons de `colors.css` ;
- **`assets/css/tokens.css`** — typographie, espacements, rayons, styles des composants, focus unifié, menu de couleur et utilitaires de page.

Les palettes sont exposées à Tailwind via **`assets/js/tailwind-config.js`** (préfixe `ma-` et `ma-theme-*`) : chaque couleur passe par `color-mix(in oklab, var(--ma-*) calc(<alpha-value> * 100%), transparent)`, ce qui gère aussi les modificateurs d'opacité (`bg-ma-theme-700/20`) sans recopier de hex. Le thème de couleur actif s'applique uniquement aux éléments primaires (boutons/CTA primaires, navigation active, focus, accents) ; les verts sémantiques de succès, validation et coche restent verts. En mode sombre, le bandeau souverain et le pied de page restent neutres (`slate-900` / `slate-950`) ; la couleur choisie s'applique en clair et dans les accents sombres.

### Les 5 palettes institutionnelles

Chaque teinte dispose d'une échelle complète `50 → 950` avec préfixe complet (`--ma-royal-green-700`, `bg-ma-royal-green-700`, `text-ma-royal-green-700`, etc.). Les niveaux sont dérivés dynamiquement de la teinte de base par `color-mix()` ; les valeurs du tableau sont indicatives.

| Jeton de base | Palette | Hex de base | Primaire (700) | Survol (800) | Surface (50) |
|---|---|---|---|---|---|
| `--ma-heritage-red` | Rouge Institutionnel (`heritage-red`) | `#C1272D` | `#9F1D22` | `#7F171B` | `#FDF2F2` |
| `--ma-royal-green` | Vert Souverain (`royal-green`) | `#006233` | `#006233` | `#004D28` | `#ECFDF5` |
| `--ma-sahara-gold` | Or Royal Saharien (`sahara-gold`) | `#C5A059` | `#82642D` | `#674F22` | `#FBF8F1` |
| `--ma-ocean-blue` | Bleu Océan Atlantique (`ocean-blue`) | `#0F4C81` | `#0F4C81` | `#0B3A63` | `#EFF6FF` |
| `--ma-atlas-slate` | Ardoise de l'Atlas (`atlas-slate`) | `#334155` | `#334155` | `#1E293B` | `#F8FAFC` |

### Couleur active (`data-color`)

```html
<html lang="fr" dir="ltr" data-color="royal-green" data-theme="light">
```

| Valeur `data-color` | Libellé | Valeur par défaut |
|---|---|---|
| `royal-green` | Vert Souverain | ✅ |
| `heritage-red` | Rouge Institutionnel | |
| `sahara-gold` | Or Royal Saharien | |
| `ocean-blue` | Bleu Océan Atlantique | |
| `atlas-slate` | Ardoise de l'Atlas | |

La sélection est mémorisée dans `localStorage` (clé `portfolio-color-theme`) et appliquée tôt par **`assets/js/themes.js`**, qui pilote aussi le menu de couleur du bandeau (`#header-color-btn`) et expose `window.DSMColorTheme` (`list`, `labels`, `get()`, `set(id)`).

Lors d'un changement de couleur, le script **ne modifie aucune classe** sur les éléments de la page : il met à jour uniquement `<html data-color="…">` et les attributs d'état ARIA du menu (`aria-selected`, `title`, `aria-label`). L'état sélectionné et la coche sont stylés en CSS (`[data-theme-option][aria-selected="true"]`, `[data-theme-check]`) dans `tokens.css`.

Le bouton `#header-color-btn` affiche uniquement l'icône Lucide `palette`, sans texte, sans chevron et sans pastille colorée. Tous les dropdowns du header (palette, accessibilité, utilisateur) sont unifiés via `toggleHeaderDropdown()` / `closeAllHeaderDropdowns()` dans `site.js` : un clic ouvre le menu demandé et referme les autres.

### Jetons neutres (mode clair / mode sombre `html[data-theme="dark"]`)

| Jeton | Clair | Sombre |
|---|---|---|
| `--ma-bg-page` | `#F8FAFC` | `#020617` |
| `--ma-bg-surface` | `#FFFFFF` | `#0F172A` |
| `--ma-bg-subtle` | `#F1F5F9` | `#1E293B` |
| `--ma-text-primary` | `#0F172A` | `#F8FAFC` |
| `--ma-text-secondary` | `#475569` | `#94A3B8` |
| `--ma-border-default` | `#CBD5E1` | `#334155` |
| `--ma-focus-ring` | `var(--ma-theme-500)` | `var(--ma-theme-400)` |

### Typographie

| Usage | Police | Jeton |
|---|---|---|
| Latin (FR / EN) | **Plus Jakarta Sans** | `--ma-font-latin`, `font-sans` |
| Arabe | **Cairo** (repli Noto Kufi Arabic) | `--ma-font-arabic`, `font-arabic`, `font-kufi` |
| Amazighe (Tifinagh) | **Noto Sans Tifinagh** | `--ma-font-tifinagh`, `font-tifinagh` |
| Code | **JetBrains Mono** | `--ma-font-mono`, `font-mono` |

Polices chargées via Google Fonts (voir `<head>` des pages).

### Espacement et rayons

- Espacements : `8 / 16 / 24 / 32 px` (`--ma-space-2/4/6/8`), échelle 4/8 pt.
- Rayons : `6 / 8 / 12 / 16 px` et pilule (`--ma-radius-sm/md/lg/xl/full`).

### Modes d'affichage

| Mode | Implémentation |
|---|---|
| Couleur active | attribut `data-color="..."` sur `<html>` (5 valeurs) ; palette exposée via `--ma-theme-*` sur les éléments primaires |
| Clair | attribut `data-theme="light"` sur `<html>` (valeur par défaut) |
| Sombre | attribut `data-theme="dark"` sur `<html>` (`darkMode: ['selector', '[data-theme="dark"]']` dans Tailwind) ; surcharges dans `themes.css`. Le bandeau et le footer restent neutres (`slate-900` / `slate-950`) ; la couleur choisie s'applique en clair et dans les accents sombres |
| Contraste renforcé | classe `high-contrast` sur `<html>` (`filter: contrast(1.12)`) |
| Focus clavier | anneau `--ma-focus-ring` / classe `.gov-focus` |

Le mode clair/sombre est mémorisé dans `localStorage` (clé `portfolio-theme`) et restauré tôt par `themes.js` ; les fonctions `toggleDarkMode()` / `setTheme()` des pages mettent à jour `data-theme="light|dark"` (sans classe `dark`).

---

## Architecture technique

### Feuilles de style

| Fichier | Chargé sur | Rôle |
|---|---|---|
| `assets/css/fonts.css` | 100 pages | Chargement centralisé des polices Google Fonts et variables typographiques |
| `assets/css/colors.css` | 100 pages | Source unique des couleurs : 5 palettes dynamiques (50 → 950), constantes, ombres, mappings `html[data-color]` → `--ma-primary-*` → `--ma-theme-*` et utilitaires `ds-bg-*` |
| `assets/css/tokens.css` | 99 pages | Design tokens structurels (typographie, espacements, rayons), styles des composants, focus unifié, menu de couleur, animations, intégration Flatpickr, règles RTL, `prefers-reduced-motion`, styles du menu latéral repliable |
| `assets/css/icons.css` | 99 pages | 32 icônes SVG monochromes en masques CSS `.ico-*` utilisant `currentColor` |
| `assets/css/base.css` | 99 pages | Base canonique : scroll, `body`, contraste renforcé, ancres ; sans doublon avec `tokens.css` |
| `assets/css/fiche.css` | 84 pages | Styles des fiches : sommaire actif, onglets de code, puces de démo, focus simulé factorisé via `--ma-focus-ring-shadow` |
| `assets/css/themes.css` | 99 pages | Tokens neutres clair/sombre, surcharges `html[data-theme="dark"]`, logos clair/sombre et navigation latérale active ; référencent uniquement les jetons de `colors.css` ; chargée en dernier |
| `assets/css/audit.css` | 1 page | Styles dédiés à `_css-audit.html`, sans hexadécimal ni `rgba()` codé en dur |

**Ordre de chargement :** `fonts.css`, `colors.css`, `tokens.css`, `icons.css`, `base.css`, `fiche.css`, puis `themes.css` en dernier. La page `_css-audit.html` charge pour sa part `fonts.css`, `colors.css` et `audit.css`.

> **Règle de contribution :** aucun CSS n'est écrit dans les pages HTML (`<style>` ou attribut `style` interdits) ; toute règle vit dans `assets/css/` et toutes les couleurs dans `colors.css`. Voir `AGENTS.md`.

### Audit CSS

La page **`_css-audit.html`** présente l'état des lieux statique des 8 feuilles de `assets/css/` : inventaire, ordre de chargement, doublons exacts, conflits, variantes contextuelles, couleurs codées en dur hors `colors.css` et plan d'action. Son filtrage est assuré par `assets/js/css-audit.js` (sans style inline). Le rapport est régénéré après toute modification des feuilles.

### Scripts JavaScript

| Fichier | Portée | Responsabilités principales |
|---|---|---|
| `assets/js/tailwind-config.js` | 99 pages | Extension Tailwind dynamique : palettes `ma-heritage-red/royal-green/sahara-gold/ocean-blue/atlas-slate`, couleur active `ma-theme-*` et familles de polices générées via `color-mix(in oklab, var(--ma-*) …)` sans hex ; `darkMode: ['selector', '[data-theme="dark"]']` |
| `assets/js/themes.js` | 99 pages | Couleur active (`data-color`, clé `portfolio-color-theme`), menu de couleur du bandeau et restauration précoce du mode clair/sombre (`data-theme`, clé `portfolio-theme`). Le changement de couleur ne modifie que `<html>` et l'état ARIA du menu |
| `assets/js/site.js` | 95 pages | Socle global : thème/contraste, ticker, dropdowns mutuels du header (`toggleHeaderDropdown` / `closeAllHeaderDropdowns`), scrollspy, recherche, playgrounds (tabs, tooltip, modale, drawer, cookies, tableau paginé + export CSV, upload, mot de passe, Flatpickr, curseurs, combobox, téléphone, créneaux, transcription, summary list, empty state, matrice de contrastes lue depuis les variables CSS) |
| `assets/js/css-audit.js` | `_css-audit.html` | Filtrage des tableaux du rapport d'audit CSS |
| `assets/js/comp-fiche.js` | 83 pages | Interactions communes aux fiches : toasts, thème persistant, ticker, onglets de code, copie des tokens, aperçu FR/AR, scrollspy du sommaire |
| `assets/js/sidebar-collapse.js` | 92 pages | Menu latéral repliable pour `#sidebar` (pages portail) et `#fiche-toc` (fiches) : bouton pleine largeur avec texte placé sous la carte (« Réduire le menu latéral ») ; une fois replié, la carte est masquée et un bouton circulaire icône seule (sans texte, 40 × 40 px) apparaît en bas à gauche en `position: fixed` (« Déplier le menu latéral »). État mémorisé dans `localStorage` (`dsm-sidebar-collapsed`), attributs `aria-expanded` / `aria-controls`, icônes SVG inline |
| `assets/js/ui-kit-details.js` / `ui-kit-list.js` / `ui-kit-fiche.js` | Pages annexes | Équivalents historiques de `site.js` pour les pages `ui-kit_*` |
| `assets/js/nav-mega.js` | 2 pages annexes | Méga-menu de navigation |
| `assets/js/comp-button.js` | `1.1` | Playground interactif du bouton (variantes, tailles, icônes, états, code généré) |
| `assets/js/comp-auth.js` | `17.*` | Connexion / inscription, méthodes, OTP, minuteur, messages |
| `assets/js/comp-layout-tokens.js` | `3.*` | Laboratoire d'espacement, rayons et ombres avec génération de snippet CSS |
| `assets/js/comp-templates-new.js` | `18.*` → `23.*` | Tableau de bord, wizard, paiement, annuaire, rendez-vous, réclamation/satisfaction |
| `assets/js/page-loader.js` | `index.html` | Loader de page : barre de progression thème, fond flouté, emblème centré |
| `assets/js/index-header.js` | `index.html` | Thème clair/sombre, contraste renforcé, dropdowns du header, toasts |
| `assets/js/index-ticker.js` | `index.html` | Ticker du bandeau souverain et sélecteur de langue |
| `assets/js/index-showcase.js` | `index.html` | Carrousel de composants (6 rangées × 10), parallaxe, ancres, retour en haut |
| `getting-started.js`, `accessibility.js`, `resources.js`, `about.js`, `contact.js`, `faq.js` | Pages du portail | Comportements spécifiques : sandbox de thématisation, calculateur de contraste, pack ZIP, playground, filtres FAQ, formulaires |

La plupart des interactions sont exposées comme fonctions globales sur `window` (ex. `showToast`, `openGovModal`, `toggleDarkMode`, `filterComponents`, `exportTableCSV`, `updateContrastChecker`, `downloadIntegratorPack`), ce qui permet de les réutiliser directement dans les attributs `onclick` des pages.

### Dépendances externes (CDN)

| Bibliothèque | Usage | Pages concernées |
|---|---|---|
| **Tailwind CSS** (`cdn.tailwindcss.com`) | Utilitaires CSS | 99 références |
| **Lucide** (`unpkg.com/lucide@latest`) | Icônes | 99 références |
| **Google Fonts** | Plus Jakarta Sans, Cairo, Noto Kufi Arabic, Noto Sans Tifinagh, JetBrains Mono (chargées via `assets/css/fonts.css`) | 100 pages |
| **Flatpickr** (jsDelivr, + locales `fr` et `ar`) | Sélecteurs de date | 2 pages (`2.9`, `ui-kit_components_details`) |
| Images distantes (Unsplash, iStockphoto) | Visuels de démonstration | Quelques modèles (`9`, `5`, etc.) |

> **Recommandation production :** pour un déploiement souverain ou sans dépendance réseau, envisagez d'auto-héberger Tailwind (build CSS), Lucide, Flatpickr et les polices, et de remplacer les visuels distants par des ressources locales.

### Serveur (`server.js`)

- **Express 5** (`"type": "module"`), port `process.env.PORT` ou `3000`, écoute sur `0.0.0.0`.
- `express.static(__dirname, { extensions: ['html'] })` : sert les fichiers statiques et résout les URL sans extension.
- `GET /` → `index.html`.
- Toute URL inconnue renvoie **`404.html` avec le statut HTTP 404** (middleware de secours placé après les routes).
- Aucune base de données, aucun templating côté serveur, aucune compilation : tout le rendu est statique.

---

## Accessibilité

Le portail vise **WCAG 2.1 / 2.2 niveau AA minimum** (AAA sur les contrastes de texte courant) et s'appuie sur **RGAA 4.1.2** comme grille d'audit opérationnelle. Chaque fiche documente ses exigences ARIA, clavier et contrastes.

- **Focus visible** : anneau Or Royal `#C5A059` (`.gov-focus`) sur tous les contrôles interactifs.
- **Clavier** : navigation complète, pièges à focus gérés dans les modales/drawers, fermeture par `Échap`, liens d'évitement (`.comp-skip-links`).
- **Annonces dynamiques** : régions `aria-live` pour toasts, ticker et validations.
- **Formulaires** : labels associés, `aria-invalid`, messages d'erreur reliés aux champs, états `required`/`disabled` documentés.
- **Mouvement** : respect de `prefers-reduced-motion` (animations et défilements désactivés).
- **Cibles tactiles** : dimensions confortables (≥ 44 px) et reflow jusqu'à 320 px.
- **Médias** : transcriptions textuelles, sous-titrage, alternatives textuelles.
- **Thème & contraste** : modes clair, sombre et contraste renforcé ; calculateur de contraste WCAG intégré à `accessibility.html`.
- **Références légales citées dans les fiches** : Loi 09-08 (protection des données / CNDP), Loi 55-19 (confiance numérique), Loi 43-20 (signature électronique), Loi 61-16 (institution de l'ADD).

La page `accessibility.html` propose également une **checklist d'audit interactive** (persistée localement) et des guides par rôle (designer, développeur, rédacteur, chef de projet).

---

## Multilinguisme et RTL

- **4 langues** : français (langue par défaut, `lang="fr" dir="ltr"`), arabe (`dir="rtl"` natif), amazighe (Tifinagh) et anglais.
- Chaque fiche fournit un **aperçu FR / AR** et des **équivalences rédactionnelles FR / AR / AMZ**.
- Les composants utilisent des **propriétés CSS logiques** (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `rounded-s-*`…) et des icônes directionnelles inversées (`rtl:rotate-180`).
- Les polices dédiées sont appliquées par langue (`[lang="ar"]`, `[dir="rtl"]`, `font-arabic`, `font-tifinagh`).
- Les champs techniques (téléphone, OTP, code) conservent une saisie **LTR** (`dir="ltr"`) même en interface arabe.
- Le sélecteur de langue du bandeau souverain (`5.6.comp-lang-selector.html`) gère la bascule LTR/RTL.

---

## Ressources graphiques et outils

- **`assets/img/brand/`** : logos officiels en PNG et SVG, déclinés en clair/sombre et LTR/RTL :
  - `add/` — Agence de Développement du Digital ;
  - `dsm/` — identité e-Gov DSM : `logo-egov-dsm.png` sert de **favicon** sur les 99 pages du kit et les SVG `logo-egov-dsm_ltr_light.svg` / `logo-egov-dsm_ltr_dark.svg` constituent le **logo de l'en-tête** (bascule automatique clair/sombre) ;
  - `emblem/` — emblème national (complet, symbole) ;
  - `howiya/` — identité « HOWIYA » (complet, symbole).
- **`assets/img/brand/`** : bannières (clair/sombre, avec ou sans drapeau) et logo carte.
- **`assets/img/components/`**, **`foundations/`**, **`templates/`** : visuels SVG/PNG de chaque fiche + **76 SVG d'anatomie** (`*-anatomy.svg`).
- **`assets/img/icons/`** : 32 icônes sources, également disponibles via `icons.css` (`.ico-*`).
- **`assets/img/illustrations/`** : schémas de sections, états vides, pages d'erreur, illustrations accessibilité, prise en main, à propos.
- **`assets/img/kpi/`** : visuels des indicateurs (composants, langues, thèmes, accessibilité).
- **`resources.html`** permet de :
  - télécharger les **tokens JSON** ou les copier ;
  - générer et télécharger un **pack intégrateur `.zip`** (tokens JSON, `colors.css`, `themes.css`, `tokens.css`, `base.css`, `icons.css`, `tailwind-config.js`, `themes.js` et guide des fiches) entièrement côté navigateur (implémentation CRC32/ZIP dans `resources.js`) ;
  - filtrer et copier les icônes ;
  - tester les composants dans un **playground interactif** multilingue ;
  - consulter le **changelog** et la feuille de route 2027.

---

## SEO et métadonnées

- Balises `<title>` et `<meta name="description">` spécifiques sur chaque page.
- Favicon commun : `<link rel="icon" type="image/png" href="assets/img/brand/dsm/logo-egov-dsm.png">` sur les 99 pages du kit.
- Open Graph (`og:type`, `og:site_name`, `og:title`, `og:description`) et cartes Twitter (`summary_large_image`).
- **JSON-LD** `schema.org/WebSite` sur `index.html`, avec `inLanguage: ["fr", "ar"]`.
- `sitemap.xml` : **97 URL** avec `lastmod` (2026-12-20) et priorités (toutes les fiches et pages du portail, hors `404.html`).
- `robots.txt` : indexation autorisée, référence au sitemap.
- `metadata.json` : nom et description du projet (« Design System des Services Publics Marocains »).

---

## Contribuer et ajouter un composant

La gouvernance éditoriale est assurée par l'**ADD** : toute proposition est étudiée par le comité DSM (voir `about.html` et `faq.html`).

Pour ajouter un composant dans ce dépôt :

1. **Créer la fiche** `N.M.comp-mon-composant.html` à partir d'une fiche existante de la même catégorie (structure en 9 sections : `#fiche-apercu`, `#fiche-anatomie`, `#fiche-variantes`, `#fiche-usage`, `#fiche-code`, `#fiche-a11y`, `#fiche-tech`, `#fiche-contenu`, `#fiche-changelog`).
2. **Ajouter les styles** dans `assets/css/tokens.css` (ou un fichier dédié sous `assets/css/`) en utilisant exclusivement les jetons `--ma-*` ; pour les couleurs, utiliser les palettes de `colors.css` ou la couleur active `--ma-theme-*` selon le rôle (primaire vs sémantique). **Ne jamais écrire de CSS dans la page HTML** (`<style>` ou attribut `style`), ni de hex/`rgba()` hors de `colors.css`.
3. **Ajouter les interactions** dans `assets/js/site.js` (ou un script dédié si le composant est complexe) et exposez les fonctions utiles sur `window`.
4. **Produire les visuels** : SVG/PNG de présentation et SVG d'anatomie dans `assets/img/components/`.
5. **Référencer la fiche** :
   - dans `components.html` (carte + catégorie `#cat-*`) ;
   - dans la navigation latérale des fiches si nécessaire ;
   - dans `sitemap.xml` (`<loc>`, `<lastmod>`, `<priority>`).
6. **Vérifier** : thème clair/sombre et contraste renforcé, aperçu FR/AR (RTL), navigation clavier, attributs ARIA, `prefers-reduced-motion`, absence de débordement horizontal.
7. **Mettre à jour** le changelog de la fiche et, le cas échéant, la section changelog de `resources.html`.

Conventions à respecter : HTML sémantique, classes utilitaires Tailwind + jetons CSS, propriétés logiques pour le RTL, focus `.gov-focus`, textes en français et équivalences AR/AMZ dans les exemples. Les règles complètes sont consignées dans `AGENTS.md` (aucun CSS inline, couleurs centralisées dans `colors.css`).

---

## Licence et conditions d'utilisation

D'après `terms.html` et `legal.html` (ADD — DSM v2.1, décembre 2026) :

- **Réutilisation libre** des feuilles de style (`colors.css`, `themes.css`, `tokens.css`, `base.css`, `icons.css`), configurations Tailwind, extraits HTML/JS, icônes fonctionnelles et kits Figma dans le cadre du **développement et de la refonte des portails et téléservices publics marocains** (ministères, collectivités territoriales, établissements et entreprises publics, prestataires).
- **Usage réservé** : emblèmes officiels, armoiries, logotypes institutionnels (ADD et portails de l'État) et **bandeau souverain** sont strictement réservés aux services publics officiels du Royaume du Maroc ; toute utilisation commerciale, partisane ou privée sans autorisation expresse est interdite.
- **Obligations des intégrateurs** : préserver les attributs d'accessibilité (`aria-*`, contrastes WCAG, navigation clavier, `.gov-focus`) et la parité linguistique (FR / AR RTL / Amazighe Tifinagh).
- **Données personnelles** : traitement conforme à la Loi 09-08 ; contact : `support@add.gov.ma`.
- **Éditeur** : Agence de Développement du Digital (ADD), Hay Riad, Rabat.

---

## Points d'attention connus

- **Dépendances CDN** : Tailwind CSS, Lucide, Google Fonts et Flatpickr sont chargés depuis des CDN publics ; une connexion Internet est requise pour un rendu complet et une politique CSP stricte nécessiterait de les auto-héberger.
- **Pages annexes historiques** : `ui-kit_components_list.html` et `ui-kit_components_details.html` chargent les feuilles communes (`fonts.css`, `colors.css`, `tokens.css`, `icons.css`, `base.css`, `themes.css`) et leurs propres scripts (`ui-kit-list.js`, `ui-kit-details.js`, `ui-kit-fiche.js`) ; les fiches numérotées constituent la documentation de référence.
- **Aucun style inline** : les 99 pages du kit n'ont plus d'attribut `style` ni de bloc `<style>` ; toute règle vit dans `assets/css/` et les scripts ne contiennent plus de couleur codée en dur.
- **Pas de tests automatisés** : les scripts `build` et `lint` se limitent à `node --check server.js` ; les validations sont manuelles (checklists A11Y et conformité intégrées au portail).
