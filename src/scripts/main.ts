/**
 * FSG — progressive enhancement. Everything works without this file:
 * content is visible, anchors navigate, the form posts natively.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Header state ------------------------------------------------- */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none;';
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', !e.isIntersecting)).observe(sentinel);
}

/* ---------- Mobile menu --------------------------------------------------- */
function initMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!toggle || !menu) return;
  const label = toggle.querySelector<HTMLElement>('[data-menu-label]');
  const links = menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]');
  const desktop = window.matchMedia('(min-width: 60em)');

  const setOpen = (open: boolean, focusToggle = true) => {
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? toggle.dataset.labelClose! : toggle.dataset.labelOpen!;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      links[0]?.focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      const done = () => { if (!menu.classList.contains('is-open')) menu.hidden = true; };
      reduceMotion.matches ? done() : setTimeout(done, 700);
      if (focusToggle) toggle.focus({ preventScroll: true });
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((a) => a.addEventListener('click', () => setOpen(false, false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
    // Keep focus inside the open dialog-like menu (toggle + links).
    if (e.key === 'Tab' && toggle.getAttribute('aria-expanded') === 'true') {
      const items = [toggle, ...Array.from(links)];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    }
  });
  desktop.addEventListener('change', (e) => { if (e.matches) setOpen(false, false); });
}

/* ---------- Reveal moments (Vision image, For Owners curtain) --------------- */
function initReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-curtain]');
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    els.forEach((el) => el.classList.add('is-revealed'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-revealed'); io.unobserve(e.target); }
    }),
    { rootMargin: '0px 0px -18% 0px', threshold: 0.05 },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Signature: scroll-linked continuity ---------------------------- */
function initSignature() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const sig = hero?.querySelector<HTMLElement>('[data-signature]');
  if (!hero || !sig || reduceMotion.matches) return;
  let visible = true;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = hero.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
    sig.style.setProperty('--sig-p', p.toFixed(4));
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
  window.addEventListener('scroll', () => {
    if (visible && !ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ---------- Contact form ------------------------------------------------- */
function initForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.field__input'));

  const messageFor = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const v = el.validity;
    if (v.valueMissing) return el.dataset.errorRequired ?? '';
    if (v.typeMismatch) return el.dataset.errorType ?? '';
    if (v.patternMismatch) return el.dataset.errorPattern ?? '';
    return '';
  };
  const validate = (el: HTMLInputElement | HTMLTextAreaElement) => {
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) el.value = el.value.replace(/^\s+$/, '');
    const msg = el.checkValidity() ? '' : messageFor(el);
    const out = form.querySelector<HTMLElement>(`[data-error-for="${el.id}"]`);
    if (out) out.textContent = msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  fields.forEach((el) => {
    el.addEventListener('blur', () => { if (el.value || el.getAttribute('aria-invalid') === 'true') validate(el); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(el); });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = fields.filter((el) => !validate(el));
    status.removeAttribute('data-state');
    if (invalid.length) {
      status.dataset.state = 'error';
      status.textContent = form.dataset.msgSummary ?? '';
      invalid[0].focus();
      return;
    }
    status.textContent = form.dataset.msgSending ?? '';
    submit.setAttribute('aria-disabled', 'true');
    submit.disabled = true;
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      fields.forEach((el) => el.removeAttribute('aria-invalid'));
      status.dataset.state = 'success';
      status.textContent = form.dataset.msgSuccess ?? '';
    } catch {
      status.dataset.state = 'error';
      status.textContent = form.dataset.msgFailure ?? '';
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-disabled');
    }
  });
}

initHeader();
initMenu();
initReveals();
initSignature();
initForm();
