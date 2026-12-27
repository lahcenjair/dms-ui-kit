// ============================================================================
// DSM Maroc — Configuration Tailwind
// 5 palettes institutionnelles à préfixe complet + couleur active dynamique.
// Toutes les couleurs proviennent des variables de assets/css/colors.css :
// modifier une teinte de base recalcule automatiquement toute son échelle.
// Le mode clair/sombre est porté par <html data-theme="light|dark">.
// ============================================================================

// Convertit une variable CSS de couleur en couleur Tailwind compatible
// avec les modificateurs d'opacité (bg-ma-theme-700/20, border-…/50, etc.).
function maColor(varName) {
  return 'color-mix(in oklab, var(' + varName + ') calc(<alpha-value> * 100%), transparent)';
}

tailwind.config = {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        ma: {
          // Vert Souverain
          'royal-green': {
            DEFAULT: maColor('--ma-royal-green'),
            50: maColor('--ma-royal-green-50'),
            100: maColor('--ma-royal-green-100'),
            200: maColor('--ma-royal-green-200'),
            300: maColor('--ma-royal-green-300'),
            400: maColor('--ma-royal-green-400'),
            500: maColor('--ma-royal-green-500'),
            600: maColor('--ma-royal-green-600'),
            700: maColor('--ma-royal-green-700'),
            800: maColor('--ma-royal-green-800'),
            900: maColor('--ma-royal-green-900'),
            950: maColor('--ma-royal-green-950'),
          },
          // Rouge Institutionnel
          'heritage-red': {
            DEFAULT: maColor('--ma-heritage-red'),
            50: maColor('--ma-heritage-red-50'),
            100: maColor('--ma-heritage-red-100'),
            200: maColor('--ma-heritage-red-200'),
            300: maColor('--ma-heritage-red-300'),
            400: maColor('--ma-heritage-red-400'),
            500: maColor('--ma-heritage-red-500'),
            600: maColor('--ma-heritage-red-600'),
            700: maColor('--ma-heritage-red-700'),
            800: maColor('--ma-heritage-red-800'),
            900: maColor('--ma-heritage-red-900'),
            950: maColor('--ma-heritage-red-950'),
          },
          // Or Royal Saharien
          'sahara-gold': {
            DEFAULT: maColor('--ma-sahara-gold'),
            50: maColor('--ma-sahara-gold-50'),
            100: maColor('--ma-sahara-gold-100'),
            200: maColor('--ma-sahara-gold-200'),
            300: maColor('--ma-sahara-gold-300'),
            400: maColor('--ma-sahara-gold-400'),
            500: maColor('--ma-sahara-gold-500'),
            600: maColor('--ma-sahara-gold-600'),
            700: maColor('--ma-sahara-gold-700'),
            800: maColor('--ma-sahara-gold-800'),
            900: maColor('--ma-sahara-gold-900'),
            950: maColor('--ma-sahara-gold-950'),
          },
          // Bleu Océan Atlantique
          'ocean-blue': {
            DEFAULT: maColor('--ma-ocean-blue'),
            50: maColor('--ma-ocean-blue-50'),
            100: maColor('--ma-ocean-blue-100'),
            200: maColor('--ma-ocean-blue-200'),
            300: maColor('--ma-ocean-blue-300'),
            400: maColor('--ma-ocean-blue-400'),
            500: maColor('--ma-ocean-blue-500'),
            600: maColor('--ma-ocean-blue-600'),
            700: maColor('--ma-ocean-blue-700'),
            800: maColor('--ma-ocean-blue-800'),
            900: maColor('--ma-ocean-blue-900'),
            950: maColor('--ma-ocean-blue-950'),
          },
          // Ardoise de l'Atlas
          'atlas-slate': {
            DEFAULT: maColor('--ma-atlas-slate'),
            50: maColor('--ma-atlas-slate-50'),
            100: maColor('--ma-atlas-slate-100'),
            200: maColor('--ma-atlas-slate-200'),
            300: maColor('--ma-atlas-slate-300'),
            400: maColor('--ma-atlas-slate-400'),
            500: maColor('--ma-atlas-slate-500'),
            600: maColor('--ma-atlas-slate-600'),
            700: maColor('--ma-atlas-slate-700'),
            800: maColor('--ma-atlas-slate-800'),
            900: maColor('--ma-atlas-slate-900'),
            950: maColor('--ma-atlas-slate-950'),
          },
          // Couleur active : pilotée par html[data-color] dans colors.css
          theme: {
            50: maColor('--ma-theme-50'),
            100: maColor('--ma-theme-100'),
            200: maColor('--ma-theme-200'),
            300: maColor('--ma-theme-300'),
            400: maColor('--ma-theme-400'),
            500: maColor('--ma-theme-500'),
            600: maColor('--ma-theme-600'),
            700: maColor('--ma-theme-700'),
            800: maColor('--ma-theme-800'),
            900: maColor('--ma-theme-900'),
            950: maColor('--ma-theme-950'),
          },
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'sans-serif'],
        arabic: ['"Cairo"', '"Noto Kufi Arabic"', 'sans-serif'],
        kufi: ['"Noto Kufi Arabic"', 'sans-serif'],
        tifinagh: ['"Noto Sans Tifinagh"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
};
