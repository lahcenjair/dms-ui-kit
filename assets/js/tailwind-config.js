tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ma: {
          red: {
            surface: '#FDF2F2', // --ma-red-surface
            hover: '#9F1D22', // --ma-red-hover
            50: '#FDF2F2',
            100: '#FBE5E6',
            200: '#F6C6C8',
            500: '#DC2626',
            600: '#C1272D', // --ma-red-primary
            700: '#9F1D22', // --ma-red-hover
            800: '#7F171B',
            900: '#5C1013',
          },
          green: {
            50: '#ECFDF5',
            100: '#D1FAE5',
            200: '#A7F3D0',
            600: '#059669',
            700: '#006233', // --ma-green-sovereign
            800: '#004D28', // --ma-green-hover
            900: '#00381D',
          },
          gold: {
            50: '#FBF8F1',
            100: '#F5EEDB',
            300: '#E2CE9B',
            500: '#C5A059', // --ma-gold-royal
            600: '#A6823E',
            700: '#82642D',
          },
          ocean: {
            surface: '#EFF6FF', // --ma-ocean-surface
            50: '#EFF6FF',
            100: '#DBEAFE',
            200: '#BFDBFE',
            500: '#2563EB',
            600: '#1D5E96',
            700: '#0F4C81', // --ma-ocean-atlantic
            800: '#0B3A63', // --ma-ocean-hover
            900: '#082947',
          },
          slate: {
            50: '#F8FAFC',
            100: '#F1F5F9',
            200: '#E2E8F0',
            300: '#CBD5E1',
            400: '#94A3B8',
            500: '#64748B',
            600: '#475569',
            700: '#334155',
            800: '#1E293B',
            900: '#0F172A',
          }
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'sans-serif'],
        arabic: ['"Cairo"', '"Noto Kufi Arabic"', 'sans-serif'],
        kufi: ['"Noto Kufi Arabic"', 'sans-serif'],
        tifinagh: ['"Noto Sans Tifinagh"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    }
  }
}
