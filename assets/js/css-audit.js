/* ==========================================================================
   DSM Maroc — Filtre de la page d'audit CSS (_css-audit.html)
   ========================================================================== */
(function () {
  'use strict';

  var input = document.getElementById('audit-filter');
  if (!input) return;

  function applyFilter() {
    var q = input.value.trim().toLowerCase();
    document.querySelectorAll('tbody tr[data-search]').forEach(function (tr) {
      var match = !q || tr.getAttribute('data-search').toLowerCase().indexOf(q) !== -1;
      tr.hidden = !match;
    });
  }

  input.addEventListener('input', applyFilter);
})();
