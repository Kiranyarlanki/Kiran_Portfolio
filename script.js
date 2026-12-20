'use strict';
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
const closeMenu = () => {
  if (!menuButton || !navLinks) return;
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
};
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => {
    if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
    });
  }, {rootMargin: '-24% 0px -60% 0px'});
  sections.forEach(section => observer.observe(section));
}
// Show the real portrait when a file named assets/images/linkedin-profile.jpg has been supplied.
// Keep a tasteful initials fallback until then; avoid broken image icons.
const linkedinPhoto = document.getElementById('linkedinProfilePhoto');
if (linkedinPhoto) {
  linkedinPhoto.addEventListener('load', () => {
    if (linkedinPhoto.naturalWidth > 0) linkedinPhoto.closest('.profile-image-link').classList.add('has-photo');
  });
  linkedinPhoto.addEventListener('error', () => {
    linkedinPhoto.closest('.profile-image-link').classList.remove('has-photo');
    linkedinPhoto.hidden = true;
  });
  if (linkedinPhoto.complete && linkedinPhoto.naturalWidth > 0) linkedinPhoto.closest('.profile-image-link').classList.add('has-photo');
}
// Theme preference remains local to this browser; the default is the original dark design.
const themeButton = document.getElementById('themeToggle');
function setTheme(theme) {
  const light = theme === 'light';
  document.body.classList.toggle('light', light);
  if (themeButton) {
    themeButton.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeButton.setAttribute('title', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeButton.innerHTML = light
      ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/></svg>'
      : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 15.5A8 8 0 0 1 8.5 4 8.25 8.25 0 1 0 20 15.5Z"/></svg>';
  }
}
let storedTheme = 'dark';
try { storedTheme = localStorage.getItem('kiran-portfolio-theme') || 'dark'; } catch (_) {}
setTheme(storedTheme);
if (themeButton) themeButton.addEventListener('click', () => {
  const next = document.body.classList.contains('light') ? 'dark' : 'light';
  setTheme(next);
  try { localStorage.setItem('kiran-portfolio-theme', next); } catch (_) {}
});
const topButton = document.getElementById('backToTop');
if (topButton) {
  const showTop = () => topButton.classList.toggle('visible', window.scrollY > 600);
  window.addEventListener('scroll', showTop, {passive:true});
  showTop();
  topButton.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
}

// The project cards and their demo links are also available without JavaScript.
const projectFilters = document.querySelector('#projects .work-filters');
if (projectFilters) {
  const buttons = projectFilters.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('#projects [data-category]');
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    cards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  }));
  projectFilters.hidden = false;
}
