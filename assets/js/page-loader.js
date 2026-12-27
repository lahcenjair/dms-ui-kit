// ==========================================
// 12. LOADER DE PAGE (index.html uniquement)
// ==========================================
(function initPageLoader() {
  const loader = document.getElementById('ds-page-loader');
  if (!loader) return;

  const bar = loader.querySelector('.ds-page-loader__bar');
  const progress = loader.querySelector('.ds-page-loader__progress');
  const MIN_DURATION = 900;
  let pageLoaded = document.readyState === 'complete';
  let finished = false;
  let current = 0;

  function now() {
    return (window.performance && typeof performance.now === 'function')
      ? performance.now()
      : Date.now();
  }

  const startTime = now();

  function setProgress(value) {
    current = Math.max(0, Math.min(100, value));
    if (bar) {
      bar.style.transform = 'scaleX(' + (current / 100).toFixed(4) + ')';
    }
    if (progress) {
      progress.setAttribute('aria-valuenow', String(Math.round(current)));
    }
  }

  function revealPage() {
    if (finished) return;
    finished = true;
    setProgress(100);
    loader.classList.add('is-complete');
    window.setTimeout(function () {
      loader.classList.add('is-hidden');
      loader.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('ds-page-loading');
      document.body.classList.remove('ds-page-loading');
      window.setTimeout(function () {
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 500);
    }, 220);
  }

  function tick() {
    if (finished) return;
    const elapsed = now() - startTime;

    if (pageLoaded) {
      if (elapsed < MIN_DURATION) {
        const next = current + Math.max(1.5, (96 - current) * 0.12);
        setProgress(Math.min(96, next));
      } else {
        const next = current + Math.max(4, (100 - current) * 0.28);
        setProgress(next);
        if (current >= 99.8) {
          revealPage();
          return;
        }
      }
    } else {
      const next = current + Math.max(0.35, (92 - current) * 0.045);
      setProgress(Math.min(92, next));
    }

    window.requestAnimationFrame(tick);
  }

  if (!pageLoaded) {
    window.addEventListener('load', function () {
      pageLoaded = true;
    }, { once: true });
  }

  // Sécurité : ne jamais laisser la page bloquée si une ressource tarde.
  window.setTimeout(function () {
    pageLoaded = true;
  }, 8000);

  window.requestAnimationFrame(tick);
})();
