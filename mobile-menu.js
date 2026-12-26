(() => {
  const header = document.querySelector('body > header');
  const nav = header?.querySelector('nav');
  const links = nav?.querySelector('.nav-links');
  if (!links) return;

  // Keep the original links available when JavaScript is disabled.
  const mobile = window.matchMedia('screen and (max-width: 600px)');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mobile-menu-toggle';
  button.textContent = 'Menu';
  const icon = document.createElement('span');
  icon.setAttribute('aria-hidden', 'true');
  button.append(icon);

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  }

  function syncLayout() {
    const focused = document.activeElement;
    setOpen(false);
    header.classList.toggle('mobile-nav', mobile.matches);
    if (mobile.matches) {
      if (!links.id) links.id = 'main-nav-links';
      button.setAttribute('aria-controls', links.id);
      links.before(button);
      if (links.contains(focused)) button.focus();
    } else {
      button.remove();
      if (focused === button) (links.querySelector('.active') || nav.querySelector('.logo')).focus();
    }
  }

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (event) => {
    if (!button.contains(event.target) && header.classList.contains('menu-open')) setOpen(false);
  });
  document.addEventListener('focusin', (event) => {
    if (!nav.contains(event.target) && header.classList.contains('menu-open')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setOpen(false);
      button.focus();
    }
  });
  window.addEventListener('pageshow', () => setOpen(false));
  mobile.addEventListener('change', syncLayout);
  syncLayout();
})();
