document.getElementById('year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('show');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((anchor) => {
  anchor.addEventListener('click', () => {
    navLinks.classList.remove('show');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});
