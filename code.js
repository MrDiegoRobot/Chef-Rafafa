document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (!hamburger || !navLinks) return;

  // toggle menu
  function toggleMenu() {
    const isOpen = navLinks.classList.toggle('show');
    hamburger.classList.toggle('active', isOpen);

    // if hamburger is a button, keep aria-expanded in sync
    if (hamburger.tagName.toLowerCase() === 'button') {
      hamburger.setAttribute('aria-expanded', String(isOpen));
    }
  }

  hamburger.addEventListener('click', toggleMenu);

  // close when clicking a nav link (mobile)
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
        hamburger.classList.remove('active');
        if (hamburger.tagName.toLowerCase() === 'button') {
          hamburger.setAttribute('aria-expanded','false');
        }
      }
    });
  });

  // Optional: close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.classList.contains('show')) return;
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('show');
      hamburger.classList.remove('active');
      if (hamburger.tagName.toLowerCase() === 'button') hamburger.setAttribute('aria-expanded','false');
    }
  });
});

// Fade-in on scroll using IntersectionObserver
document.addEventListener('DOMContentLoaded', () => {
  // Respect reduced motion: if user prefers reduced motion, reveal all immediately
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('show'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // trigger slightly before element fully in view
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;

        // If element has stagger children, animate children in sequence
        if (el.classList.contains('stagger')) {
          const children = Array.from(el.children);
          children.forEach((child, i) => {
            // small stagger delay
            const delay = (i * 80);
            child.style.transitionDelay = `${delay}ms`;
            child.classList.add('show');
          });
          el.classList.add('show'); // mark container as shown
        } else {
          // If element uses data-delay, apply it
          const delayAttr = el.dataset && el.dataset.delay;
          if (delayAttr) el.style.transitionDelay = `${delayAttr}ms`;
          el.classList.add('show');
        }

        // if you want the observer to unobserve after reveal, do it:
        obs.unobserve(el);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(node => observer.observe(node));
});

