// Espaço Fit — Main JS

// --- Nav Scroll Effect ---
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// --- Hamburger Menu ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav__links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
  // Animate hamburger
  const spans = hamburger.querySelectorAll('span');
  if (hamburger.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// --- Schedule Tabs ---
const tabs = document.querySelectorAll('.tab');
const tables = {
  manha: document.getElementById('tab-manha'),
  tarde: document.getElementById('tab-tarde'),
  noite: document.getElementById('tab-noite'),
};

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active from all
    tabs.forEach(t => t.classList.remove('active'));
    // Hide all tables
    Object.values(tables).forEach(t => t.classList.add('hidden'));
    // Show selected
    tab.classList.add('active');
    const key = tab.dataset.tab;
    if (tables[key]) {
      tables[key].classList.remove('hidden');
    }
  });
});

// --- Scroll Animations (Intersection Observer) ---
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add fade-in class to cards and animate them
document.addEventListener('DOMContentLoaded', () => {
  const animatables = document.querySelectorAll(
    '.aula-card, .depo-card, .plano-card, .feature, .stat, .sobre__content, .sobre__visual'
  );
  animatables.forEach((el, i) => {
    el.classList.add('fade-in');
    const delay = el.dataset.delay ? parseInt(el.dataset.delay) * 60 : i * 30;
    el.style.transitionDelay = `${delay}ms`;
    observer.observe(el);
  });
});

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// --- WhatsApp float button show/hide ---
const wppFloat = document.getElementById('wppFloat');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    wppFloat.style.opacity = '1';
    wppFloat.style.transform = 'scale(1)';
  } else {
    wppFloat.style.opacity = '0';
    wppFloat.style.transform = 'scale(0.8)';
  }
});
// Init hidden
wppFloat.style.opacity = '0';
wppFloat.style.transform = 'scale(0.8)';
wppFloat.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

// --- Counter animation for hero stats ---
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

// Observe hero stats
const heroSection = document.querySelector('.hero');
if (heroSection) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        heroObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  heroObserver.observe(heroSection);
}
