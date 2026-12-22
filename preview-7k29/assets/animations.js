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
      const progress = Math.min((now - start) / 1600, 1);
      if (progress >= 1 || reduced.matches) {
        counters.forEach(({ display }) => display.remove());
        return;
      }
      const fraction = 1 - (1 - progress) ** 2;
      for (const { display, total } of counters) {
        display.textContent = dollars.format(total * fraction);
      }
      requestAnimationFrame(draw);
    }
    draw(start);
  }

  // Leave room below each entrance so it plays inside the viewport.
  const observer = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (element.matches('.milestones')) {
        countUp(element);
        continue;
      }

      // Only stagger items that entered together, not cards stacked on a phone.
      const group = element.parentElement;
      const index = groups.get(group) || 0;
      groups.set(group, index + 1);
      element.style.setProperty('--delay', Math.min(index, 4) * 115 + 'ms');
      element.classList.replace('waiting', 'entered');
    }
  }, { rootMargin: '0px 0px -96px 0px' });

  const targets = document.querySelectorAll(
    '.schedule-item, .gold-sponsors li, .specialty-sponsors > div, .tier-card, ' +
    '.milestones, .prize-frame, .title-sponsor, .hole-sponsors'
  );
  for (const element of targets) {
    if (!element.matches('.milestones')) element.classList.add('waiting');
    observer.observe(element);
  }

  reduced.addEventListener('change', () => {
    observer.disconnect();
    targets.forEach(element => element.classList.remove('waiting', 'entered'));
  }, { once: true });
})();
