/**
 * ViriFlow Official Review — Client Interactions
 * Handles mobile menu toggle, accessible FAQ accordion, CTA analytics tracking,
 * and contact form submission feedback.
 */
(function () {
  'use strict';

  // 1. Mobile Navigation Toggle
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.querySelector('[data-mobile-nav]');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('is-open', !expanded);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
      });
    });
  }

  // 2. Accessible FAQ Accordion
  var faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isExpanded = btn.getAttribute('aria-expanded') === 'true';
      var targetId = btn.getAttribute('aria-controls');
      var answerEl = targetId ? document.getElementById(targetId) : null;

      // Collapse all other open FAQ items for cleaner scanning
      faqButtons.forEach(function (otherBtn) {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          var otherId = otherBtn.getAttribute('aria-controls');
          var otherEl = otherId ? document.getElementById(otherId) : null;
          if (otherEl) {
            otherEl.hidden = true;
          }
        }
      });

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (answerEl) {
        answerEl.hidden = isExpanded;
      }
    });
  });

  // 3. GA4 Affiliate CTA Click Event Tracking
  var ctaLinks = document.querySelectorAll('[data-cta-location]');
  ctaLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var location = link.getAttribute('data-cta-location') || 'unknown';
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'affiliate_cta_click', {
          cta_location: location,
          link_url: link.href
        });
      }
    });
  });

  // 4. Contact Form Confirmation (Static Site)
  var contactForm = document.getElementById('contact-form');
  var contactStatus = document.getElementById('contact-status');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      contactStatus.hidden = false;
      contactForm.reset();
    });
  }
})();
