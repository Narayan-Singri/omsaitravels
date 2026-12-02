/* ==========================================================================
   Main Application Script — Shree Om Sai Tours & Travels
   Mobile nav, dynamic WhatsApp reason links, promo popups, and enquiry form.
   ========================================================================== */

(function () {
  'use strict';

  var config = window.SITE_CONFIG || {};
  var contact = config.contact || {};

  function getWaUrl(reason) {
    if (typeof config.buildWhatsAppUrl === 'function') {
      return config.buildWhatsAppUrl(reason);
    }
    var num = contact.whatsappNumber || '919167083282';
    var msg = 'Hii Omsai Travels, Laxman I want to inquiry about ' + (reason || 'bus rental and tour packages');
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
  }

  /* ------------------------------------------------------------------------
     1. Wire Context-Aware WhatsApp Links ([data-wa-reason])
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-wa-reason]').forEach(function (el) {
    var reason = el.getAttribute('data-wa-reason');
    el.setAttribute('href', getWaUrl(reason));
  });

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var navToggle = document.getElementById('nav-toggle');
  var navMobile = document.getElementById('nav-mobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMobile.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMobile.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Time-Aware Promo Popups (one at a time, session-scoped)
     ------------------------------------------------------------------------ */
  var modal = document.getElementById('promo-modal');
  var promoBadge = document.getElementById('promo-badge');
  var promoTitle = document.getElementById('promo-title');
  var promoDates = document.getElementById('promo-dates');
  var promoHook = document.getElementById('promo-hook');
  var promoCall = document.getElementById('promo-call');
  var promoWa = document.getElementById('promo-wa');
  var promoClose = document.getElementById('promo-close');

  var popups = (config.promoPopups || []).slice().sort(function (a, b) {
    return (a.priority || 99) - (b.priority || 99);
  });

  var activePopup = null;
  var popupShownThisPage = false;

  function getNextEligiblePopup() {
    for (var i = 0; i < popups.length; i++) {
      var key = 'sostt_popup_dismissed_' + popups[i].id;
      try {
        if (!sessionStorage.getItem(key)) {
          return popups[i];
        }
      } catch (e) {
        return popups[i];
      }
    }
    return null;
  }

  function showPromoPopup() {
    if (popupShownThisPage || !modal) return;
    var next = getNextEligiblePopup();
    if (!next) return;

    activePopup = next;
    popupShownThisPage = true;

    if (promoBadge) promoBadge.textContent = next.badge;
    if (promoTitle) promoTitle.textContent = next.title;
    if (promoDates) promoDates.textContent = next.dates;
    if (promoHook) promoHook.textContent = next.hook;
    if (promoCall && contact.phonePrimary) {
      promoCall.href = 'tel:' + contact.phonePrimary;
    }
    if (promoWa) {
      promoWa.href = getWaUrl(next.waReason);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (promoClose) promoClose.focus();
  }

  function closePromoPopup() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (activePopup) {
      try {
        sessionStorage.setItem('sostt_popup_dismissed_' + activePopup.id, '1');
      } catch (e) {}
    }
  }

  if (promoClose) {
    promoClose.addEventListener('click', closePromoPopup);
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closePromoPopup();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closePromoPopup();
    }
  });

  if (popups.length > 0 && modal) {
    var timer = window.setTimeout(showPromoPopup, 3500);
    var onScrollTrigger = function () {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && (window.scrollY / docHeight) >= 0.35) {
        window.clearTimeout(timer);
        showPromoPopup();
        window.removeEventListener('scroll', onScrollTrigger);
      }
    };
    window.addEventListener('scroll', onScrollTrigger, { passive: true });
  }

  /* ------------------------------------------------------------------------
     4. Contact / Enquiry Form (Client-Side Validation, No Booking Implied)
     ------------------------------------------------------------------------ */
  var form = document.getElementById('enquiry-form');
  var statusBox = document.getElementById('form-status');

  function setError(id, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameInput = document.getElementById('enq-name');
      var phoneInput = document.getElementById('enq-phone');
      var interestInput = document.getElementById('enq-interest');
      var datesInput = document.getElementById('enq-dates');

      var name = nameInput ? nameInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
      var interest = interestInput ? interestInput.value.trim() : '';
      var dates = datesInput ? datesInput.value.trim() : '';

      var valid = true;
      setError('err-name', '');
      setError('err-phone', '');
      setError('err-interest', '');

      if (name.length < 2) {
        setError('err-name', 'Please enter your full name.');
        valid = false;
      }
      if (!/^[6-9]\d{9}$/.test(phone)) {
        setError('err-phone', 'Please enter a valid 10-digit Indian mobile number.');
        valid = false;
      }
      if (!interest) {
        setError('err-interest', 'Please select a service or tour package.');
        valid = false;
      }

      if (!valid) return;

      var waReason = interest + (dates ? ' (Dates: ' + dates + ')' : '') + ' — Name: ' + name + ', Phone: ' + phone;
      var waUrl = getWaUrl(waReason);

      if (statusBox) {
        statusBox.hidden = false;
        while (statusBox.firstChild) {
          statusBox.removeChild(statusBox.firstChild);
        }
        var msgP = document.createElement('p');
        msgP.style.marginBottom = '0.5rem';
        msgP.textContent = 'Thank you, ' + name + '. We have noted your enquiry and will call you back shortly on ' + phone + '.';
        statusBox.appendChild(msgP);

        var waLink = document.createElement('a');
        waLink.href = waUrl;
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.className = 'btn btn-primary btn-sm';
        waLink.textContent = 'Send This Enquiry on WhatsApp Now';
        statusBox.appendChild(waLink);
      }

      form.reset();
    });
  }
})();
