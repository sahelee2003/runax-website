export function initGoldArches() {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-gold-arch]'));
  if (!nodes.length) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.dataset.archState = 'drawn';
        observer.unobserve(el);
      }
    },
    { threshold: 0.25, rootMargin: '0px 0px -8% 0px' },
  );

  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    el.dataset.archState = 'pending';
    if (inView) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.dataset.archState = 'drawn';
        });
      });
    } else {
      observer.observe(el);
    }
  }

  return () => {
    observer.disconnect();
    for (const el of nodes) {
      delete el.dataset.archState;
    }
  };
}
