(() => {
  const header = document.querySelector('header');
  const menu = document.getElementById('menu');
  const links = document.getElementById('links');
  const navAnchors = links ? Array.from(links.querySelectorAll('a[href^="#"]')) : [];
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const setMenuState = (isOpen) => {
    if (!menu || !links) return;
    links.classList.toggle('open', isOpen);
    menu.textContent = isOpen ? '×' : '☰';
    menu.setAttribute('aria-expanded', String(isOpen));
  };

  if (menu && links) {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-controls', 'links');

    menu.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = !links.classList.contains('open');
      setMenuState(isOpen);
    });

    navAnchors.forEach((anchor) => {
      anchor.addEventListener('click', () => {
        setMenuState(false);
      });
    });

    document.addEventListener('click', (event) => {
      if (
        links.classList.contains('open') &&
        !links.contains(event.target) &&
        !menu.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        setMenuState(false);
        menu.focus();
      }
    });
  }

  // Smooth scrolling accounting for sticky/fixed header height
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
      });
    });
  });

  // Highlight active navigation link based on scroll position
  const updateActiveLink = () => {
    if (!sections.length || !navAnchors.length) return;

    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const scrollPos = window.scrollY + headerHeight + 80;
    let currentId = '';

    for (const section of sections) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.id;
        break;
      }
    }

    if (
      !currentId &&
      window.innerHeight + window.scrollY >= document.body.scrollHeight - 40
    ) {
      currentId = 'contact';
    }

    navAnchors.forEach((anchor) => {
      const href = anchor.getAttribute('href');
      const isActive = href === `#${currentId}`;
      anchor.classList.toggle('active', isActive);
      if (isActive) {
        anchor.setAttribute('aria-current', 'page');
      } else {
        anchor.removeAttribute('aria-current');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  window.addEventListener('resize', updateActiveLink, { passive: true });
  updateActiveLink();
})();
