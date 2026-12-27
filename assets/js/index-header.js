// Initialise les icônes Lucide
lucide.createIcons();

// ==========================================
// 1. GESTION DU THÈME LIGHT / DARK
//    (mêmes fonctions que ui-kit_components_details.html,
//     avec mémorisation de la préférence en localStorage)
// ==========================================
const htmlEl = document.documentElement;

function applyTheme(mode) {
  htmlEl.setAttribute('data-theme', mode === 'dark' ? 'dark' : 'light');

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
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  setTheme(isDark ? 'light' : 'dark');
}

function toggleHighContrast() {
  document.documentElement.classList.toggle('high-contrast');
  showToast('Contraste renforcé basculé', 'info');
}

function closeAllHeaderDropdowns() {
  document.querySelectorAll('[data-header-dropdown]').forEach((wrap) => {
    const btn = wrap.querySelector('button[aria-controls]');
    const panelId = btn && btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (panel) panel.classList.add('hidden');
  });
}

function toggleHeaderDropdown(btnId, panelId, event) {
  if (event) event.stopPropagation();
  const btn = document.getElementById(btnId);
  const panel = document.getElementById(panelId);
  if (!btn || !panel) return;
  const willOpen = panel.classList.contains('hidden');
  closeAllHeaderDropdowns();
  if (willOpen) {
    panel.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
  }
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('[data-header-dropdown]')) {
    closeAllHeaderDropdowns();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const openBtn = document.querySelector('[data-header-dropdown] button[aria-expanded="true"]');
    closeAllHeaderDropdowns();
    if (openBtn) openBtn.focus();
  }
});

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
  toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-ma-sahara-gold-400"></span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// Thème light forcé par défaut au lancement de la page d'accueil
applyTheme('light');
