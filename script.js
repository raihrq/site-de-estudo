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

  document.querySelectorAll('[data-reveal], [data-collage]').forEach((element) => reveal.observe(element));
}

const heroMedia = document.querySelector('.hero-media');
const supportsGenie = CSS.supports('clip-path', 'path("M 0 0 H 1 V 1 Z")');
let scrollFrame = 0;
let genieActive = false;

function updateGenie() {
  const height = heroMedia.offsetHeight;
  const progress = Math.min(1, Math.max(0, (window.scrollY - 16) / (height * 0.78)));

  if (!supportsGenie || !motionAllowed.matches || !progress) {
    if (genieActive) {
      heroMedia.style.removeProperty('clip-path');
      heroMedia.style.removeProperty('transform');
      heroMedia.style.removeProperty('opacity');
      genieActive = false;
    }
    return;
  }

  const width = heroMedia.offsetWidth;
  const destination = width * 0.72;
  // The lower edge narrows first. The upper edge catches up as the photo drops.
  const topPinch = progress ** 2;
  const bottomPinch = 1 - (1 - progress) ** 2;
  const topLeft = destination * topPinch;
  const topRight = width + (destination - width) * topPinch;
  const bottomLeft = (destination - width * 0.04) * bottomPinch;
  const bottomRight = width + (destination + width * 0.04 - width) * bottomPinch;

  heroMedia.style.clipPath = `path("M ${topLeft} 0 H ${topRight}
    C ${topRight} ${height * 0.58} ${bottomRight} ${height * 0.42} ${bottomRight} ${height}
    H ${bottomLeft} C ${bottomLeft} ${height * 0.42} ${topLeft} ${height * 0.58} ${topLeft} 0 Z")`
    .replace(/\s+/g, ' ');
  heroMedia.style.transform = `translateY(${63 * progress}%) scaleY(${1 - 0.68 * progress})`;
  heroMedia.style.opacity = String(Math.min(1, (1 - progress) * 4));
  genieActive = true;
}

function updateScroll() {
  scrollFrame = 0;
  const nextLink = categories.getBoundingClientRect().top <= header.offsetHeight + 28 ? categoriesLink : dropsLink;
  updateGenie();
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

const morphCard = document.querySelector('[data-morph-card]');

if (morphCard) {
  const details = morphCard.querySelector('.category-morph-details');
  const caption = morphCard.querySelector('.category-morph-caption');

  function setMorphOpen(open) {
    morphCard.dataset.open = String(open);
    details.inert = !open;
    details.setAttribute('aria-hidden', String(!open));
    caption.setAttribute('aria-hidden', String(open));
  }

  morphCard.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') setMorphOpen(true);
  });

  morphCard.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !morphCard.contains(document.activeElement)) setMorphOpen(false);
  });

  morphCard.addEventListener('focusin', (event) => {
    if (event.target.matches(':focus-visible')) setMorphOpen(true);
  });

  morphCard.addEventListener('focusout', (event) => {
    if (!morphCard.contains(event.relatedTarget) && !morphCard.matches(':hover')) setMorphOpen(false);
  });

  morphCard.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'mouse' || event.target.closest('a')) return;
    setMorphOpen(morphCard.dataset.open !== 'true');
  });

  morphCard.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (morphCard.dataset.open !== 'true') return;
      setMorphOpen(false);
      morphCard.focus();
      return;
    }

    if ((event.key === 'Enter' || event.key === ' ') && event.target === morphCard) {
      event.preventDefault();
      setMorphOpen(morphCard.dataset.open !== 'true');
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (!morphCard.contains(event.target) && morphCard.dataset.open === 'true') setMorphOpen(false);
  });
}

if (gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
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
