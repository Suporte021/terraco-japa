(() => {
  const $ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.getElementById('bar'), burger = document.querySelector('.burger'), nav = document.getElementById('menu');
  const toggle = o => {
    burger.setAttribute('aria-expanded', o);
    burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('open', o);
    document.body.classList.toggle('menu-aberto', o);
    document.body.style.overflow = o ? 'hidden' : '';
  };
  burger.onclick = () => toggle(burger.getAttribute('aria-expanded') !== 'true');
  $('a', nav).forEach(a => a.onclick = () => toggle(false));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));

  // fundo desfocado das fotos, usando o mesmo arquivo da imagem principal
  $('.ph.fit').forEach(ph => {
    const img = ph.querySelector('img');
    if (!img || ph.querySelector('.ph-fill')) return;
    const fill = img.cloneNode();
    fill.alt = '';
    fill.setAttribute('aria-hidden', 'true');
    fill.classList.add('ph-fill');
    ph.insertBefore(fill, img);
  });

  // revelar seções ao rolar
  const els = $('.rv');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(e => e.classList.add('on'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    }), { threshold: .12 });
    els.forEach(e => io.observe(e));
  }

  // cabeçalho + paralaxe
  const par = $('[data-par]'); let ticking = false;
  const upd = () => {
    bar.classList.toggle('scrolled', scrollY > 40);
    if (!reduce) par.forEach(p => p.style.transform = `translate3d(0,${scrollY * p.dataset.par}px,0)`);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();

  // carrosséis: um card por vez, sem clonar fotos e sem salto no fim
  const cardStep = c => {
    const card = c.querySelector('.card');
    if (!card) return c.clientWidth * 0.8;
    const styles = getComputedStyle(c);
    return card.getBoundingClientRect().width + parseFloat(styles.columnGap || styles.gap || 0);
  };
  const maxScroll = c => Math.max(0, c.scrollWidth - c.clientWidth);
  const go = (c, dir) => {
    const max = maxScroll(c);
    const next = Math.min(max, Math.max(0, c.scrollLeft + dir * cardStep(c)));
    c.scrollTo({ left: next, behavior: reduce ? 'auto' : 'smooth' });
  };

  $('.arrows').forEach(box => {
    const car = document.getElementById(box.dataset.for);
    const [prev, next] = $('button', box);
    prev.onclick = () => go(car, -1);
    next.onclick = () => go(car, 1);
  });

  $('.car').forEach(car => {
    if (reduce) return;
    let paused = false;
    let resumeTimer = 0;
    let visible = false;
    const pause = (ms = 8000) => {
      paused = true;
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { paused = false; }, ms);
    };
    const hold = () => { paused = true; clearTimeout(resumeTimer); };
    const release = () => pause(8000);

    car.addEventListener('pointerdown', hold, { passive: true });
    car.addEventListener('pointerup', release, { passive: true });
    car.addEventListener('pointercancel', release, { passive: true });
    car.addEventListener('touchstart', hold, { passive: true });
    car.addEventListener('touchend', release, { passive: true });
    car.addEventListener('wheel', () => pause(8000), { passive: true });
    car.addEventListener('mouseenter', hold);
    car.addEventListener('mouseleave', release);
    car.addEventListener('focusin', hold);
    car.addEventListener('focusout', release);
    const arrows = document.querySelector(`.arrows[data-for="${car.id}"]`);
    if (arrows) {
      arrows.addEventListener('pointerdown', () => pause(8000));
      arrows.addEventListener('focusin', hold);
      arrows.addEventListener('focusout', release);
    }

    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(car);

    setInterval(() => {
      if (paused || !visible) return;
      if (car.scrollLeft >= maxScroll(car) - 4) {
        car.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        go(car, 1);
      }
    }, 3200);
  });

  // galeria filtrável
  $('.chips button').forEach(b => b.onclick = () => {
    $('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('.gal-grid>div').forEach(d => d.classList.toggle('hide', b.dataset.f !== 'all' && d.dataset.c !== b.dataset.f));
  });
  document.getElementById('ano').textContent = new Date().getFullYear();
})();
