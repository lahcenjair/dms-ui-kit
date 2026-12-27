/**
 * Interactions pour le gabarit 17. Connexion & création de compte (DSM v2.1)
 * - Bascule Connexion / Création de compte / Mot de passe oublié / OTP
 * - Choix identifiant : E-mail ou Téléphone (+212 chiffres uniquement) avec étape OTP 6 chiffres
 * - Toggle visibilité mot de passe & indicateur de robustesse
 * - Support bilingue FR (LTR) / AR (RTL)
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('auth-demo-root');
    if (!root) return;

    var views = {
      login: document.getElementById('auth-view-login'),
      register: document.getElementById('auth-view-register'),
      otp: document.getElementById('auth-view-otp'),
      forgot: document.getElementById('auth-view-forgot'),
      success: document.getElementById('auth-view-success')
    };

    var currentLang = 'fr';
    var loginMethod = 'email';
    var registerMethod = 'email';
    var otpOrigin = 'login';
    var otpTimerId = null;
    var otpRemaining = 60;
    var lastPhoneFormatted = '+212 6 12 34 56 78';

    function toast(msg, type) {
      if (typeof window.showToast === 'function') {
        window.showToast(msg, type || 'info');
      }
    }

    function showView(name) {
      Object.keys(views).forEach(function (k) {
        if (!views[k]) return;
        views[k].classList.toggle('hidden', k !== name);
      });
      if (name === 'otp') {
        startOtpTimer();
        var first = root.querySelector('.auth-otp-digit');
        if (first) setTimeout(function () { first.focus(); }, 60);
      } else {
        stopOtpTimer();
      }
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    function setAlert(el, msg, kind) {
      if (!el) return;
      if (!msg) {
        el.classList.add('hidden');
        el.textContent = '';
        return;
      }
      var cls = kind === 'success'
        ? 'rounded-lg border border-ma-royal-green-200 dark:border-emerald-800 bg-ma-royal-green-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-medium text-ma-royal-green-800 dark:text-emerald-300'
        : 'rounded-lg border border-ma-heritage-red-200 dark:border-red-800 bg-ma-heritage-red-50 dark:bg-red-950/40 px-3 py-2 text-xs font-medium text-ma-heritage-red-700 dark:text-red-300';
      el.className = cls;
      el.textContent = msg;
      el.classList.remove('hidden');
    }

    // Bascule FR / AR (RTL)
    var langBtns = root.querySelectorAll('[data-auth-lang]');
    function applyLang(lang) {
      currentLang = lang === 'ar' ? 'ar' : 'fr';
      root.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
      root.setAttribute('lang', currentLang);
      langBtns.forEach(function (btn) {
        var on = btn.getAttribute('data-auth-lang') === currentLang;
        btn.setAttribute('aria-pressed', String(on));
        btn.className = on
          ? 'px-2.5 py-1 rounded-md text-[11px] font-bold bg-ma-ocean-blue-700 text-white transition'
          : 'px-2.5 py-1 rounded-md text-[11px] font-semibold text-ma-atlas-slate-600 dark:text-slate-300 hover:bg-ma-atlas-slate-100 dark:hover:bg-slate-800 transition';
      });
      root.querySelectorAll('[data-fr]').forEach(function (el) {
        var text = currentLang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-fr');
        if (text !== null) el.textContent = text;
      });
      root.querySelectorAll('[data-fr-placeholder]').forEach(function (el) {
        var ph = currentLang === 'ar' ? el.getAttribute('data-ar-placeholder') : el.getAttribute('data-fr-placeholder');
        if (ph !== null) el.setAttribute('placeholder', ph);
      });
    }
    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-auth-lang'));
      });
    });

    // Navigation entre vues
    root.querySelectorAll('[data-auth-goto]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        var target = el.getAttribute('data-auth-goto');
        if (target && views[target]) {
          showView(target);
        }
      });
    });

    // Filtrage strict chiffres pour les champs téléphone +212
    root.querySelectorAll('[data-phone-only]').forEach(function (input) {
      input.addEventListener('input', function () {
        var digits = input.value.replace(/\D/g, '').slice(0, 9);
        input.value = digits;
      });
    });

    // Format CNIE (lettres majuscules + chiffres)
    root.querySelectorAll('[data-cnie-input]').forEach(function (input) {
      input.addEventListener('input', function () {
        input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
      });
    });

    // Toggle visibilité mot de passe
    root.querySelectorAll('[data-toggle-pwd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-toggle-pwd');
        var input = document.getElementById(id);
        if (!input) return;
        var isPwd = input.type === 'password';
        input.type = isPwd ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(isPwd));
        btn.setAttribute('aria-label', isPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
        var icon = btn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', isPwd ? 'eye-off' : 'eye');
          if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
          }
        }
      });
    });

    // Onglets E-mail / Téléphone (Connexion)
    function setLoginMethod(method) {
      loginMethod = method === 'phone' ? 'phone' : 'email';
      var emailPanel = document.getElementById('auth-login-email-panel');
      var phonePanel = document.getElementById('auth-login-phone-panel');
      if (emailPanel) emailPanel.classList.toggle('hidden', loginMethod !== 'email');
      if (phonePanel) phonePanel.classList.toggle('hidden', loginMethod !== 'phone');
      root.querySelectorAll('[data-login-method]').forEach(function (tab) {
        var on = tab.getAttribute('data-login-method') === loginMethod;
        tab.setAttribute('aria-selected', String(on));
        tab.className = on
          ? 'flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-ma-ocean-blue-700 dark:text-sky-400 shadow-sm transition'
          : 'flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-ma-atlas-slate-600 dark:text-slate-400 hover:text-ma-atlas-slate-900 dark:hover:text-white transition';
      });
      setAlert(document.getElementById('auth-login-alert'), '');
    }
    root.querySelectorAll('[data-login-method]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        setLoginMethod(tab.getAttribute('data-login-method'));
      });
    });

    // Onglets E-mail / Téléphone (Inscription)
    function setRegisterMethod(method) {
      registerMethod = method === 'phone' ? 'phone' : 'email';
      var emailField = document.getElementById('auth-reg-email-group');
      var phoneField = document.getElementById('auth-reg-phone-group');
      if (emailField) emailField.classList.toggle('hidden', registerMethod !== 'email');
      if (phoneField) phoneField.classList.toggle('hidden', registerMethod !== 'phone');
      root.querySelectorAll('[data-register-method]').forEach(function (tab) {
        var on = tab.getAttribute('data-register-method') === registerMethod;
        tab.setAttribute('aria-selected', String(on));
        tab.className = on
          ? 'flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-ma-ocean-blue-700 dark:text-sky-400 shadow-sm transition'
          : 'flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-ma-atlas-slate-600 dark:text-slate-400 hover:text-ma-atlas-slate-900 dark:hover:text-white transition';
      });
    }
    root.querySelectorAll('[data-register-method]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        setRegisterMethod(tab.getAttribute('data-register-method'));
      });
    });

    // Indicateur de robustesse du mot de passe (Inscription)
    var regPwd = document.getElementById('auth-reg-password');
    var pwdBars = root.querySelectorAll('.auth-pwd-bar');
    var pwdLabel = document.getElementById('auth-pwd-strength-label');
    if (regPwd) {
      regPwd.addEventListener('input', function () {
        var v = regPwd.value || '';
        var score = 0;
        if (v.length >= 8) score++;
        if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
        if (/\d/.test(v)) score++;
        if (/[^A-Za-z0-9]/.test(v)) score++;
        var colors = ['bg-ma-atlas-slate-200 dark:bg-slate-700', 'bg-ma-heritage-red-600', 'bg-amber-500', 'bg-sky-500', 'bg-emerald-600'];
        var labelsFr = ['Saisissez au moins 8 caractères', 'Faible', 'Moyen', 'Bon', 'Excellent'];
        var labelsAr = ['أدخل 8 أحرف على الأقل', 'ضعيف', 'متوسط', 'جيد', 'ممتاز'];
        pwdBars.forEach(function (bar, idx) {
          bar.className = 'auth-pwd-bar h-1.5 flex-1 rounded-full transition-colors ' + (idx < score ? colors[score] : colors[0]);
        });
        if (pwdLabel) {
          pwdLabel.textContent = currentLang === 'ar' ? labelsAr[score] : labelsFr[score];
        }
      });
    }

    // Affichage état authentifié
    function showSuccess(methodLabel, identifier, citizenName) {
      var methodEl = document.getElementById('auth-success-method');
      var idEl = document.getElementById('auth-success-id');
      var nameEl = document.getElementById('auth-success-name');
      if (methodEl) methodEl.textContent = methodLabel;
      if (idEl) idEl.textContent = identifier;
      if (nameEl) nameEl.textContent = citizenName || (currentLang === 'ar' ? 'أمين بناني' : 'Amine Bennani');
      showView('success');
      toast(currentLang === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Authentification réussie', 'success');
    }

    // Soumission Connexion
    var loginForm = document.getElementById('auth-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var alertEl = document.getElementById('auth-login-alert');
        if (loginMethod === 'email') {
          var email = (document.getElementById('auth-login-email').value || '').trim();
          var pwd = document.getElementById('auth-login-password').value || '';
          if (!email || email.indexOf('@') === -1) {
            setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Veuillez saisir une adresse e-mail valide.', 'error');
            return;
          }
          if (pwd.length < 4) {
            setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال كلمة المرور.' : 'Veuillez saisir votre mot de passe.', 'error');
            return;
          }
          setAlert(alertEl, '');
          showSuccess(currentLang === 'ar' ? 'البريد الإلكتروني وكلمة المرور' : 'E-mail & mot de passe', email);
        } else {
          var digits = (document.getElementById('auth-login-phone').value || '').replace(/\D/g, '');
          if (digits.length < 9) {
            setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال رقم هاتف مغربي مكون من 9 أرقام.' : 'Veuillez saisir un numéro marocain valide (9 chiffres après +212).', 'error');
            return;
          }
          setAlert(alertEl, '');
          otpOrigin = 'login';
          lastPhoneFormatted = '+212 ' + digits.replace(/(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
          var targetEl = document.getElementById('auth-otp-target');
          if (targetEl) targetEl.textContent = lastPhoneFormatted;
          clearOtpInputs();
          showView('otp');
          toast(currentLang === 'ar' ? 'تم إرسال رمز التحقق (123456 للتجربة)' : 'Code SMS envoyé (123456 pour la démo)', 'info');
        }
      });
    }

    // Soumission Inscription
    var regForm = document.getElementById('auth-register-form');
    if (regForm) {
      regForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var alertEl = document.getElementById('auth-register-alert');
        var name = (document.getElementById('auth-reg-name').value || '').trim();
        var pwd = (document.getElementById('auth-reg-password').value || '');
        var consent = document.getElementById('auth-reg-consent').checked;
        if (name.length < 3) {
          setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Veuillez renseigner votre nom complet.', 'error');
          return;
        }
        if (registerMethod === 'email') {
          var email = (document.getElementById('auth-reg-email').value || '').trim();
          if (!email || email.indexOf('@') === -1) {
            setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Veuillez saisir une adresse e-mail valide.', 'error');
            return;
          }
        } else {
          var digits = (document.getElementById('auth-reg-phone').value || '').replace(/\D/g, '');
          if (digits.length < 9) {
            setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Veuillez saisir un numéro de téléphone valide (9 chiffres).', 'error');
            return;
          }
          lastPhoneFormatted = '+212 ' + digits.replace(/(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
        }
        if (pwd.length < 8) {
          setAlert(alertEl, currentLang === 'ar' ? 'كلمة المرور يجب أن تحتوي على 8 أحرف على الأقل.' : 'Le mot de passe doit comporter au moins 8 caractères.', 'error');
          return;
        }
        if (!consent) {
          setAlert(alertEl, currentLang === 'ar' ? 'يجب الموافقة على شروط حماية المعطيات الشخصية.' : 'Veuillez accepter les conditions relatives à la loi 09-08.', 'error');
          return;
        }
        setAlert(alertEl, '');
        if (registerMethod === 'phone') {
          otpOrigin = 'register';
          var targetEl = document.getElementById('auth-otp-target');
          if (targetEl) targetEl.textContent = lastPhoneFormatted;
          clearOtpInputs();
          showView('otp');
          toast(currentLang === 'ar' ? 'تم إرسال رمز التحقق (123456 للتجربة)' : 'Code SMS envoyé pour activer le compte (123456)', 'info');
        } else {
          showSuccess(
            currentLang === 'ar' ? 'إنشاء حساب جديد' : 'Compte créé (E-mail)',
            (document.getElementById('auth-reg-email').value || '').trim(),
            name
          );
        }
      });
    }

    // Soumission Mot de passe oublié
    var forgotForm = document.getElementById('auth-forgot-form');
    if (forgotForm) {
      forgotForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var alertEl = document.getElementById('auth-forgot-alert');
        var val = (document.getElementById('auth-forgot-input').value || '').trim();
        if (!val) {
          setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال البريد الإلكتروني أو رقم الهاتف.' : 'Veuillez saisir votre e-mail ou numéro de téléphone.', 'error');
          return;
        }
        setAlert(
          alertEl,
          currentLang === 'ar'
            ? 'تم إرسال تعليمات إعادة التعيين إلى ' + val + '.'
            : 'Un lien ou code de réinitialisation vient d’être envoyé à ' + val + '.',
          'success'
        );
        toast(currentLang === 'ar' ? 'تم إرسال طلب إعادة التعيين' : 'Instructions envoyées', 'success');
      });
    }

    // OTP 6 chiffres
    var otpInputs = Array.prototype.slice.call(root.querySelectorAll('.auth-otp-digit'));
    function clearOtpInputs() {
      otpInputs.forEach(function (inp) { inp.value = ''; });
      setAlert(document.getElementById('auth-otp-alert'), '');
    }
    otpInputs.forEach(function (inp, idx) {
      inp.addEventListener('input', function () {
        var digit = inp.value.replace(/\D/g, '').slice(0, 1);
        inp.value = digit;
        if (digit && idx < otpInputs.length - 1) {
          otpInputs[idx + 1].focus();
        }
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && idx > 0) {
          otpInputs[idx - 1].focus();
        }
      });
      inp.addEventListener('paste', function (e) {
        e.preventDefault();
        var txt = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
        txt.split('').forEach(function (ch, i) {
          if (otpInputs[i]) otpInputs[i].value = ch;
        });
        var nextIdx = Math.min(txt.length, otpInputs.length - 1);
        if (otpInputs[nextIdx]) otpInputs[nextIdx].focus();
      });
    });

    function startOtpTimer() {
      stopOtpTimer();
      otpRemaining = 60;
      var btn = document.getElementById('auth-otp-resend');
      var countEl = document.getElementById('auth-otp-timer');
      if (btn) btn.disabled = true;
      function tick() {
        if (countEl) countEl.textContent = otpRemaining + 's';
        if (otpRemaining <= 0) {
          stopOtpTimer();
          if (btn) btn.disabled = false;
          if (countEl) countEl.textContent = currentLang === 'ar' ? 'متاح الآن' : 'disponible';
        } else {
          otpRemaining--;
        }
      }
      tick();
      otpTimerId = setInterval(tick, 1000);
    }
    function stopOtpTimer() {
      if (otpTimerId) {
        clearInterval(otpTimerId);
        otpTimerId = null;
      }
    }

    var resendBtn = document.getElementById('auth-otp-resend');
    if (resendBtn) {
      resendBtn.addEventListener('click', function () {
        clearOtpInputs();
        startOtpTimer();
        toast(currentLang === 'ar' ? 'تم إعادة إرسال الرمز (123456)' : 'Nouveau code SMS envoyé (123456)', 'info');
      });
    }

    var otpForm = document.getElementById('auth-otp-form');
    if (otpForm) {
      otpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var code = otpInputs.map(function (i) { return i.value; }).join('');
        var alertEl = document.getElementById('auth-otp-alert');
        if (code.length < 6) {
          setAlert(alertEl, currentLang === 'ar' ? 'يرجى إدخال الرمز المكون من 6 أرقام.' : 'Veuillez saisir les 6 chiffres du code SMS.', 'error');
          return;
        }
        setAlert(alertEl, '');
        showSuccess(
          otpOrigin === 'register'
            ? (currentLang === 'ar' ? 'تأكيد الهاتف (إنشاء حساب)' : 'Compte activé par OTP SMS')
            : (currentLang === 'ar' ? 'الهاتف + رمز OTP' : 'Téléphone (+212) + code OTP'),
          lastPhoneFormatted
        );
      });
    }

    // Déconnexion / reset
    var resetBtn = document.getElementById('auth-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        clearOtpInputs();
        setLoginMethod('email');
        showView('login');
      });
    }

    // Initialisation par défaut
    setLoginMethod('email');
    setRegisterMethod('email');
    applyLang('fr');
  });
})();
