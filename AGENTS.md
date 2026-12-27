# Instructions de contribution — DSM Maroc UI Kit

## Pages temporaires et illustrations SVG

- Tout fichier HTML dont le nom commence par `_` est une page temporaire.
- Tout SVG créé ou généré doit être enregistré comme fichier sous `assets/img/` (dans le sous-dossier approprié). Ne jamais intégrer de balisage ou de code SVG directement dans une page HTML ; référencer le fichier SVG comme une ressource image.

## Dénominations officielles par langue

- Pour les noms officiels des institutions, fonctions et portefeuilles ministériels, reprendre la graphie publiée sur la page gouvernementale correspondante : [français](https://www.cg.gov.ma/fr/node/10408), [anglais](https://www.cg.gov.ma/en/node/10408), [amazighe](https://www.cg.gov.ma/amz/node/10408) et [arabe](https://www.cg.gov.ma/ar/node/10408).
- Pour présenter les organismes, employer le nom du ministère plutôt que le titre d'une personne ou d'un ministre délégué.

## Règle absolue : aucun CSS dans les pages HTML

- **Ne jamais écrire de CSS dans une page HTML** : aucun bloc `<style>`, aucun attribut `style="..."` (y compris pour une couleur, une largeur, un espacement ou un masquage ponctuel).
- Toute règle de style vit dans une feuille sous `assets/css/` et y est référencée via `<link rel="stylesheet" href="assets/css/…">`.
- Pour un besoin visuel ponctuel, créer ou réutiliser une classe utilitaire dans la feuille appropriée (`colors.css`, `tokens.css`, `fiche.css`, `themes.css`, `audit.css`) ou une classe Tailwind si elle est déjà prise en charge par le thème.
- Cette règle s'applique aussi aux pages d'audit et aux pages annexes (`ui-kit_components_list.html`, `ui-kit_components_details.html`).

## Couleurs : centralisation dans `assets/css/colors.css`

- `assets/css/colors.css` est la **source unique de toutes les couleurs** : constantes, 5 palettes institutionnelles (`heritage-red`, `royal-green`, `sahara-gold`, `ocean-blue`, `atlas-slate`), échelles 50 → 950, mappings `html[data-color]` → `--ma-primary-*` → `--ma-theme-*`, ombres et utilitaires de fond.
- **Aucun code hexadécimal, `rgb()`/`rgba()` ni couleur codée en dur** dans les autres feuilles CSS (`themes.css`, `tokens.css`, `base.css`, `fiche.css`, `icons.css`, `audit.css`, etc.) ni dans les scripts JavaScript. Utiliser les jetons `--ma-*`, `var(...)` et `color-mix()`.
- Les échelles sont dynamiques : `color-mix(in oklab, var(--ma-<palette>) …)` permet de recalculer automatiquement tous les niveaux en modifiant uniquement le jeton de base `--ma-<palette>`.
- La couleur active s'applique **uniquement aux éléments primaires** via `--ma-theme-*` / les classes `ma-theme-*`. Les verts sémantiques (succès, validation, coches) restent verts.
- Le choix de palette est porté par `<html data-color="…">` (défaut : `royal-green`) et mémorisé sous la clé `portfolio-color-theme`.
- Le mode clair/sombre est porté par `<html data-theme="light|dark">` (ne plus utiliser de classe `dark` sur `<html>`) et mémorisé sous la clé `portfolio-theme`.
- En mode sombre, le bandeau souverain et le pied de page restent neutres (`slate-900` / `slate-950`) ; la couleur choisie s'applique en clair et dans les accents sombres.

## Séparation des responsabilités CSS

- `assets/css/colors.css` : couleurs, palettes, couleur active, ombres colorées, utilitaires `ds-bg-*` / `ds-text-white`.
- `assets/css/themes.css` : tokens neutres clair/sombre et surcharges `html[data-theme="dark"]` (référencent uniquement les jetons de `colors.css`).
- `assets/css/tokens.css` : composants, focus, utilitaires de page, styles du menu de couleur et `.ds-dot`.
- `assets/css/base.css` : base documentaire canonique (scroll, `body`, contraste renforcé, ancres).
- `assets/css/fiche.css` : styles spécifiques aux fiches.
- `assets/css/audit.css` : styles dédiés à `_css-audit.html`.
- `assets/css/icons.css` et `assets/css/fonts.css` : icônes et polices.
- Ne pas dupliquer une règle existante ; ne pas recréer de feuille « common » ou de doublons de base.

## JavaScript et menus

- Lors d'un changement de couleur, `assets/js/themes.js` ne modifie que `<html data-color>` et les attributs d'état ARIA du menu (`aria-selected`, `title`, `aria-label`). Il ne change **aucune classe** sur les éléments de la page : l'état actif est stylé en CSS.
- `assets/js/tailwind-config.js` génère les couleurs Tailwind à partir des variables CSS (`color-mix(in oklab, var(…) …)`), sans recopier de hex.
- Les graphiques, ombres et aperçus générés en JavaScript lisent les variables CSS (`getComputedStyle`, canvas) plutôt que de coder des couleurs.
- Le bouton `#header-color-btn` affiche uniquement l'icône Lucide `palette` (sans texte, chevron ni pastille colorée).
- Tous les dropdowns du header utilisent `toggleHeaderDropdown()` / `closeAllHeaderDropdowns()` : un clic ouvre le menu demandé et referme les autres.

## Avant de livrer

1. Vérifier qu'aucune page HTML ne contient de `<style>` ni d'attribut `style=`.
2. Vérifier l'absence de hex/rgba hors `assets/css/colors.css` et dans les scripts.
3. Vérifier `node --check` sur les scripts modifiés.
4. Mettre à jour `_css-audit.html` si les feuilles de style changent.
5. Mettre à jour `README.md` lorsque l'architecture, les feuilles ou les scripts évoluent.
