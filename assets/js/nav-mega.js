(function () {
  var nav = document.getElementById('primary-navigation');
  var btns = Array.prototype.slice.call(nav.querySelectorAll('button[aria-controls]'));
  function panel(b) { return document.getElementById(b.getAttribute('aria-controls')); }
  function close(b) { b.setAttribute('aria-expanded', 'false'); panel(b).classList.add('hidden'); }
  function closeAll() { btns.forEach(close); }

  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var wasOpen = b.getAttribute('aria-expanded') === 'true';
      closeAll();
      if (!wasOpen) { b.setAttribute('aria-expanded', 'true'); panel(b).classList.remove('hidden'); }
    });
  });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) closeAll(); });
  nav.addEventListener('focusout', function (e) { if (e.relatedTarget && !nav.contains(e.relatedTarget)) closeAll(); });
  nav.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = btns.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
    if (open) { close(open); open.focus(); }
  });

  lucide.createIcons();

  /* APERÇU UNIQUEMENT : évite d'ouvrir des URLs inexistantes en local */
  nav.addEventListener('click', function (e) { if (e.target.closest('a[href^="/"]')) e.preventDefault(); });
})();
