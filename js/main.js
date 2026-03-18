/**
 * Green Tech Hub — Main JavaScript
 * Version: 1.0.0
 *
 * Features:
 *  - GTH-02: Contact form validation (required fields, email, Vietnamese phone)
 *  - Smooth scroll for nav links
 *  - Navbar scroll effect
 *  - Intersection Observer card animations
 */

'use strict';

/* ============================================================
   GTH-02: Form contact validation
   Validates: required fields, email format (RFC compliant regex),
   phone format (Vietnamese: 0[0-9]{9} or +84...)
============================================================ */

/**
 * Email validation — RFC-compliant basic regex.
 * @param {string} value
 * @returns {boolean}
 */
function isValidEmail(value) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value.trim());
}

/**
 * Vietnamese phone validation.
 * Accepts: 0xxxxxxxxx (10 digits) or +84xxxxxxxxx (11-12 chars)
 * @param {string} value
 * @returns {boolean}
 */
function isValidPhone(value) {
  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
  return phoneRegex.test(value.trim().replace(/\s/g, ''));
}

/**
 * Apply valid/invalid styling to an input element.
 * Supports Unicode/Vietnamese characters — no character restriction.
 * @param {HTMLElement} input
 * @param {boolean} isValid
 * @param {string} errorMsg
 */
function setFieldState(input, isValid, errorMsg) {
  const errorEl = document.getElementById(input.id + 'Error');

  input.classList.remove('is-valid', 'is-invalid');

  if (isValid) {
    input.classList.add('is-valid');
    if (errorEl) errorEl.textContent = '';
  } else {
    input.classList.add('is-invalid');
    if (errorEl) errorEl.textContent = errorMsg || '';
  }
}

/**
 * Validate a single field.
 * Returns { valid: boolean, message: string }
 * @param {HTMLElement} field
 * @returns {{ valid: boolean, message: string }}
 */
function validateField(field) {
  const value = field.value.trim();
  const id = field.id;

  // Full name
  if (id === 'fullName') {
    if (!value) {
      return { valid: false, message: 'Vui lòng nhập họ và tên.' };
    }
    if (value.length < 2) {
      return { valid: false, message: 'Họ và tên phải có ít nhất 2 ký tự.' };
    }
    return { valid: true, message: '' };
  }

  // Email
  if (id === 'email') {
    if (!value) {
      return { valid: false, message: 'Vui lòng nhập địa chỉ email.' };
    }
    if (!isValidEmail(value)) {
      return { valid: false, message: 'Địa chỉ email không hợp lệ (ví dụ: name@domain.com).' };
    }
    return { valid: true, message: '' };
  }

  // Phone (optional — only validate if not empty)
  if (id === 'phone') {
    if (!value) {
      // Optional field: clear validation states
      field.classList.remove('is-valid', 'is-invalid');
      const errEl = document.getElementById('phoneError');
      if (errEl) errEl.textContent = '';
      return { valid: true, message: '' };
    }
    if (!isValidPhone(value)) {
      return {
        valid: false,
        message: 'Số điện thoại không hợp lệ (ví dụ: 0912345678 hoặc +84912345678).'
      };
    }
    return { valid: true, message: '' };
  }

  // Message / Textarea
  if (id === 'message') {
    if (!value) {
      return { valid: false, message: 'Vui lòng nhập lời nhắn.' };
    }
    if (value.length < 10) {
      return { valid: false, message: 'Lời nhắn phải có ít nhất 10 ký tự.' };
    }
    return { valid: true, message: '' };
  }

  // Default: valid
  return { valid: true, message: '' };
}

/**
 * Validate all required form fields.
 * Returns true only if all required fields are valid.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function validateAllFields(form) {
  const fields = form.querySelectorAll('.gth-input');
  let allValid = true;

  fields.forEach(function (field) {
    const result = validateField(field);

    // Skip applying state for optional empty phone
    if (field.id === 'phone' && field.value.trim() === '') {
      field.classList.remove('is-valid', 'is-invalid');
      return;
    }

    setFieldState(field, result.valid, result.message);
    if (!result.valid) allValid = false;
  });

  return allValid;
}

/* ============================================================
   FORM: Real-time validation on blur
============================================================ */
function initFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const inputs = form.querySelectorAll('.gth-input');

  // Real-time validation on blur (when user leaves a field)
  inputs.forEach(function (input) {
    input.addEventListener('blur', function () {
      const result = validateField(this);

      // Don't show green checkmark on untouched optional phone
      if (this.id === 'phone' && this.value.trim() === '') {
        this.classList.remove('is-valid', 'is-invalid');
        const errEl = document.getElementById('phoneError');
        if (errEl) errEl.textContent = '';
        return;
      }

      setFieldState(this, result.valid, result.message);
    });

    // Clear error on input (re-validate on change)
    input.addEventListener('input', function () {
      // Only live re-validate if already marked invalid
      if (this.classList.contains('is-invalid')) {
        const result = validateField(this);

        if (this.id === 'phone' && this.value.trim() === '') {
          this.classList.remove('is-valid', 'is-invalid');
          const errEl = document.getElementById('phoneError');
          if (errEl) errEl.textContent = '';
          return;
        }

        setFieldState(this, result.valid, result.message);
      }
    });
  });

  // Form submit: prevent default, validate, show success
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const successMsg = document.getElementById('successMessage');

    // Validate all fields
    const isValid = validateAllFields(form);

    if (!isValid) {
      // Focus first invalid field for accessibility
      const firstInvalid = form.querySelector('.gth-input.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Simulate sending: show loading state
    submitBtn.disabled = true;
    btnText.classList.add('d-none');
    btnLoading.classList.remove('d-none');

    // Simulate async request (1.2s delay)
    setTimeout(function () {
      // Reset button state
      submitBtn.disabled = false;
      btnText.classList.remove('d-none');
      btnLoading.classList.add('d-none');

      // Show success message
      successMsg.classList.add('show');
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Reset form and clear validation states after 3s
      setTimeout(function () {
        form.reset();
        form.querySelectorAll('.gth-input').forEach(function (f) {
          f.classList.remove('is-valid', 'is-invalid');
        });
        form.querySelectorAll('.error-feedback').forEach(function (el) {
          el.textContent = '';
        });
        successMsg.classList.remove('show');
      }, 3000);
    }, 1200);
  });
}

/* ============================================================
   SMOOTH SCROLL for nav links
============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      e.preventDefault();

      // Close mobile nav if open
      const navbarCollapse = document.getElementById('navbarNav');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler) toggler.click();
      }

      const navHeight = document.getElementById('mainNav')
        ? document.getElementById('mainNav').offsetHeight
        : 70;

      const targetPosition = target.getBoundingClientRect().top
        + window.pageYOffset
        - navHeight
        - 16;

      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   NAVBAR SCROLL EFFECT
   Adds .scrolled class for background opacity change
============================================================ */
function initNavbarScroll() {
  const navbar = document.getElementById('mainNav');
  if (!navbar) return;

  var scrollThreshold = 60;

  function onScroll() {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on page load
}

/* ============================================================
   INTERSECTION OBSERVER — Card fade-in animations
============================================================ */
function initCardAnimations() {
  var cards = document.querySelectorAll('.fade-in-card');
  if (!cards.length) return;

  var observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, observerOptions);

  cards.forEach(function (card) {
    observer.observe(card);
  });
}

/* ============================================================
   ACTIVE NAV LINK based on scroll position
============================================================ */
function initActiveNavLink() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.gth-navbar .nav-link');
  if (!sections.length || !navLinks.length) return;

  var navHeight = document.getElementById('mainNav')
    ? document.getElementById('mainNav').offsetHeight + 20
    : 90;

  function updateActiveLink() {
    var scrollPos = window.scrollY + navHeight;
    var current = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      var href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* ============================================================
   INIT — Run all modules on DOMContentLoaded
============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  initFormValidation();
  initSmoothScroll();
  initNavbarScroll();
  initCardAnimations();
  initActiveNavLink();
});
