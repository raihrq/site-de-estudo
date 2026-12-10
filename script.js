const navigation = document.querySelector('.navigation');
const toggle = document.querySelector('.menu-toggle');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

const desktop = window.matchMedia('(min-width: 621px)');
desktop.addEventListener('change', () => setMenu(false));

const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');
const wipe = document.querySelector('.section-wipe');
const header = document.querySelector('.site-header');
const categories = document.querySelector('#shop');
const dropsLink = navigation.querySelector('[href="#drops"]');
const categoriesLink = navigation.querySelector('[href="#shop"]');
let activeLink = dropsLink;
let sectionTransition;

document.querySelectorAll('a[href="#drops"], a[href="#shop"]').forEach((link) => {
  const section = document.getElementById(link.hash.slice(1));

  link.addEventListener('click', (event) => {
    if (!motionAllowed.matches || !wipe.animate || event.defaultPrevented ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const distance = section.getBoundingClientRect().top - header.offsetHeight;
    if (Math.abs(distance) < 16) return;

    const direction = Math.sign(distance);
    sectionTransition?.cancel();
    sectionTransition = wipe.animate([
      { transform: `translateY(${direction * 100}%)`, opacity: 0 },
      { transform: 'translateY(0)', opacity: 0.76, offset: 0.44 },
      { transform: `translateY(${-direction * 100}%)`, opacity: 0 }
    ], { duration: 650, easing: 'cubic-bezier(.3,.05,.2,1)' });
  });
});

const ticker = document.querySelector('.ticker');
const tickerToggle = document.querySelector('.ticker-toggle');
ticker.classList.add('has-control', 'is-animated');

tickerToggle.addEventListener('click', () => {
  const running = ticker.classList.toggle('is-animated');
  const label = running ? 'Pausar faixa animada' : 'Retomar faixa animada';
  tickerToggle.setAttribute('aria-label', label);
  tickerToggle.title = label;
  tickerToggle.firstElementChild.textContent = running ? 'Ⅱ' : '▷';
});

if (motionAllowed.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion');
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.13 });

  document.querySelectorAll('[data-reveal]').forEach((element) => reveal.observe(element));
}

const heroMedia = document.querySelector('.hero-media');
let scrollFrame = 0;

function updateScroll() {
  scrollFrame = 0;
  const shift = motionAllowed.matches && desktop.matches ? Math.min(window.scrollY * 0.042, 24) : 0;
  heroMedia.style.setProperty('--photo-shift', `${shift}px`);

  const nextLink = categories.getBoundingClientRect().top <= header.offsetHeight + 28 ? categoriesLink : dropsLink;
  if (nextLink !== activeLink) {
    activeLink.removeAttribute('aria-current');
    nextLink.setAttribute('aria-current', 'location');
    activeLink = nextLink;
  }
}

function scheduleScrollUpdate() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', scheduleScrollUpdate);
motionAllowed.addEventListener('change', () => {
  if (!motionAllowed.matches) sectionTransition?.cancel();
  scheduleScrollUpdate();
});
updateScroll();

const { gsap, ScrollTrigger } = window;

if (gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
    if (window.scrollY < 100) {
      gsap.fromTo(heroMedia,
        { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 120% 0%, 100% 100%, 0% 100%)',
          duration: 1.15,
          ease: 'power4.inOut',
          clearProps: 'clipPath'
        }
      );
    }

    gsap.fromTo(heroMedia, { '--hero-scale': 1 }, {
      '--hero-scale': 1.24,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 0, end: 'bottom top', scrub: 0.45 }
    });

    gsap.fromTo('.manifesto-image',
      { clipPath: 'inset(12% 29% 12% 29% round 16px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 10px)',
        ease: 'none',
        scrollTrigger: { trigger: '.manifesto-image', start: 'top 94%', end: 'top 42%', scrub: 0.4 }
      }
    );

    ScrollTrigger.batch('.category-card', {
      start: 'top 89%',
      once: true,
      onEnter: (cards) => context.add(() => {
        const photos = cards.map((card) => card.querySelector('img'));
        gsap.fromTo(photos,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'clipPath'
          }
        );
      })
    });
  });
}
