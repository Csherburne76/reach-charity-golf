(() => {
  const nav = document.querySelector('nav');
  if (nav) {
    const updateNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;

  // Read the scholarship amount from the page so edits only happen in HTML.
  function countUp(group) {
    const counters = [];
    for (const amount of group.querySelectorAll('.amount')) {
      const label = amount.textContent.trim();
      if (!/^\$[\d,]+$/.test(label)) continue;
      const total = Number(label.slice(1).replaceAll(',', ''));
      if (!Number.isFinite(total)) continue;
      const display = document.createElement('span');
      display.className = 'counting';
      display.setAttribute('aria-hidden', 'true');
      amount.append(display);
      counters.push({ display, total });
    }

    const dollars = new Intl.NumberFormat('en-US', {
      style: 'currency', currency: 'USD', maximumFractionDigits: 0
    });
    const start = performance.now();
    function draw(now) {
      const progress = Math.min((now - start) / 850, 1);
      if (progress >= 1 || reduced.matches) {
        counters.forEach(({ display }) => display.remove());
        return;
      }
      const fraction = 1 - (1 - progress) ** 3;
      for (const { display, total } of counters) {
        display.textContent = dollars.format(total * fraction);
      }
      requestAnimationFrame(draw);
    }
    draw(start);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (element.matches('.milestones')) countUp(element);
      else element.classList.add('entered');
    }
  }, { threshold: .08 });

  // Stagger siblings that arrive together, with a short cap for long lists.
  for (const selector of ['.schedule-item', '.gold-sponsors li', '.specialty-sponsors > div', '.tier-card']) {
    document.querySelectorAll(selector).forEach((element, i) => {
      element.style.setProperty('--delay', Math.min(i, 4) * 55 + 'ms');
      observer.observe(element);
    });
  }
  document.querySelectorAll('.milestones, .prize-frame, .title-sponsor, .hole-sponsors')
    .forEach(element => observer.observe(element));

  reduced.addEventListener('change', () => observer.disconnect(), { once: true });
})();
