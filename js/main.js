// Mobile menu, output carousels and the photo gallery. No dependencies.
{
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('menu');
  const toggle = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); burger.focus(); }
  });

  for (const box of document.querySelectorAll('.carousel')) {
    const slides = [...box.children];
    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
    const go = (i, dir) => {
      const slide = slides[i];
      if (!slide) return;
      box.scrollTo({ left: i * step(), behavior: 'instant' });
      // keep keyboard focus on the slide that is now visible
      const same = slide.querySelector(`[data-go="${dir}"]`);
      (same.disabled ? slide.querySelector('button:not(:disabled)') : same).focus({ preventScroll: true });
    };
    slides.forEach((slide, i) => {
      for (const b of slide.querySelectorAll('[data-go]')) b.addEventListener('click', () => go(i + Number(b.dataset.go), b.dataset.go));
    });
    box.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      go(Math.round(box.scrollLeft / step()) + d, String(d));
    });
  }

  // Photo gallery on About: every photo gets a position relative to the middle one, so it never ends
  for (const box of document.querySelectorAll('.gallery')) {
    const items = [...box.querySelectorAll('li')];
    const n = items.length;
    const half = Math.floor(n / 2);
    let at = 0;
    const place = () => items.forEach((li, i) => {
      const d = ((i - at + half) % n + n) % n - half;            // ... -2 -1 0 1 2 ...
      const far = Math.abs(d);
      li.classList.toggle('jump', Math.abs(d - (li.d ?? d)) > half);  // no slide when it wraps around
      li.classList.toggle('on', d === 0);
      li.setAttribute('aria-hidden', d !== 0);
      li.style.transform = d === 0 ? 'none'
        : `translateX(calc(${Math.sign(d)} * (var(--w) * ${0.84 + (far - 1) * 0.68} + var(--g) * ${far}))) scale(var(--small))`;
      li.d = d;
    });
    const move = step => { at = ((at + step) % n + n) % n; place(); };
    for (const b of box.querySelectorAll('[data-step]')) b.addEventListener('click', () => move(Number(b.dataset.step)));
    items.forEach(li => li.addEventListener('click', () => { if (li.d) move(li.d); }));
    box.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) { e.preventDefault(); move(step); }
    });
    let x0 = null;
    box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    });
    place();
  }
}
