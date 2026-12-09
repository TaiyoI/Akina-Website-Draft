document.documentElement.classList.add('js');
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const story = document.querySelector('.science-story');
const sticky = document.querySelector('.story-sticky');
const chapters = [...document.querySelectorAll('[data-chapter]')];
const panels = [...document.querySelectorAll('[data-step]')];
const storyCount = document.querySelector('.story-count');
const readingProgress = document.querySelector('.reading-progress');
const hero = document.querySelector('.hero-art');
let current = -1;
let framePending = false;
let lastStoryProgress = -1;
let lastHeroProgress = -1;
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
function setChapter(index) {
  if (current === index) return;
  current = index;
  sticky.dataset.active = index;
  storyCount.textContent = `0${index + 1} / 03`;
  panels.forEach((panel, i) => {
    panel.classList.toggle('is-active', i === index);
    // In reduced motion all chapters remain readable in normal flow.
    panel.inert = !motionQuery.matches && i !== index;
  });
  chapters.forEach((chapter, i) => {
    chapter.classList.toggle('is-active', i === index);
    if (i === index) chapter.setAttribute('aria-current', 'step');
    else chapter.removeAttribute('aria-current');
  });
}
function updateScroll() {
  if (story) {
    const rect = story.getBoundingClientRect();
    const progress = clamp(-rect.top / Math.max(1, story.offsetHeight - innerHeight));
    if (!motionQuery.matches && progress !== lastStoryProgress) {
      sticky.style.setProperty('--story', progress.toFixed(4));
      lastStoryProgress = progress;
    }
    setChapter(Math.min(2, Math.floor(progress * 3)));
  }
  if (!motionQuery.matches) {
    const pageRange = document.documentElement.scrollHeight - innerHeight;
    readingProgress.style.transform = `scaleX(${clamp(scrollY / Math.max(1, pageRange))})`;
  }
  const heroProgress = motionQuery.matches ? 0 : clamp(scrollY / Math.max(1, innerHeight));
  if (hero && heroProgress !== lastHeroProgress) {
    hero.style.setProperty('--scroll-turn', `${heroProgress * -5}deg`);
    hero.style.setProperty('--scroll-lift', `${heroProgress * -18}px`);
    lastHeroProgress = heroProgress;
  }
  framePending = false;
}
function requestUpdate() {
  if (!framePending) { framePending = true; requestAnimationFrame(updateScroll); }
}
addEventListener('scroll', requestUpdate, { passive: true });
addEventListener('resize', requestUpdate, { passive: true });
motionQuery.addEventListener('change', () => { current = -1; requestUpdate(); });
chapters.forEach(chapter => chapter.addEventListener('click', () => {
  const index = Number(chapter.dataset.chapter);
  const start = story.getBoundingClientRect().top + scrollY;
  const range = story.offsetHeight - innerHeight;
  scrollTo({ top: start + range * ((index + .35) / 3), behavior: motionQuery.matches ? 'instant' : 'smooth' });
}));
if ('IntersectionObserver' in window) {
  const motionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('motion-visible', entry.isIntersecting);
    }
  });
  document.documentElement.classList.add('observe-motion');
  document.querySelectorAll('.hero-art, .product-visual').forEach(element => motionObserver.observe(element));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } });
  }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else document.querySelectorAll('.reveal').forEach(element => element.classList.add('in-view'));
document.querySelectorAll('.hero-art, .product-visual').forEach(surface => {
  let tiltFrame;
  let pointer;
  surface.addEventListener('pointermove', event => {
    if (motionQuery.matches || event.pointerType !== 'mouse') return;
    pointer = event;
    if (tiltFrame !== undefined) return;
    tiltFrame = requestAnimationFrame(() => {
      tiltFrame = undefined;
      if (motionQuery.matches) return;
      const bounds = surface.getBoundingClientRect();
      const x = clamp((pointer.clientX - bounds.left) / bounds.width) - .5;
      const y = clamp((pointer.clientY - bounds.top) / bounds.height) - .5;
      const isHero = surface === hero;
      surface.style.setProperty('--tilt-x', `${-y * (isHero ? 6 : 10)}deg`);
      surface.style.setProperty('--tilt-y', `${x * (isHero ? 8 : 16)}deg`);
    });
  });
  surface.addEventListener('pointerleave', () => {
    cancelAnimationFrame(tiltFrame);
    tiltFrame = undefined;
    surface.style.setProperty('--tilt-x', '0deg');
    surface.style.setProperty('--tilt-y', '0deg');
  });
});
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open menu'); navigation.classList.remove('is-open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
addEventListener('resize', () => { if (innerWidth > 760) closeMenu(); });
let dialogTrigger;
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
  dialogTrigger = button;
  document.getElementById(button.dataset.open).showModal();
}));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => dialogTrigger?.focus());
});
const storageKey = 'akina-preview-interest';
const form = document.querySelector('#interest-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const status = document.querySelector('#form-status');
  try {
    localStorage.setItem(storageKey, JSON.stringify({ email: form.email.value.trim(), topic: form.topic.value }));
    status.textContent = 'Saved on this browser. You have not been subscribed and no email has been sent.';
    form.reset();
  } catch { status.textContent = 'This browser could not save your entry. No information was sent. Please allow local storage to try again.'; }
});
document.querySelector('#clear-data').addEventListener('click', () => {
  try {
    localStorage.removeItem(storageKey);
    document.querySelector('#privacy-status').textContent = 'Your saved interest has been removed from this browser.';
    document.querySelector('#form-status').textContent = '';
    form.reset();
  } catch { document.querySelector('#privacy-status').textContent = 'Storage is unavailable in this browser. Use your browser’s site-data controls to clear any saved entry.'; }
});
document.querySelector('#year').textContent = new Date().getFullYear();
updateScroll();
