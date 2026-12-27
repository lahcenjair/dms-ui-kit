/**
 * Contrôleur interactif des modèles de page 18 à 23 — DSM Maroc v2.1
 * 18. Espace citoyen / Tableau de bord   (#tpl-dashboard-root)
 * 19. Parcours de démarche multi-étapes  (#tpl-wizard-root)
 * 20. Paiement en ligne & reçu           (#tpl-payment-root)
 * 21. Annuaire des agences & guichets    (#tpl-directory-root)
 * 22. Prise de rendez-vous               (#tpl-appointment-root)
 * 23. Réclamation & satisfaction usager  (#tpl-feedback-root)
 */
(function () {
  'use strict';

  function toast(msg, type) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg, type || 'info');
    }
  }

  function randomRef(prefix) {
    var num = Math.floor(10000 + Math.random() * 89999);
    return prefix + '-2026-' + String(num);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast(okMsg, 'success');
      }).catch(function () {
        toast(okMsg, 'info');
      });
    } else {
      toast(okMsg, 'info');
    }
  }

  function applyLang(root, lang) {
    var isAr = lang === 'ar';
    root.dataset.tplLang = lang;
    root.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    root.setAttribute('lang', isAr ? 'ar' : 'fr');

    root.querySelectorAll('[data-tpl-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-tpl-lang-btn') === lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('bg-white', active);
      btn.classList.toggle('dark:bg-slate-900', active);
      btn.classList.toggle('text-ma-atlas-slate-900', active);
      btn.classList.toggle('dark:text-white', active);
      btn.classList.toggle('shadow-sm', active);
      btn.classList.toggle('text-ma-atlas-slate-600', !active);
      btn.classList.toggle('dark:text-slate-300', !active);
    });

    root.querySelectorAll('[data-fr][data-ar]').forEach(function (el) {
      var val = el.getAttribute(isAr ? 'data-ar' : 'data-fr');
      if (val !== null) {
        el.textContent = val;
      }
    });

    root.querySelectorAll('[data-fr-placeholder][data-ar-placeholder]').forEach(function (el) {
      var ph = el.getAttribute(isAr ? 'data-ar-placeholder' : 'data-fr-placeholder');
      if (ph !== null) {
        el.setAttribute('placeholder', ph);
      }
    });

    root.dispatchEvent(new CustomEvent('tpl:langchange', { detail: { lang: lang } }));
  }

  function initLangSwitch(root) {
    if (!root) return;
    root.querySelectorAll('[data-tpl-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-tpl-lang-btn') === 'ar' ? 'ar' : 'fr';
        applyLang(root, lang);
      });
    });
    if (!root.dataset.tplLang) {
      root.dataset.tplLang = 'fr';
    }
  }

  function getLang(root) {
    return root && root.dataset.tplLang === 'ar' ? 'ar' : 'fr';
  }

  /* ======================================================================= */
  /* 18. TABLEAU DE BORD CITOYEN                                             */
  /* ======================================================================= */
  function initDashboard() {
    var root = document.getElementById('tpl-dashboard-root');
    if (!root || root.dataset.dsReady === '1') return;
    root.dataset.dsReady = '1';
    initLangSwitch(root);

    var filterBtns = root.querySelectorAll('[data-dash-filter]');
    var rows = root.querySelectorAll('[data-dash-row]');
    var emptyEl = document.getElementById('dash-empty');
    var countEl = document.getElementById('dash-visible-count');
    var markReadBtn = document.getElementById('dash-mark-read');
    var unreadBadge = document.getElementById('dash-unread-badge');

    function setFilter(status) {
      var visible = 0;
      filterBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-dash-filter') === status;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-ma-ocean-blue-700', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('border-ma-ocean-blue-700', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('dark:bg-slate-900', !active);
        btn.classList.toggle('text-ma-atlas-slate-700', !active);
        btn.classList.toggle('dark:text-slate-300', !active);
        btn.classList.toggle('border-ma-atlas-slate-200', !active);
        btn.classList.toggle('dark:border-slate-700', !active);
      });

      rows.forEach(function (row) {
        var show = status === 'all' || row.getAttribute('data-dash-status') === status;
        row.hidden = !show;
        if (show) visible += 1;
      });

      if (emptyEl) emptyEl.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setFilter(btn.getAttribute('data-dash-filter') || 'all');
      });
    });

    if (markReadBtn) {
      markReadBtn.addEventListener('click', function () {
        root.querySelectorAll('[data-dash-unread-dot]').forEach(function (dot) {
          dot.hidden = true;
        });
        root.querySelectorAll('[data-dash-notif]').forEach(function (item) {
          item.classList.remove('bg-ma-ocean-blue-50/50', 'dark:bg-sky-950/25');
        });
        if (unreadBadge) {
          unreadBadge.textContent = '0';
          unreadBadge.classList.remove('bg-ma-heritage-red-600', 'text-white');
          unreadBadge.classList.add('bg-ma-atlas-slate-200', 'dark:bg-slate-700', 'text-ma-atlas-slate-600', 'dark:text-slate-300');
        }
        markReadBtn.disabled = true;
        markReadBtn.classList.add('opacity-50', 'cursor-not-allowed');
        toast(
          getLang(root) === 'ar' ? 'تم تحديد جميع الإشعارات كمقروءة' : 'Toutes les notifications sont marquées comme lues',
          'success'
        );
      });
    }

    root.querySelectorAll('[data-dash-toast-fr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var msg = getLang(root) === 'ar'
          ? (btn.getAttribute('data-dash-toast-ar') || btn.getAttribute('data-dash-toast-fr'))
          : btn.getAttribute('data-dash-toast-fr');
        toast(msg, 'info');
      });
    });

    setFilter('all');
  }

  /* ======================================================================= */
  /* 19. PARCOURS MULTI-ÉTAPES (WIZARD)                                      */
  /* ======================================================================= */
  function initWizard() {
    var root = document.getElementById('tpl-wizard-root');
    if (!root || root.dataset.dsReady === '1') return;
    root.dataset.dsReady = '1';
    initLangSwitch(root);

    var current = 1;
    var total = 4;
    var formWrap = document.getElementById('wiz-form-wrap');
    var successWrap = document.getElementById('wiz-success');
    var errorEl = document.getElementById('wiz-error');
    var progressBar = document.getElementById('wiz-progress-bar');
    var prevBtn = document.getElementById('wiz-prev');
    var nextBtn = document.getElementById('wiz-next');
    var submitBtn = document.getElementById('wiz-submit');
    var resetBtn = document.getElementById('wiz-reset');
    var copyRefBtn = document.getElementById('wiz-copy-ref');
    var refCodeEl = document.getElementById('wiz-ref-code');

    var serviceSel = document.getElementById('wiz-service');
    var fullnameIn = document.getElementById('wiz-fullname');
    var cnieIn = document.getElementById('wiz-cnie');
    var emailIn = document.getElementById('wiz-email');
    var citySel = document.getElementById('wiz-city');
    var fileBtn = document.getElementById('wiz-add-file');
    var fileChip = document.getElementById('wiz-file-chip');
    var fileRemove = document.getElementById('wiz-remove-file');
    var fileCount = 1;
    var certifyCb = document.getElementById('wiz-certify');

    function setError(msgFr, msgAr) {
      if (!errorEl) return;
      if (!msgFr) {
        errorEl.hidden = true;
        errorEl.textContent = '';
        return;
      }
      errorEl.hidden = false;
      errorEl.textContent = getLang(root) === 'ar' ? msgAr : msgFr;
    }

    function updateSummary() {
      var svcText = serviceSel && serviceSel.selectedIndex >= 0
        ? serviceSel.options[serviceSel.selectedIndex].textContent
        : '—';
      var cityText = citySel && citySel.selectedIndex >= 0
        ? citySel.options[citySel.selectedIndex].textContent
        : '—';
      var map = {
        'wiz-sum-service': svcText,
        'wiz-sum-name': (fullnameIn && fullnameIn.value.trim()) || '—',
        'wiz-sum-cnie': (cnieIn && cnieIn.value.trim().toUpperCase()) || '—',
        'wiz-sum-email': (emailIn && emailIn.value.trim()) || '—',
        'wiz-sum-city': cityText,
        'wiz-sum-docs': getLang(root) === 'ar'
          ? (fileCount + ' وثائق مرفقة')
          : (fileCount + ' pièce(s) jointe(s)')
      };
      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = map[id];
      });
    }

    function renderStep() {
      root.querySelectorAll('[data-wiz-panel]').forEach(function (panel) {
        panel.hidden = Number(panel.getAttribute('data-wiz-panel')) !== current;
      });

      root.querySelectorAll('[data-wiz-step-ind]').forEach(function (ind) {
        var step = Number(ind.getAttribute('data-wiz-step-ind'));
        var badge = ind.querySelector('[data-wiz-badge]');
        var isActive = step === current;
        var isDone = step < current;

        ind.classList.toggle('border-ma-ocean-blue-700', isActive);
        ind.classList.toggle('bg-ma-ocean-blue-50', isActive);
        ind.classList.toggle('dark:bg-sky-950/30', isActive);
        ind.classList.toggle('border-ma-royal-green-600', isDone);
        ind.classList.toggle('bg-ma-royal-green-50', isDone);
        ind.classList.toggle('dark:bg-emerald-950/30', isDone);
        ind.classList.toggle('border-ma-atlas-slate-200', !isActive && !isDone);
        ind.classList.toggle('dark:border-slate-700', !isActive && !isDone);

        if (badge) {
          badge.classList.toggle('bg-ma-ocean-blue-700', isActive);
          badge.classList.toggle('bg-ma-royal-green-700', isDone);
          badge.classList.toggle('text-white', isActive || isDone);
          badge.classList.toggle('bg-ma-atlas-slate-200', !isActive && !isDone);
          badge.classList.toggle('dark:bg-slate-700', !isActive && !isDone);
          badge.classList.toggle('text-ma-atlas-slate-700', !isActive && !isDone);
          badge.classList.toggle('dark:text-slate-200', !isActive && !isDone);
          badge.textContent = isDone ? '✓' : String(step);
        }
        ind.setAttribute('aria-current', isActive ? 'step' : 'false');
      });

      if (progressBar) {
        progressBar.style.width = String(Math.round((current / total) * 100)) + '%';
      }
      if (prevBtn) prevBtn.hidden = current === 1;
      if (nextBtn) nextBtn.hidden = current === total;
      if (submitBtn) submitBtn.hidden = current !== total;
      setError('', '');
      if (current === total) updateSummary();
    }

    function validateStep() {
      if (current === 1 && serviceSel && !serviceSel.value) {
        setError('Veuillez sélectionner une démarche.', 'يرجى اختيار المسطرة الإدارية.');
        return false;
      }
      if (current === 2) {
        if (!fullnameIn || fullnameIn.value.trim().length < 3) {
          setError('Veuillez saisir votre nom complet.', 'يرجى إدخال الاسم الكامل.');
          return false;
        }
        if (!cnieIn || cnieIn.value.trim().length < 5) {
          setError('Veuillez indiquer un numéro CNIE valide.', 'يرجى إدخال رقم بطاقة وطنية صحيح.');
          return false;
        }
        if (!emailIn || emailIn.value.indexOf('@') === -1) {
          setError('Veuillez saisir une adresse e-mail valide.', 'يرجى إدخال بريد إلكتروني صحيح.');
          return false;
        }
      }
      if (current === 3 && fileCount < 1) {
        setError('Veuillez joindre au moins un justificatif.', 'يرجى إرفاق وثيقة واحدة على الأقل.');
        return false;
      }
      if (current === 4 && certifyCb && !certifyCb.checked) {
        setError('Veuillez attester l’exactitude des informations.', 'يرجى الإقرار بصحة المعلومات المدلى بها.');
        return false;
      }
      return true;
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (current > 1) {
          current -= 1;
          renderStep();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (validateStep() && current < total) {
          current += 1;
          renderStep();
        }
      });
    }

    if (fileBtn) {
      fileBtn.addEventListener('click', function () {
        fileCount = 2;
        if (fileChip) fileChip.hidden = false;
        setError('', '');
        toast(getLang(root) === 'ar' ? 'تمت إضافة وثيقة الإقامة' : 'Justificatif de domicile ajouté', 'success');
      });
    }

    if (fileRemove) {
      fileRemove.addEventListener('click', function () {
        fileCount = 1;
        if (fileChip) fileChip.hidden = true;
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        if (!validateStep()) return;
        var ref = randomRef('DEM');
        if (refCodeEl) refCodeEl.textContent = ref;
        if (formWrap) formWrap.hidden = true;
        if (successWrap) successWrap.hidden = false;
        toast(getLang(root) === 'ar' ? 'تم إرسال الطلب بنجاح' : 'Dossier soumis avec succès', 'success');
      });
    }

    if (copyRefBtn) {
      copyRefBtn.addEventListener('click', function () {
        var ref = refCodeEl ? refCodeEl.textContent : '';
        copyText(ref, getLang(root) === 'ar' ? 'تم نسخ رقم التتبع' : 'Référence copiée');
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        current = 1;
        if (certifyCb) certifyCb.checked = false;
        if (formWrap) formWrap.hidden = false;
        if (successWrap) successWrap.hidden = true;
        renderStep();
      });
    }

    root.addEventListener('tpl:langchange', function () {
      if (current === total) updateSummary();
    });

    renderStep();
  }

  /* ======================================================================= */
  /* 20. PAIEMENT EN LIGNE & REÇU                                            */
  /* ======================================================================= */
  function initPayment() {
    var root = document.getElementById('tpl-payment-root');
    if (!root || root.dataset.dsReady === '1') return;
    root.dataset.dsReady = '1';
    initLangSwitch(root);

    var method = 'card';
    var methodBtns = root.querySelectorAll('[data-pay-method]');
    var panels = root.querySelectorAll('[data-pay-panel]');
    var checkoutWrap = document.getElementById('pay-checkout-wrap');
    var receiptWrap = document.getElementById('pay-receipt');
    var errorEl = document.getElementById('pay-error');
    var payBtn = document.getElementById('pay-submit');
    var resetBtn = document.getElementById('pay-reset');
    var copyBtn = document.getElementById('pay-copy-ref');
    var printBtn = document.getElementById('pay-print');

    var cardNum = document.getElementById('pay-card-num');
    var cardExp = document.getElementById('pay-card-exp');
    var cardCvv = document.getElementById('pay-card-cvv');
    var cardName = document.getElementById('pay-card-name');
    var walletPhone = document.getElementById('pay-wallet-phone');
    var fatouratiCode = document.getElementById('pay-fatourati-code');

    function setError(fr, ar) {
      if (!errorEl) return;
      if (!fr) {
        errorEl.hidden = true;
        errorEl.textContent = '';
        return;
      }
      errorEl.hidden = false;
      errorEl.textContent = getLang(root) === 'ar' ? ar : fr;
    }

    function setMethod(m) {
      method = m;
      methodBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-pay-method') === m;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('border-ma-ocean-blue-700', active);
        btn.classList.toggle('bg-ma-ocean-blue-50', active);
        btn.classList.toggle('dark:bg-sky-950/35', active);
        btn.classList.toggle('text-ma-ocean-blue-700', active);
        btn.classList.toggle('dark:text-sky-300', active);
        btn.classList.toggle('border-ma-atlas-slate-200', !active);
        btn.classList.toggle('dark:border-slate-700', !active);
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-pay-panel') !== m;
      });
      setError('', '');
    }

    methodBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMethod(btn.getAttribute('data-pay-method') || 'card');
      });
    });

    if (cardNum) {
      cardNum.addEventListener('input', function () {
        var digits = cardNum.value.replace(/\D/g, '').slice(0, 16);
        cardNum.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
      });
    }
    if (cardExp) {
      cardExp.addEventListener('input', function () {
        var digits = cardExp.value.replace(/\D/g, '').slice(0, 4);
        cardExp.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
      });
    }
    if (cardCvv) {
      cardCvv.addEventListener('input', function () {
        cardCvv.value = cardCvv.value.replace(/\D/g, '').slice(0, 3);
      });
    }
    if (walletPhone) {
      walletPhone.addEventListener('input', function () {
        walletPhone.value = walletPhone.value.replace(/\D/g, '').slice(0, 9);
      });
    }
    if (fatouratiCode) {
      fatouratiCode.addEventListener('input', function () {
        fatouratiCode.value = fatouratiCode.value.replace(/\D/g, '').slice(0, 8);
      });
    }

    if (payBtn) {
      payBtn.addEventListener('click', function () {
        if (method === 'card') {
          var digits = cardNum ? cardNum.value.replace(/\D/g, '') : '';
          if (digits.length < 16) {
            setError('Saisissez les 16 chiffres de la carte bancaire.', 'أدخل أرقام البطاقة البنكية الـ 16.');
            return;
          }
          if (!cardExp || cardExp.value.length < 5 || !cardCvv || cardCvv.value.length < 3) {
            setError('Vérifiez la date d’expiration et le cryptogramme CVV.', 'تحقق من تاريخ الصلاحية ورمز CVV.');
            return;
          }
          if (!cardName || cardName.value.trim().length < 3) {
            setError('Indiquez le nom du titulaire de la carte.', 'أدخل اسم حامل البطاقة.');
            return;
          }
        } else if (method === 'wallet') {
          if (!walletPhone || walletPhone.value.length < 9) {
            setError('Saisissez un numéro mobile marocain à 9 chiffres.', 'أدخل رقم هاتف مغربي من 9 أرقام.');
            return;
          }
        } else if (method === 'fatourati') {
          if (!fatouratiCode || fatouratiCode.value.length < 6) {
            setError('Saisissez le code créance Fatourati (6 à 8 chiffres).', 'أدخل رمز فواتيرتي (6 إلى 8 أرقام).');
            return;
          }
        }

        setError('', '');
        payBtn.disabled = true;
        var origText = payBtn.textContent;
        payBtn.textContent = getLang(root) === 'ar' ? 'جاري التحقق من الأداء...' : 'Validation en cours…';

        window.setTimeout(function () {
          var ref = randomRef('PAI');
          var refEl = document.getElementById('pay-ref-code');
          var methodEl = document.getElementById('pay-receipt-method');
          var dateEl = document.getElementById('pay-receipt-date');
          var labels = {
            card: getLang(root) === 'ar' ? 'بطاقة بنكية (CMI)' : 'Carte bancaire (CMI)',
            wallet: getLang(root) === 'ar' ? 'محفظة إلكترونية' : 'Portefeuille mobile',
            fatourati: getLang(root) === 'ar' ? 'فواتيرتي (فاتورة)' : 'Code Fatourati'
          };
          if (refEl) refEl.textContent = ref;
          if (methodEl) methodEl.textContent = labels[method] || labels.card;
          if (dateEl) {
            dateEl.textContent = new Date().toLocaleDateString(getLang(root) === 'ar' ? 'ar-MA' : 'fr-FR', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            });
          }
          payBtn.disabled = false;
          payBtn.textContent = origText;
          if (checkoutWrap) checkoutWrap.hidden = true;
          if (receiptWrap) receiptWrap.hidden = false;
          toast(getLang(root) === 'ar' ? 'تم الأداء الإلكتروني بنجاح' : 'Paiement validé avec succès', 'success');
        }, 700);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var refEl = document.getElementById('pay-ref-code');
        copyText(refEl ? refEl.textContent : '', getLang(root) === 'ar' ? 'تم نسخ رقم الوصل' : 'Référence de paiement copiée');
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (checkoutWrap) checkoutWrap.hidden = false;
        if (receiptWrap) receiptWrap.hidden = true;
        setError('', '');
      });
    }

    setMethod('card');
  }

  /* ======================================================================= */
  /* 21. ANNUAIRE DES AGENCES & GUICHETS                                     */
  /* ======================================================================= */
  function initDirectory() {
    var root = document.getElementById('tpl-directory-root');
    if (!root || root.dataset.dsReady === '1') return;
    root.dataset.dsReady = '1';
    initLangSwitch(root);

    var searchIn = document.getElementById('dir-search');
    var citySel = document.getElementById('dir-city');
    var serviceSel = document.getElementById('dir-service');
    var cards = root.querySelectorAll('[data-dir-card]');
    var emptyEl = document.getElementById('dir-empty');
    var countEl = document.getElementById('dir-count');

    var activeCard = cards.length ? cards[0] : null;

    function updateDetail(card) {
      if (!card) return;
      activeCard = card;
      var isAr = getLang(root) === 'ar';
      cards.forEach(function (c) {
        var isSelected = c === card;
        c.classList.toggle('border-ma-ocean-blue-700', isSelected);
        c.classList.toggle('bg-ma-ocean-blue-50/60', isSelected);
        c.classList.toggle('dark:bg-sky-950/30', isSelected);
        c.classList.toggle('border-ma-atlas-slate-200', !isSelected);
        c.classList.toggle('dark:border-slate-700', !isSelected);
        c.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });

      var fields = [
        ['dir-detail-name', isAr ? 'data-name-ar' : 'data-name-fr'],
        ['dir-detail-city', isAr ? 'data-city-ar' : 'data-city-fr'],
        ['dir-detail-address', isAr ? 'data-addr-ar' : 'data-addr-fr'],
        ['dir-detail-hours', isAr ? 'data-hours-ar' : 'data-hours-fr'],
        ['dir-detail-phone', 'data-phone'],
        ['dir-detail-services', isAr ? 'data-svc-label-ar' : 'data-svc-label-fr'],
        ['dir-detail-status', isAr ? 'data-status-ar' : 'data-status-fr']
      ];
      fields.forEach(function (pair) {
        var target = document.getElementById(pair[0]);
        var val = card.getAttribute(pair[1]);
        if (target && val !== null) target.textContent = val;
      });

      var badge = document.getElementById('dir-detail-pin-label');
      if (badge) {
        badge.textContent = card.getAttribute(isAr ? 'data-city-ar' : 'data-city-fr') || '';
      }
    }

    function filterAgencies() {
      var q = searchIn ? searchIn.value.trim().toLowerCase() : '';
      var city = citySel ? citySel.value : 'all';
      var svc = serviceSel ? serviceSel.value : 'all';
      var visible = 0;
      var firstVisible = null;

      cards.forEach(function (card) {
        var cardCity = card.getAttribute('data-city') || '';
        var cardSvcs = card.getAttribute('data-services') || '';
        var haystack = (
          (card.getAttribute('data-name-fr') || '') + ' ' +
          (card.getAttribute('data-name-ar') || '') + ' ' +
          (card.getAttribute('data-addr-fr') || '') + ' ' +
          cardCity
        ).toLowerCase();

        var match = (city === 'all' || cardCity === city) &&
          (svc === 'all' || cardSvcs.indexOf(svc) !== -1) &&
          (!q || haystack.indexOf(q) !== -1);

        card.hidden = !match;
        if (match) {
          visible += 1;
          if (!firstVisible) firstVisible = card;
        }
      });

      if (emptyEl) emptyEl.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
      if (activeCard && activeCard.hidden && firstVisible) {
        updateDetail(firstVisible);
      }
    }

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        updateDetail(card);
      });
    });

    if (searchIn) searchIn.addEventListener('input', filterAgencies);
    if (citySel) citySel.addEventListener('change', filterAgencies);
    if (serviceSel) serviceSel.addEventListener('change', filterAgencies);

    root.addEventListener('tpl:langchange', function () {
      if (activeCard) updateDetail(activeCard);
    });

    if (activeCard) updateDetail(activeCard);
    filterAgencies();
  }

  /* ======================================================================= */
  /* 22. PRISE DE RENDEZ-VOUS                                                */
  /* ======================================================================= */
  function initAppointment() {
    var root = document.getElementById('tpl-appointment-root');
    if (!root || root.dataset.dsReady === '1') return;
    root.dataset.dsReady = '1';
    initLangSwitch(root);

    var dateBtns = root.querySelectorAll('[data-appt-date]');
    var periodBtns = root.querySelectorAll('[data-appt-period]');
    var slotBtns = root.querySelectorAll('[data-appt-slot]');
    var agencySel = document.getElementById('appt-agency');
    var serviceSel = document.getElementById('appt-service');
    var nameIn = document.getElementById('appt-name');
    var phoneIn = document.getElementById('appt-phone');
    var confirmBtn = document.getElementById('appt-confirm');
    var errorEl = document.getElementById('appt-error');
    var formWrap = document.getElementById('appt-form-wrap');
    var receiptWrap = document.getElementById('appt-receipt');
    var resetBtn = document.getElementById('appt-reset');
    var copyBtn = document.getElementById('appt-copy-ref');

    var selectedDateBtn = dateBtns.length ? dateBtns[0] : null;
    var selectedSlotBtn = null;

    function setError(fr, ar) {
      if (!errorEl) return;
      if (!fr) {
        errorEl.hidden = true;
        errorEl.textContent = '';
        return;
      }
      errorEl.hidden = false;
      errorEl.textContent = getLang(root) === 'ar' ? ar : fr;
    }

    function updateSlotVisuals() {
      var isAr = getLang(root) === 'ar';
      slotBtns.forEach(function (btn) {
        var unavailable = btn.disabled;
        var selected = btn === selectedSlotBtn && !unavailable;
        var statusSpan = btn.querySelector('[data-slot-status]');

        btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        btn.classList.toggle('bg-ma-ocean-blue-700', selected);
        btn.classList.toggle('border-ma-ocean-blue-700', selected);
        btn.classList.toggle('text-white', selected);

        if (!unavailable && !selected) {
          btn.classList.remove('bg-ma-ocean-blue-700', 'border-ma-ocean-blue-700', 'text-white');
        }

        if (statusSpan) {
          if (unavailable) {
            statusSpan.textContent = isAr ? 'غير متاح' : 'Indisponible';
          } else if (selected) {
            statusSpan.textContent = isAr ? 'مختار' : 'Sélectionné';
          } else {
            statusSpan.textContent = isAr ? 'متاح' : 'Disponible';
          }
        }
      });
    }

    function selectDate(btn) {
      selectedDateBtn = btn;
      dateBtns.forEach(function (b) {
        var active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('border-ma-ocean-blue-700', active);
        b.classList.toggle('bg-ma-ocean-blue-50', active);
        b.classList.toggle('dark:bg-sky-950/35', active);
        b.classList.toggle('text-ma-ocean-blue-700', active);
        b.classList.toggle('dark:text-sky-300', active);
        b.classList.toggle('border-ma-atlas-slate-200', !active);
        b.classList.toggle('dark:border-slate-700', !active);
      });
    }

    function setPeriod(period) {
      periodBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-appt-period') === period;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-ma-ocean-blue-700', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('border-ma-ocean-blue-700', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('dark:bg-slate-900', !active);
        btn.classList.toggle('border-ma-atlas-slate-200', !active);
        btn.classList.toggle('dark:border-slate-700', !active);
      });
      slotBtns.forEach(function (slot) {
        slot.hidden = period !== 'all' && slot.getAttribute('data-slot-period') !== period;
      });
    }

    dateBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectDate(btn);
      });
    });

    periodBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setPeriod(btn.getAttribute('data-appt-period') || 'all');
      });
    });

    slotBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        selectedSlotBtn = btn;
        updateSlotVisuals();
        setError('', '');
      });
    });

    if (phoneIn) {
      phoneIn.addEventListener('input', function () {
        phoneIn.value = phoneIn.value.replace(/\D/g, '').slice(0, 9);
      });
    }

    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () {
        if (!selectedSlotBtn) {
          setError('Veuillez choisir un créneau horaire disponible.', 'يرجى اختيار موعد زمني متاح.');
          return;
        }
        if (!nameIn || nameIn.value.trim().length < 3) {
          setError('Veuillez renseigner votre nom complet.', 'يرجى إدخال الاسم الكامل.');
          return;
        }
        if (!phoneIn || phoneIn.value.length < 9) {
          setError('Saisissez un numéro de téléphone à 9 chiffres (+212).', 'أدخل رقم هاتف من 9 أرقام (+212).');
          return;
        }
        setError('', '');
        var ref = randomRef('RDV');
        var isAr = getLang(root) === 'ar';
        var refEl = document.getElementById('appt-ref-code');
        var outAgency = document.getElementById('appt-out-agency');
        var outService = document.getElementById('appt-out-service');
        var outSlot = document.getElementById('appt-out-slot');
        var outPhone = document.getElementById('appt-out-phone');

        if (refEl) refEl.textContent = ref;
        if (outAgency && agencySel) outAgency.textContent = agencySel.options[agencySel.selectedIndex].textContent;
        if (outService && serviceSel) outService.textContent = serviceSel.options[serviceSel.selectedIndex].textContent;
        if (outSlot && selectedDateBtn && selectedSlotBtn) {
          var dLabel = selectedDateBtn.getAttribute(isAr ? 'data-date-ar' : 'data-date-fr') || selectedDateBtn.textContent.trim();
          var tLabel = selectedSlotBtn.getAttribute('data-appt-slot') || '';
          outSlot.textContent = dLabel + ' · ' + tLabel;
        }
        if (outPhone) outPhone.textContent = '+212 ' + phoneIn.value;
        if (formWrap) formWrap.hidden = true;
        if (receiptWrap) receiptWrap.hidden = false;
        toast(isAr ? 'تم تأكيد الموعد بنجاح' : 'Rendez-vous confirmé avec succès', 'success');
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var refEl = document.getElementById('appt-ref-code');
        copyText(refEl ? refEl.textContent : '', getLang(root) === 'ar' ? 'تم نسخ رقم الموعد' : 'Code rendez-vous copié');
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (formWrap) formWrap.hidden = false;
        if (receiptWrap) receiptWrap.hidden = true;
        setError('', '');
      });
    }

    root.addEventListener('tpl:langchange', updateSlotVisuals);

    if (selectedDateBtn) selectDate(selectedDateBtn);
    setPeriod('all');
    updateSlotVisuals();
  }

  /* ======================================================================= */
  /* 23. RÉCLAMATION & SATISFACTION USAGER                                   */
  /* ======================================================================= */
  function initFeedback() {
    var root = document.getElementById('tpl-feedback-root');
    if (!root || root.dataset.dsReady === '1') return;
    root.dataset.dsReady = '1';
    initLangSwitch(root);

    var tabBtns = root.querySelectorAll('[data-fb-tab]');
    var panels = root.querySelectorAll('[data-fb-panel]');

    function setTab(tab) {
      tabBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-fb-tab') === tab;
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.classList.toggle('border-ma-ocean-blue-700', active);
        btn.classList.toggle('text-ma-ocean-blue-700', active);
        btn.classList.toggle('dark:text-sky-300', active);
        btn.classList.toggle('border-transparent', !active);
        btn.classList.toggle('text-ma-atlas-slate-500', !active);
        btn.classList.toggle('dark:text-slate-400', !active);
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-fb-panel') !== tab;
      });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTab(btn.getAttribute('data-fb-tab') || 'reclamation');
      });
    });

    /* --- Onglet Réclamation --- */
    var anonCb = document.getElementById('fb-anon');
    var contactWrap = document.getElementById('fb-contact-fields');
    var msgIn = document.getElementById('fb-message');
    var msgCount = document.getElementById('fb-msg-count');
    var recSubmit = document.getElementById('fb-rec-submit');
    var recError = document.getElementById('fb-rec-error');
    var recFormWrap = document.getElementById('fb-rec-form-wrap');
    var recSuccess = document.getElementById('fb-rec-success');
    var recReset = document.getElementById('fb-rec-reset');
    var recRefEl = document.getElementById('fb-rec-ref');
    var recContactIn = document.getElementById('fb-contact-email');

    if (anonCb && contactWrap) {
      anonCb.addEventListener('change', function () {
        contactWrap.hidden = anonCb.checked;
      });
    }

    if (msgIn && msgCount) {
      msgIn.addEventListener('input', function () {
        msgCount.textContent = String(msgIn.value.length) + ' / 500';
      });
    }

    if (recSubmit) {
      recSubmit.addEventListener('click', function () {
        var isAr = getLang(root) === 'ar';
        if (!msgIn || msgIn.value.trim().length < 10) {
          if (recError) {
            recError.hidden = false;
            recError.textContent = isAr
              ? 'يرجى وصف الشكاية بـ 10 أحرف على الأقل.'
              : 'Veuillez décrire votre réclamation (10 caractères minimum).';
          }
          return;
        }
        if ((!anonCb || !anonCb.checked) && recContactIn && recContactIn.value.trim().length < 5) {
          if (recError) {
            recError.hidden = false;
            recError.textContent = isAr
              ? 'يرجى إدخال البريد الإلكتروني أو تفعيل خيار الإرسال المجهول.'
              : 'Renseignez votre e-mail ou cochez l’envoi anonyme.';
          }
          return;
        }
        if (recError) recError.hidden = true;
        if (recRefEl) recRefEl.textContent = randomRef('REC');
        if (recFormWrap) recFormWrap.hidden = true;
        if (recSuccess) recSuccess.hidden = false;
        toast(isAr ? 'تم تسجيل الشكاية بنجاح' : 'Réclamation enregistrée', 'success');
      });
    }

    if (recReset) {
      recReset.addEventListener('click', function () {
        if (recFormWrap) recFormWrap.hidden = false;
        if (recSuccess) recSuccess.hidden = true;
      });
    }

    /* --- Onglet Satisfaction --- */
    var starBtns = root.querySelectorAll('[data-fb-star]');
    var starLabel = document.getElementById('fb-star-label');
    var chipBtns = root.querySelectorAll('[data-fb-chip]');
    var satSubmit = document.getElementById('fb-sat-submit');
    var satFormWrap = document.getElementById('fb-sat-form-wrap');
    var satSuccess = document.getElementById('fb-sat-success');
    var satReset = document.getElementById('fb-sat-reset');
    var rating = 4;

    var ratingLabelsFr = ['', 'Très insatisfait', 'Insatisfait', 'Neutre', 'Satisfait', 'Très satisfait'];
    var ratingLabelsAr = ['', 'غير راضٍ إطلاقاً', 'غير راضٍ', 'محايد', 'راضٍ', 'راضٍ جداً'];

    function renderStars() {
      var isAr = getLang(root) === 'ar';
      starBtns.forEach(function (btn) {
        var val = Number(btn.getAttribute('data-fb-star'));
        var active = val <= rating;
        btn.setAttribute('aria-pressed', val === rating ? 'true' : 'false');
        btn.classList.toggle('bg-ma-sahara-gold-500', active);
        btn.classList.toggle('border-ma-sahara-gold-500', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('dark:bg-slate-900', !active);
        btn.classList.toggle('border-ma-atlas-slate-300', !active);
        btn.classList.toggle('dark:border-slate-700', !active);
        btn.classList.toggle('text-ma-atlas-slate-400', !active);
      });
      if (starLabel) {
        starLabel.textContent = rating + ' / 5 · ' + (isAr ? ratingLabelsAr[rating] : ratingLabelsFr[rating]);
      }
    }

    starBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        rating = Number(btn.getAttribute('data-fb-star')) || 1;
        renderStars();
      });
    });

    chipBtns.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var active = chip.getAttribute('aria-pressed') === 'true';
        chip.setAttribute('aria-pressed', active ? 'false' : 'true');
        chip.classList.toggle('bg-ma-royal-green-700', !active);
        chip.classList.toggle('border-ma-royal-green-700', !active);
        chip.classList.toggle('text-white', !active);
        chip.classList.toggle('bg-white', active);
        chip.classList.toggle('dark:bg-slate-900', active);
        chip.classList.toggle('border-ma-atlas-slate-300', active);
        chip.classList.toggle('dark:border-slate-700', active);
      });
    });

    if (satSubmit) {
      satSubmit.addEventListener('click', function () {
        if (satFormWrap) satFormWrap.hidden = true;
        if (satSuccess) satSuccess.hidden = false;
        toast(getLang(root) === 'ar' ? 'شكراً على تقييمكم' : 'Merci pour votre évaluation', 'success');
      });
    }

    if (satReset) {
      satReset.addEventListener('click', function () {
        if (satFormWrap) satFormWrap.hidden = false;
        if (satSuccess) satSuccess.hidden = true;
      });
    }

    root.addEventListener('tpl:langchange', renderStars);

    setTab('reclamation');
    renderStars();
  }

  function boot() {
    initDashboard();
    initWizard();
    initPayment();
    initDirectory();
    initAppointment();
    initFeedback();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
