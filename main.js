'use strict';

const header = document.getElementById('site-header');
const openButton = document.getElementById('hamburger-btn');
const closeButton = document.getElementById('mobile-nav-close');
const menu = document.getElementById('mobile-nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

function setMenu(open) {
  menu.classList.toggle('open', open);
  openButton.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  (open ? closeButton : openButton).focus();
}

openButton.addEventListener('click', () => setMenu(true));
closeButton.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
});

const form = document.getElementById('booking-form');
if (form) {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  form.elements['Event Date'].min = now.toISOString().slice(0, 10);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const body = [...new FormData(form)]
      .map(([label, value]) => `${label}: ${value.trim()}`)
      .join('\r\n');
    window.location.href = `${form.action}?subject=${encodeURIComponent('Event request')}&body=${encodeURIComponent(body)}`;
  });
}
