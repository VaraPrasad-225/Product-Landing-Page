/**
 * ============================================================
 * NovaWatch Pro — Premium Product Landing Page
 * script.js  |  Version 2.0  (Production)
 * Features: Shared Toast, CSS-animated Drawer, Parallax,
 *           Off-screen Animation Pause, Counter, Accordion
 * ============================================================
 */

'use strict';

/* ─── Utility helpers ───────────────────────────────────────── */

/**
 * Shorthand querySelector
 * @param {string} sel - CSS selector
 * @param {Document|Element} [ctx=document]
 */
const $ = (sel, ctx = document) => ctx.querySelector(sel);

/**
 * Shorthand querySelectorAll (returns Array)
 * @param {string} sel - CSS selector
 * @param {Document|Element} [ctx=document]
 */
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─── Shared Toast Notification System (DRY) ────────────────── */

const Toast = (function initToast() {
  const toast = $('#toast');
  const toastMsg = $('#toast-message');
  const toastIcon = $('#toast-icon');
  let toastTimer = null;

  /**
   * Show a temporary overlay message
   * @param {string} message - Text to display
   * @param {'success'|'error'|'cart'} [type='success'] - Visual style/emoji
   */
  function show(message, type = 'success') {
    if (!toast || !toastMsg) return;

    if (toastTimer) clearTimeout(toastTimer);

    toastMsg.textContent = message;

    let icon = '✅';
    if (type === 'error') icon = '⚠️';
    if (type === 'cart') icon = '🛒';
    if (toastIcon) toastIcon.textContent = icon;

    toast.classList.add('visible');

    toastTimer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 4000);
  }

  return { show };
})();

/* ─── 1. Loading Screen ─────────────────────────────────────── */

(function initLoadingScreen() {
  const screen = $('#loading-screen');
  if (!screen) return;

  const MIN_LOAD_MS = 1400;
  const start = performance.now();

  function hideLoader() {
    const elapsed = performance.now() - start;
    const remaining = Math.max(0, MIN_LOAD_MS - elapsed);

    setTimeout(() => {
      screen.classList.add('hidden');
      screen.addEventListener('transitionend', () => screen.remove(), { once: true });
      document.body.style.overflow = '';
    }, remaining);
  }

  // Lock scroll during loading
  document.body.style.overflow = 'hidden';

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader, { once: true });
  }
})();

/* ─── 2. Scroll Progress Bar ────────────────────────────────── */

(function initScrollProgress() {
  const bar = $('#scroll-progress');
  if (!bar) return;

  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    bar.style.width = `${Math.min(progress, 100).toFixed(2)}%`;
    bar.setAttribute('aria-valuenow', Math.round(progress));
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
})();

/* ─── 3. Sticky Navbar ──────────────────────────────────────── */

(function initStickyNav() {
  const navbar = $('#navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 60;

  function handleScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
})();

/* ─── 4. Mobile Hamburger Drawer (Fully CSS Driven) ─────────── */

(function initMobileMenu() {
  const hamburger = $('#nav-hamburger');
  const mobileMenu = $('#nav-mobile');
  if (!hamburger || !mobileMenu) return;

  const mobileLinks = $$('a', mobileMenu);
  let isOpen = false;

  function openMenu() {
    isOpen = true;
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
  }

  function closeMenu() {
    isOpen = false;
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  hamburger.addEventListener('click', () => {
    isOpen ? closeMenu() : openMenu();
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close when clicking outside drawer
  document.addEventListener('click', (e) => {
    if (isOpen && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // Keyboard accessibility (Escape key)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeMenu();
  });
})();

/* ─── 5. Active Navbar Link Highlighting ────────────────────── */

(function initActiveNav() {
  const sections = $$('section[id]');
  const navLinks = $$('#navbar .nav-link[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const NAV_OFFSET = 120; // threshold offset from top of viewport

  function updateActiveLink() {
    let currentId = '';

    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= NAV_OFFSET) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();

/* ─── 6. Accessible Smooth Scrolling (Nav Offset Aware) ─────── */

(function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = $(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '64',
        10
      );

      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });
})();

/* ─── 7. Scroll-Reveal IntersectionObserver ─────────────────── */

(function initScrollReveal() {
  // Gracefully check user preferences before observing
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.reveal, .reveal-left, .reveal-right').forEach(el => el.classList.add('visible'));
    return;
  }

  const elements = $$('.reveal, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();

/* ─── 8. Animated Counters ──────────────────────────────────── */

(function initCounters() {
  const counters = $$('.counter-target[data-target]');
  const statsSection = $('.hero-stats');
  if (!counters.length || !statsSection) return;

  const DURATION = 1800; // Total runtime (ms)
  let started = false;

  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function animateCounter(el) {
    const rawVal = el.dataset.target;
    const target = parseFloat(rawVal);
    if (isNaN(target)) return;

    const isDecimal = target % 1 !== 0;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / DURATION, 1);
      const easedProgress = easeOutExpo(progress);
      const current = target * easedProgress;

      el.textContent = isDecimal
        ? current.toFixed(1)
        : Math.floor(current).toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal
          ? target.toFixed(1)
          : target.toLocaleString();
      }
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      counters.forEach(el => animateCounter(el));
      observer.disconnect();
    }
  }, { threshold: 0.4 });

  observer.observe(statsSection);
})();

/* ─── 9. Accessible FAQ Accordion ───────────────────────────── */

(function initFAQ() {
  const faqItems = $$('.faq-item');
  if (!faqItems.length) return;

  function openItem(item) {
    const answer = $('.faq-answer', item);
    const btn = $('.faq-question', item);
    if (!answer || !btn) return;

    item.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');

    const inner = $('.faq-answer-inner', item);
    answer.style.maxHeight = inner ? `${inner.scrollHeight}px` : '400px';
  }

  function closeItem(item) {
    const answer = $('.faq-answer', item);
    const btn = $('.faq-question', item);
    if (!answer || !btn) return;

    item.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    answer.style.maxHeight = '0';
  }

  // Pre-expand items labeled as open in markup
  faqItems.forEach(item => {
    if (item.classList.contains('open')) {
      openItem(item);
    }
  });

  faqItems.forEach(item => {
    const btn = $('.faq-question', item);
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Accordion mode: close other open nodes
      faqItems.forEach(other => {
        if (other !== item) closeItem(other);
      });

      isOpen ? closeItem(item) : openItem(item);
    });
  });

  // FAQ Keyboard Arrows Navigation
  const faqBtns = $$('.faq-question');
  faqBtns.forEach((btn, idx) => {
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = faqBtns[idx + 1];
        if (next) next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = faqBtns[idx - 1];
        if (prev) prev.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        faqBtns[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        faqBtns[faqBtns.length - 1].focus();
      }
    });
  });
})();

/* ─── 10. Newsletter Form Submission ───────────────────────── */

(function initNewsletter() {
  const form = $('#newsletter-form');
  if (!form) return;

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailInput = $('#newsletter-email');
    const email = emailInput ? emailInput.value.trim() : '';

    if (!email) {
      Toast.show('Please enter your email address.', 'error');
      if (emailInput) emailInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      Toast.show('Please enter a valid email address.', 'error');
      if (emailInput) emailInput.focus();
      return;
    }

    const btn = $('#subscribe-btn');
    if (btn) {
      btn.textContent = 'Subscribing…';
      btn.disabled = true;
    }

    // Simulate server side request
    setTimeout(() => {
      Toast.show(`🎉 Welcome aboard! Check ${email} for confirmation.`, 'success');
      form.reset();
      if (btn) {
        btn.textContent = 'Subscribe';
        btn.disabled = false;
      }
    }, 1000);
  });
})();

/* ─── 11. Back to Top Button ────────────────────────────────── */

(function initBackToTop() {
  const btn = $('#back-to-top');
  if (!btn) return;

  const SHOW_THRESHOLD = 500;

  function toggleVisibility() {
    if (window.scrollY > SHOW_THRESHOLD) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();
})();

/* ─── 12. Dynamic Copyright Year ────────────────────────────── */

(function initFooterYear() {
  const yearEl = $('#footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

/* ─── 13. Pricing Add to Cart Actions ───────────────────────── */

(function initPricingCart() {
  const pricingBtns = $$('.btn-pricing');
  if (!pricingBtns.length) return;

  const plans = {
    'buy-basic-btn': 'Basic Plan  ($199)',
    'buy-pro-btn': 'Pro Plan    ($349)',
    'buy-ultra-btn': 'Ultra Plan  ($549)'
  };

  pricingBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const planName = plans[btn.id] || 'NovaWatch Pro';
      Toast.show(`Added ${planName} to cart! Checkout coming soon.`, 'cart');
    });
  });
})();

/* ─── 14. Feature Card Perspective Tilt ─────────────────────── */

(function initPerspectiveTilt() {
  // Guard clause for touch/mobile displays
  if (window.matchMedia('(hover: none)').matches) return;

  const cards = $$('.feature-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // range: -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const tiltX = -(y * 8).toFixed(2);
      const tiltY = (x * 8).toFixed(2);

      card.style.transform = `translateY(-6px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }, { passive: true });

    card.style.willChange = 'transform';

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.willChange = 'auto';
    });
  });
})();

/* ─── 15. Hero Watch Cursor Parallax (Variable Driven) ──────── */

(function initWatchCursorParallax() {
  // Guard clause for touch/mobile displays
  if (window.matchMedia('(hover: none)').matches) return;

  const watchImg = $('#hero-watch-img');
  const hero = $('#hero');
  if (!watchImg || !hero) return;

  let requestFrameId = null;

  hero.addEventListener('mousemove', (e) => {
    if (requestFrameId) cancelAnimationFrame(requestFrameId);

    requestFrameId = requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;

      // Parallax scale values (offset max bounds: 14px horizontal, 9px vertical)
      const px = (dx * 14).toFixed(1);
      const py = (dy * 9).toFixed(1);

      // Mutate custom properties only — floats/keyframes inside style.css
      // will read these variables seamlessly without overriding animation rules!
      watchImg.style.setProperty('--watch-x', `${px}px`);
      watchImg.style.setProperty('--watch-y', `${py}px`);
    });
  }, { passive: true });

  hero.addEventListener('mouseleave', () => {
    if (requestFrameId) cancelAnimationFrame(requestFrameId);
    watchImg.style.removeProperty('--watch-x');
    watchImg.style.removeProperty('--watch-y');
  });
})();

/* ─── 16. Performance: Pause Animations When Off-Screen ──────── */

(function initAnimationPauser() {
  const animatedEls = $$('.hero-watch-img, .hero-badge, .specs-watch-ring, .specs-watch-img');
  if (!animatedEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
    });
  }, { threshold: 0.02 });

  animatedEls.forEach(el => observer.observe(el));
})();
