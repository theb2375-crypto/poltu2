// ── Hamburger menu ──────────────────────────────────────────────
const hamburger = document.getElementById('nav-hamburger');
const mobileNav = document.getElementById('mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── Scroll-reveal animations ─────────────────────────────────────
(function () {
  // Tag an element with animation type + optional stagger delay
  function tag(el, type, delayMs) {
    el.dataset.anim = type;
    if (delayMs) el.style.setProperty('--sd', delayMs + 'ms');
  }

  // Section header trio — each section's label/title/sub cascade
  document.querySelectorAll('.section-label').forEach(el => tag(el, 'scale', 0));
  document.querySelectorAll('.section-title').forEach(el => tag(el, 'up',  110));
  document.querySelectorAll('.section-sub'  ).forEach(el => tag(el, 'up',  200));

  // Staggered card groups — delay resets per CSS group index
  function stagger(selector, type, stepMs) {
    document.querySelectorAll(selector).forEach((el, i) => tag(el, type, i * stepMs));
  }

  stagger('.feature-card',              'up',    85);
  stagger('.how-card',                  'up',   105);
  stagger('.roadmap-item',              'left',  75);
  stagger('.media-card',                'up',    80);
  stagger('.news-card',                 'up',    65);
  stagger('.phone-item',                'up',    80);
  stagger('.faq-item',                  'up',    50);
  stagger('.compare-row:not(.head)',    'left',  55);
  stagger('.stat',                      'up',    80);

  // One-offs
  tag(document.querySelector('.waitlist-form'),  'up', 0);
  tag(document.querySelector('.appbadges-row'),  'up', 80);

  // Single observer fires once per element
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: '0px 0px -48px 0px'   // trigger slightly before fully in view
  });

  document.querySelectorAll('[data-anim]').forEach(el => io.observe(el));
})();
