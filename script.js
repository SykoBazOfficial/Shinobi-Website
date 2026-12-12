
// SHINOBI Website

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

// Scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Cursor glow
const glow = document.querySelector('.cursor-glow');

if (glow && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}

// Current year
document.getElementById('year').textContent =
  new Date().getFullYear();

// Discord invite
const DISCORD_INVITE = 'https://discord.gg/2hU2eF6Ge';

document.getElementById('discord-link').href = DISCORD_INVITE;

// Copy buttons
document.querySelectorAll('.copy-button').forEach(button => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;

    try {
      await navigator.clipboard.writeText(value);
      const oldText = button.textContent;
      button.textContent = 'COPIED!';
      setTimeout(() => {
        button.textContent = oldText;
      }, 1500);
    } catch {
      window.prompt('Copy this text:', value);
    }
  });
});
