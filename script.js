// Effet 1 — Navbar au scroll
const nav = document.querySelector('nav');

window.addEventListener('scroll', function() {
  if (window.scrollY > 80) {
    nav.style.background = 'rgba(10, 9, 6, 0.98)';
    nav.style.boxShadow = '0 2px 30px rgba(0,0,0,0.5)';
  } else {
    nav.style.background = 'rgba(10, 9, 6, 0.95)';
    nav.style.boxShadow = 'none';
  }
});

// Effet 2 — Scroll Reveal
const elements = document.querySelectorAll(
  '.menu-card, .exp-item, .testi-card'
);

elements.forEach(function(el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(60px)';
  el.style.transition = 'opacity 1s ease, transform 1s ease';
});

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

elements.forEach(function(el) {
  observer.observe(el);
});

