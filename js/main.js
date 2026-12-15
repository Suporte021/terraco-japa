(() => {
  const $ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.getElementById('bar'), burger = document.querySelector('.burger'), nav = document.getElementById('menu');
  const toggle = o => { burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); nav.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.onclick = () => toggle(burger.getAttribute('aria-expanded') !== 'true');
  $('a', nav).forEach(a => a.onclick = () => toggle(false));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
  // reveal
  const els = $('.rv');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(e => e.classList.add('on'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .12 }); els.forEach(e => io.observe(e)); }
  // header + parallax
  const par = $('[data-par]'); let t = false;
  const upd = () => { bar.classList.toggle('scrolled', scrollY > 40); if (!reduce) par.forEach(p => p.style.transform = `translate3d(0,${scrollY * p.dataset.par}px,0)`); t = false; };
  addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  // carrosséis
  // carrossel infinito: duplica os cards e volta ao início sem salto visível
  const loops = $('.car.sq');
  loops.forEach(c => { [...c.children].forEach(n => { const k = n.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.classList.add('on'); c.appendChild(k); }); });
  const half = c => { const n = c.children.length / 2; return c.children[n].offsetLeft - c.children[0].offsetLeft; };
  const jump = (c, d) => { c.style.scrollSnapType = 'none'; c.scrollLeft += d; c.style.scrollSnapType = ''; };
  const norm = c => { const w = half(c); if (c.scrollLeft >= w) jump(c, -w); else if (c.scrollLeft <= 0) jump(c, w); };
  const step = (c, d) => { norm(c); const k = [...c.children], pos = x => x.offsetLeft - k[0].offsetLeft;
    const t = d > 0 ? k.find(x => pos(x) > c.scrollLeft + 2) : [...k].reverse().find(x => pos(x) < c.scrollLeft - 2);
    if (t) c.scrollTo({ left: pos(t), behavior: 'smooth' }); };
  $('.arrows').forEach(a => { const c = document.getElementById(a.dataset.for), [p, n] = $('button', a);
    p.onclick = () => step(c, -1);
    n.onclick = () => step(c, 1); });
  $('.car').forEach(c => { if (reduce) return; let hold = false, vis = false;
    ['mouseenter','focusin','touchstart','pointerdown'].forEach(e => c.addEventListener(e, () => hold = true, { passive: true }));
    ['mouseleave','focusout','touchend'].forEach(e => c.addEventListener(e, () => setTimeout(() => hold = false, 2500)));
    new IntersectionObserver(es => vis = es[0].isIntersecting).observe(c);
    setInterval(() => { if (hold || !vis) return; step(c, 1); }, 3200); });
  loops.forEach(c => { let t; c.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const w = half(c); if (c.scrollLeft >= w) jump(c, -w); }, 120); }, { passive: true }); });
  // galeria filtrável
  $('.chips button').forEach(b => b.onclick = () => {
    $('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('.gal-grid>div').forEach(d => d.classList.toggle('hide', b.dataset.f !== 'all' && d.dataset.c !== b.dataset.f)); });
  document.getElementById('ano').textContent = new Date().getFullYear();
})();
