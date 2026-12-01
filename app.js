document.documentElement.classList.add('js');
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const story = document.querySelector('.science-story');
const sticky = document.querySelector('.story-sticky');
const chapters = [...document.querySelectorAll('[data-chapter]')];
const panels = [...document.querySelectorAll('[data-step]')];
let current = -1;
let framePending = false;
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
function setChapter(index) {
  if (current === index) return;
  current = index;
  sticky.dataset.active = index;
  document.querySelector('.story-count').textContent = `0${index + 1} / 03`;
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
  const rect = story.getBoundingClientRect();
  const progress = clamp(-rect.top / Math.max(1, story.offsetHeight - innerHeight));
  sticky.style.setProperty('--story', progress.toFixed(4));
  setChapter(Math.min(2, Math.floor(progress * 3)));
  const pageRange = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('.reading-progress').style.transform = `scaleX(${clamp(scrollY / Math.max(1, pageRange))})`;
  const hero = document.querySelector('.hero-art');
  if (hero && !motionQuery.matches) {
    const heroProgress = clamp(scrollY / Math.max(1, innerHeight));
    hero.style.setProperty('--scroll-turn', `${heroProgress * -10}deg`);
    hero.style.setProperty('--scroll-lift', `${heroProgress * -30}px`);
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
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } });
  }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else document.querySelectorAll('.reveal').forEach(element => element.classList.add('in-view'));
document.querySelectorAll('.hero-art, .product-visual').forEach(surface => {
  surface.addEventListener('pointermove', event => {
    if (motionQuery.matches || event.pointerType !== 'mouse') return;
    const bounds = surface.getBoundingClientRect();
    const x = clamp((event.clientX - bounds.left) / bounds.width, 0, 1) - .5;
    const y = clamp((event.clientY - bounds.top) / bounds.height, 0, 1) - .5;
    surface.style.setProperty('--tilt-x', `${-y * 10}deg`);
    surface.style.setProperty('--tilt-y', `${x * 16}deg`);
  });
  surface.addEventListener('pointerleave', () => {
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
const updatesDialog = document.querySelector('#updates-dialog');
const launchPromptKey = 'akina-launch-prompt-shown';
let showLaunchPrompt = true;
try {
  showLaunchPrompt = !sessionStorage.getItem(launchPromptKey);
} catch { /* The prompt can still open when session storage is unavailable. */ }
try {
  showLaunchPrompt = showLaunchPrompt && !localStorage.getItem(storageKey);
} catch { /* The form handles unavailable local storage on submit. */ }
if (showLaunchPrompt) {
  updatesDialog.showModal();
  try {
    sessionStorage.setItem(launchPromptKey, '1');
  } catch { /* A reload may show the prompt again. */ }
}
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

// Chad's introduction rotates only while visible and idle. Controls remain manual
// for reduced motion; hover, keyboard focus, and hidden tabs suspend rotation.
(() => {
  const carousel = document.querySelector('.trust-carousel');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.trust-panel')];
  const selectors = [...carousel.querySelectorAll('[data-trust-slide]')];
  const playButton = carousel.querySelector('.trust-play');
  const announcement = carousel.querySelector('.trust-announcement');
  const slideNames = ['The supplement', 'Meet Chad', 'Benefits'];
  let index = 0;
  let timer;
  let rotationRequested = !motionQuery.matches;
  let visible = !('IntersectionObserver' in window);
  let hovered = false;
  let focused = false;

  function scheduleRotation() {
    clearTimeout(timer);
    if (rotationRequested && visible && !hovered && !focused && !document.hidden) {
      timer = setTimeout(() => { showSlide(index + 1); }, 12000);
    }
  }
  function updatePlayButton() {
    playButton.textContent = rotationRequested ? 'Pause Ⅱ' : 'Play ▷';
    playButton.setAttribute('aria-label', rotationRequested ? 'Pause automatic slide rotation' : 'Start automatic slide rotation');
    scheduleRotation();
  }
  function showSlide(next, manual = false) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; slide.inert = i !== index; slide.setAttribute('aria-hidden', String(i !== index)); });
    selectors.forEach((selector, i) => {
      selector.classList.toggle('is-active', i === index);
      if (i === index) selector.setAttribute('aria-current', 'true');
      else selector.removeAttribute('aria-current');
    });
    carousel.querySelector('.trust-current').textContent = `0${index + 1} / 03`;
    carousel.querySelector('.trust-track i').style.width = `${(index + 1) / slides.length * 100}%`;
    if (manual) announcement.textContent = `${index + 1} of 3: ${slideNames[index]}`;
    scheduleRotation();
  }
  selectors.forEach((selector, i) => selector.addEventListener('click', () => showSlide(i, true)));
  carousel.querySelector('.trust-prev').addEventListener('click', () => showSlide(index - 1, true));
  carousel.querySelector('.trust-next').addEventListener('click', () => showSlide(index + 1, true));
  playButton.addEventListener('click', () => { rotationRequested = !rotationRequested; updatePlayButton(); });
  carousel.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; scheduleRotation(); } });
  carousel.addEventListener('pointerleave', () => { hovered = false; scheduleRotation(); });
  carousel.addEventListener('focusin', () => { focused = true; scheduleRotation(); });
  carousel.addEventListener('focusout', event => { if (!carousel.contains(event.relatedTarget)) { focused = false; scheduleRotation(); } });
  carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(index + (event.key === 'ArrowRight' ? 1 : -1), true);
    }
  });
  document.addEventListener('visibilitychange', scheduleRotation);
  motionQuery.addEventListener('change', () => { rotationRequested = !motionQuery.matches; updatePlayButton(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; scheduleRotation(); }, { threshold: .25 }).observe(carousel);
  }
  showSlide(0);
  updatePlayButton();
})();
