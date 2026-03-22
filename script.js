/* =============================================
   DASAN Sanidad - Ginecología Madrid
   JavaScript
   ============================================= */

'use strict';

/* ---- Navbar scroll effect ---- */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load
})();


/* ---- Mobile Menu ---- */
(function initMobileMenu() {
  const burger    = document.getElementById('burger');
  const navPanel  = document.getElementById('navPanel');
  const overlay   = document.getElementById('navOverlay');
  const panelLinks = document.querySelectorAll('.panel-link');

  if (!burger || !navPanel || !overlay) return;

  function openMenu() {
    burger.classList.add('active');
    navPanel.classList.add('open');
    overlay.style.display = 'block';
    // Trigger CSS transition on overlay
    requestAnimationFrame(() => {
      overlay.classList.add('active');
    });
    document.body.style.overflow = 'hidden';
    burger.setAttribute('aria-expanded', 'true');
    navPanel.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeMenu() {
    burger.classList.remove('active');
    navPanel.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    burger.setAttribute('aria-expanded', 'false');
    navPanel.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');

    // After CSS transition, hide overlay
    overlay.addEventListener('transitionend', function onEnd() {
      overlay.style.display = 'none';
      overlay.removeEventListener('transitionend', onEnd);
    });
  }

  // Toggle on burger click
  burger.addEventListener('click', function () {
    if (navPanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when overlay clicked
  overlay.addEventListener('click', closeMenu);

  // Close when any panel link is clicked
  panelLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navPanel.classList.contains('open')) {
      closeMenu();
    }
  });
})();


/* ---- Scroll-reveal animation ---- */
(function initReveal() {
  // Check for reduced motion preference
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const targets = document.querySelectorAll(
    '.servicio-card, .porque-card, .doctor-card, .sobre-image-wrap, .sobre-content, .info-block'
  );

  if (!targets.length) return;

  // Set initial state
  targets.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  });

  // IntersectionObserver for revealing
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();


/* ---- Active nav link highlight on scroll ---- */
(function initActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  function updateActive() {
    let current = '';
    sections.forEach(function (sec) {
      const top = sec.getBoundingClientRect().top;
      if (top <= 100) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.style.color = '';
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.style.color = 'var(--gold-light)';
      }
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();


/* ---- Smooth scroll polyfill for older Safari ---- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Update URL without jump
        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  });
})();


/* ---- Stagger animation for grids ---- */
(function initStagger() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const grids = [
    document.querySelector('.servicios-grid'),
    document.querySelector('.porque-grid')
  ].filter(Boolean);

  grids.forEach(function (grid) {
    const gridObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const children = entry.target.children;
          Array.from(children).forEach(function (child, i) {
            setTimeout(function () {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, i * 80);
          });
          gridObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    gridObs.observe(grid);
  });
})();
