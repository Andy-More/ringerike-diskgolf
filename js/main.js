/* ============================================
   Ringerike Diskgolfklubb – JavaScript
   ============================================ */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const hero = document.getElementById('hero');

  // ---- Overlay for mobile nav ----
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  // ---- Sticky header ----
  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      header.classList.toggle('is-scrolled', !entry.isIntersecting);
    },
    { threshold: 0, rootMargin: '-64px 0px 0px 0px' }
  );
  heroObserver.observe(hero);

  // ---- Mobile menu ----
  function toggleMenu() {
    const isOpen = nav.classList.toggle('is-open');
    hamburger.classList.toggle('is-active', isOpen);
    overlay.classList.toggle('is-visible', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    nav.classList.remove('is-open');
    hamburger.classList.remove('is-active');
    overlay.classList.remove('is-visible');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  // Close menu on nav link click
  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // ---- Scroll spy ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const spyObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle(
              'is-active',
              link.getAttribute('href') === '#' + id
            );
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-64px 0px -40% 0px' }
  );

  sections.forEach(function (section) {
    spyObserver.observe(section);
  });

  // ---- Fade-in on scroll ----
  const fadeElements = document.querySelectorAll(
    '.section__title, .udisc__grid, .ukesgolf__highlight, .ukesgolf__info, ' +
    '.benefits, .grasrot__content, .stott__card, .lost-disc__steps, ' +
    '.turneringer__placeholder, .caddybok__placeholder, .medlem__rabatt'
  );

  fadeElements.forEach(function (el) {
    el.classList.add('fade-in');
  });

  const fadeObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  fadeElements.forEach(function (el) {
    fadeObserver.observe(el);
  });
})();
