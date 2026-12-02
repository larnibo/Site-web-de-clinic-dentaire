/**
 * Clinique Dentaire Sourire - Main JavaScript
 * Handles:
 * 1. Multilingual translation & RTL switching (French, English, Arabic)
 * 2. Mobile navigation menu toggle
 * 3. Appointment contact form submission to Netlify Function
 * 4. Active page highlighting
 */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Language Management & RTL switching
  // -------------------------------------------------------------------------
  const SUPPORTED_LANGS = ['fr', 'en', 'ar'];
  const DEFAULT_LANG = 'fr';

  function getCurrentLang() {
    const saved = localStorage.getItem('cds_lang');
    return SUPPORTED_LANGS.includes(saved) ? saved : DEFAULT_LANG;
  }

  function applyTranslationsTo(rootEl, lang) {
    if (!rootEl || !window.getTranslation) return;

    rootEl.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = window.getTranslation(key, lang);
      if (text) {
        // Preserve child elements (such as SVG icons) if any exist
        if (el.children.length === 0) {
          el.textContent = text;
        } else {
          const textNode = Array.from(el.childNodes).find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0);
          if (textNode) {
            textNode.textContent = text + ' ';
          }
        }
      }
    });

    rootEl.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const ph = window.getTranslation(key, lang);
      if (ph) {
        el.placeholder = ph;
      }
    });
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
    localStorage.setItem('cds_lang', lang);

    const html = document.documentElement;
    html.lang = lang;
    html.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    // Update all elements with data-i18n and data-i18n-placeholder
    applyTranslationsTo(document, lang);

    // Update language button text
    const langBtnText = document.getElementById('currentLangText');
    if (langBtnText) {
      const labels = { fr: 'FR', en: 'EN', ar: 'العربية' };
      langBtnText.textContent = labels[lang] || 'FR';
    }

    // Highlight active option in dropdown
    document.querySelectorAll('.lang-option').forEach(opt => {
      if (opt.getAttribute('data-lang') === lang) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });

    // Notify any listeners (like the chatbot)
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
  }

  // -------------------------------------------------------------------------
  // 2. Initialize Language Switcher Dropdown
  // -------------------------------------------------------------------------
  function setupLangDropdown() {
    const btn = document.getElementById('langSelectBtn');
    const dropdown = document.getElementById('langDropdown');

    if (!btn || !dropdown) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    document.querySelectorAll('.lang-option').forEach(option => {
      option.addEventListener('click', function (e) {
        e.preventDefault();
        const selectedLang = this.getAttribute('data-lang');
        setLanguage(selectedLang);
        dropdown.classList.remove('open');
      });
    });

    document.addEventListener('click', function () {
      dropdown.classList.remove('open');
    });
  }

  // -------------------------------------------------------------------------
  // 3. Mobile Navigation Menu Toggle
  // -------------------------------------------------------------------------
  function setupMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking any nav link
    menu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // -------------------------------------------------------------------------
  // 4. Highlight Active Navigation Item
  // -------------------------------------------------------------------------
  function setupActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // -------------------------------------------------------------------------
  // 5. Contact / Appointment Form Submission
  // -------------------------------------------------------------------------
  function setupAppointmentForm() {
    const form = document.getElementById('appointmentForm');
    const statusBox = document.getElementById('formStatus');

    if (!form || !statusBox) return;

    // Prevent picking dates in the past
    if (form.dateTime) {
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      form.dateTime.min = now.toISOString().slice(0, 16);
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const lang = getCurrentLang();
      const submitBtn = form.querySelector('button[type="submit"]');

      // Extract form fields
      const formData = {
        fullName: form.fullName ? form.fullName.value.trim() : '',
        phone: form.phone ? form.phone.value.trim() : '',
        email: form.email ? form.email.value.trim() : '',
        service: form.service ? form.service.value : '',
        dateTime: form.dateTime ? form.dateTime.value : '',
        message: form.message ? form.message.value.trim() : '',
        source: 'contact_form',
        submittedAt: new Date().toISOString()
      };

      // Basic client validation
      if (!formData.fullName || !formData.phone || !formData.service || !formData.dateTime) {
        statusBox.className = 'form-status form-status--error';
        statusBox.textContent = (lang === 'ar')
          ? 'يرجى ملء جميع الحقول المطلوبة الإجبارية (*).'
          : (lang === 'en')
            ? 'Please fill in all required fields marked with *.'
            : 'Veuillez remplir tous les champs obligatoires (*).';
        return;
      }

      const phoneDigits = formData.phone.replace(/\D/g, '');
      if (phoneDigits.length < 6) {
        statusBox.className = 'form-status form-status--error';
        statusBox.textContent = window.getTranslation
          ? window.getTranslation('contact.err_invalid_phone', lang)
          : 'Veuillez saisir un numéro de téléphone valide.';
        return;
      }

      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        statusBox.className = 'form-status form-status--error';
        statusBox.textContent = window.getTranslation
          ? window.getTranslation('contact.err_invalid_email', lang)
          : 'Veuillez saisir une adresse email valide.';
        return;
      }

      // Show sending state
      statusBox.className = 'form-status form-status--loading';
      statusBox.textContent = window.getTranslation ? window.getTranslation('contact.status_sending', lang) : 'Envoi en cours...';
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch('/.netlify/functions/appointment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok && result.success !== false) {
          statusBox.className = 'form-status form-status--success';
          statusBox.textContent = window.getTranslation
            ? window.getTranslation('contact.status_success', lang)
            : 'Demande reçue avec succès !';
          form.reset();
        } else {
          throw new Error(result.error || 'Request failed');
        }
      } catch (err) {
        console.error('Error submitting appointment:', err);
        statusBox.className = 'form-status form-status--error';
        statusBox.textContent = window.getTranslation
          ? window.getTranslation('contact.status_error', lang)
          : 'Désolé, une erreur est survenue. Veuillez nous appeler au +216 71 860 000.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // -------------------------------------------------------------------------
  // On DOM Ready
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    const initialLang = getCurrentLang();
    setLanguage(initialLang);
    setupLangDropdown();
    setupMobileMenu();
    setupActiveNav();
    setupAppointmentForm();
  });

  // Expose helpers globally if needed
  window.setAppLanguage = setLanguage;
  window.getAppLanguage = getCurrentLang;
  window.applyTranslationsTo = applyTranslationsTo;
})();

