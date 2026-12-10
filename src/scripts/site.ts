// Small enhancements. The page works without them; none run heavy work on phones.

// ---- Lightbox: tap or click a screenshot to see it full size (all devices) ----
const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');
const lightboxImg = lightbox?.querySelector('img');

document.addEventListener('click', (event) => {
  const trigger = (event.target as HTMLElement).closest<HTMLElement>('.zoom');
  if (!trigger || !lightbox || !lightboxImg) return;
  lightboxImg.src = trigger.dataset.full ?? '';
  lightboxImg.alt = trigger.dataset.alt ?? '';
  lightbox.showModal();
});

lightbox?.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  // Close on the X button or on the dark area around the picture.
  if (target === lightbox || target.closest('[data-close]')) lightbox.close();
});

// ---- Mobile menu: close it after choosing a section ----
const menu = document.querySelector<HTMLDetailsElement>('.menu');
menu?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) menu.open = false;
});

// ---- Project filters (All / Personal / Hackathon …) ----
const filters = document.querySelector<HTMLElement>('[data-filters]');
if (filters) {
  filters.hidden = false;
  const buttons = filters.querySelectorAll<HTMLButtonElement>('button');
  const cards = document.querySelectorAll<HTMLElement>('.project');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      cards.forEach((card) => {
        card.hidden = value !== 'all' && card.dataset.category !== value;
      });
    });
  });
}

// ---- Section indicator in the top bar (wherever the full menu is visible) ----
const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav a[data-section]');
const bar = document.querySelector<HTMLElement>('.progress span');
const sections = Array.from(navLinks)
  .map((link) => document.getElementById(link.dataset.section ?? ''))
  .filter((el): el is HTMLElement => el !== null);

if (bar && sections.length) {
  const wide = window.matchMedia('(min-width: 900px)');
  let ticking = false;

  const update = () => {
    ticking = false;
    if (!wide.matches) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${progress})`;

    let active = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 160) active = section.id;
    }
    if (progress > 0.99) active = sections[sections.length - 1].id;
    navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.section === active));
  };

  const request = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}

// ---- Reveal on scroll: desktop with a mouse only, if the visitor allows motion ----
const motion = window.matchMedia('(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)');
if (motion.matches && 'IntersectionObserver' in window) {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
  );
  // Anything already on screen shows at once; the rest fades in as it arrives.
  items.forEach((item) => {
    if (item.getBoundingClientRect().top < window.innerHeight * 0.9) item.classList.add('is-in');
    else observer.observe(item);
  });
  document.documentElement.classList.add('js-motion');
}
