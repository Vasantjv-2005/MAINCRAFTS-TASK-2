const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

function applyTheme(theme) {
  if (theme === 'light') root.classList.add('light-theme');
  else root.classList.remove('light-theme');
  const icon = themeToggle?.querySelector('i');
  if (icon) icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

const savedTheme = localStorage.getItem('northstar-theme') || 'dark';
applyTheme(savedTheme);

themeToggle?.addEventListener('click', () => {
  const next = root.classList.contains('light-theme') ? 'dark' : 'light';
  localStorage.setItem('northstar-theme', next);
  applyTheme(next);
});

menuToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 300;
  backToTop.classList.toggle('show', scrolled);
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const section = link.getAttribute('href');
    if (section && section.includes('.html')) {
      const isActive = window.location.pathname.endsWith(section);
      link.classList.toggle('active', isActive);
    }
  });
});

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || entry.target.dataset.animated) return;
    entry.target.dataset.animated = 'true';
    const target = Number(entry.target.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        entry.target.textContent = `${target}%`;
        if (entry.target.dataset.target === '94') entry.target.textContent = '94%';
        else if (entry.target.dataset.target === '18') entry.target.textContent = '18';
        else if (entry.target.dataset.target === '8') entry.target.textContent = '8+';
        else entry.target.textContent = target;
        clearInterval(interval);
      } else {
        entry.target.textContent = current;
      }
    }, 30);
  });
}, { threshold: 0.5 });

counters.forEach((counter) => counterObserver.observe(counter));

function validateField(field) {
  const value = field.value.trim();
  const name = field.name;
  const error = document.querySelector(`[data-error-for="${name}"]`);
  let message = '';

  if (name === 'name' && !value) message = 'Please enter your full name.';
  if (name === 'email') {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!value) message = 'Please enter your email.';
    else if (!valid) message = 'Please enter a valid email address.';
  }
  if (name === 'phone') {
    const valid = /^\+?[0-9\s()-]{7,}$/.test(value);
    if (!value) message = 'Please enter your phone number.';
    else if (!valid) message = 'Please enter a valid phone number.';
  }
  if (name === 'subject' && !value) message = 'Please add a subject.';
  if (name === 'message') {
    if (!value) message = 'Please write a short message.';
    else if (value.length < 20) message = 'Message should be at least 20 characters.';
  }

  error.textContent = message;
  return !message;
}

['name', 'email', 'phone', 'subject', 'message'].forEach((name) => {
  const field = document.getElementById(name);
  field?.addEventListener('input', () => validateField(field));
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = ['name', 'email', 'phone', 'subject', 'message'].map((name) => document.getElementById(name));
  const allValid = fields.every(validateField);

  if (!allValid) {
    formStatus.textContent = 'Please fix the highlighted fields before submitting.';
    formStatus.style.color = 'var(--danger)';
    return;
  }

  formStatus.textContent = 'Thanks! Your inquiry is ready to be sent.';
  formStatus.style.color = 'var(--success)';
  contactForm.reset();
});
