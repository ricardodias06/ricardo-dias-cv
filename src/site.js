// Navegação ativa + topologia interativa. O site funciona sem este ficheiro.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const navLinks = [...document.querySelectorAll('.nav a[data-target]')];
  const svg = document.querySelector('.topology');
  const nodes = svg ? [...svg.querySelectorAll('.node')] : [];
  const links = svg ? [...svg.querySelectorAll('.link')] : [];
  let active = null;

  const navBar = document.querySelector('.nav nav');
  const paint = () => {
    navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.target === active));
    // Em ecrãs estreitos a barra desliza para mostrar a secção ativa.
    const on = navLinks.find((a) => a.dataset.target === active);
    if (on && navBar.scrollWidth > navBar.clientWidth) navBar.scrollTo({ left: on.getBoundingClientRect().left - navBar.getBoundingClientRect().left + navBar.scrollLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
    nodes.forEach((n) => n.classList.toggle('is-active', n.dataset.target === active));
    links.forEach((l) => l.classList.toggle('is-hot', l.dataset.target === active));
  };

  // Secção ativa = a que atravessa a faixa a meio do ecrã.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        active = e.target.id === 'top' ? null : e.target.id;
        paint();
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main > section').forEach((s) => io.observe(s));

  // No fim da página a última secção nunca chega a meio do ecrã: marca-a à mão.
  const last = navLinks.at(-1)?.dataset.target;
  addEventListener(
    'scroll',
    () => {
      if (last && innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && active !== last) {
        active = last;
        paint();
      }
    },
    { passive: true },
  );

  if (!svg) return;

  const tpl = svg.querySelector('.packet');
  const router = svg.querySelector('.router');
  const center = { x: +tpl.getAttribute('cx'), y: +tpl.getAttribute('cy') };
  const endOf = (t) => {
    const l = svg.querySelector(`.link[data-target="${t}"] line`);
    return { x: +l.getAttribute('x2'), y: +l.getAttribute('y2') };
  };
  const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);

  // Envia um "pacote" ao longo de um link.
  function send(target, { reverse = false, dur = 450, r = 5.5, done } = {}) {
    const a = reverse ? endOf(target) : center;
    const b = reverse ? center : endOf(target);
    const p = tpl.cloneNode();
    p.setAttribute('r', r);
    p.style.opacity = r < 5 ? 0.75 : 1;
    svg.insertBefore(p, router);
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = ease(k);
      p.setAttribute('cx', (a.x + (b.x - a.x) * e).toFixed(1));
      p.setAttribute('cy', (a.y + (b.y - a.y) * e).toFixed(1));
      if (k < 1) requestAnimationFrame(step);
      else {
        p.remove();
        done?.();
      }
    };
    requestAnimationFrame(step);
  }

  for (const node of nodes) {
    const t = node.dataset.target;
    const link = svg.querySelector(`.link[data-target="${t}"]`);
    node.addEventListener('mouseenter', () => link.classList.add('is-hot'));
    node.addEventListener('mouseleave', () => link.classList.toggle('is-hot', t === active));
    node.addEventListener('focus', () => link.classList.add('is-hot'));
    node.addEventListener('blur', () => link.classList.toggle('is-hot', t === active));

    node.addEventListener('click', (ev) => {
      const section = document.getElementById(t);
      if (!section) {
        if (!reduce) send(t); // nó do PDF: o download segue normalmente
        return;
      }
      ev.preventDefault();
      // Sem history.replaceState: no Chromium cancela o scroll suave a meio.
      const go = () => section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      if (reduce) return go();
      send(t, {
        done: () => {
          node.classList.remove('flash');
          void node.getBBox();
          node.classList.add('flash');
          setTimeout(go, 120);
        },
      });
    });
  }

  // Tráfego de fundo, só quando a topologia está visível.
  if (reduce) return;
  let visible = false;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(svg);
  setInterval(() => {
    if (!visible || document.hidden) return;
    const t = links[Math.floor(Math.random() * links.length)].dataset.target;
    send(t, { reverse: Math.random() < 0.5, dur: 1100, r: 3.8 });
  }, 1400);
})();
