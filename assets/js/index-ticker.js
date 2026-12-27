// Bandeau souverain : ticker d'actualité et sélecteur de langue (index.html)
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
      b.classList.toggle('text-ma-royal-green-800', on);
      b.classList.toggle('text-white/75', !on);
    });
  });
});
