import { navigate } from 'astro:transitions/client';
import { gsap } from 'gsap';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export function initScrollMotion(
  anchorSelector: string,
  revealSelector: string,
  reveal: number | ((items: IntersectionObserverEntry[], velocity: number) => void) = 20,
) {
  const scroll = new Lenis({
    autoRaf: true,
    lerp: 0.12,
    syncTouch: false,
    prevent: (node) => node.matches('.nav-dropdown, .mobile-sheet, [data-slot="sheet-overlay"]'),
  });

  // Prevent a native jump competing with Lenis. Leave skip links and
  // modified clicks to the browser and keep the destination shareable.
  function onAnchor(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.currentTarget as HTMLAnchorElement;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== link.hash) {
      // Keep Astro's history entry and let Lenis handle the movement.
      const start = window.scrollY;
      void navigate(link.hash);
      scroll.scrollTo(start, { immediate: true, force: true });
    }
    // Re-sync after keyboard jumps and changes to the open FAQ row.
    if (scroll.actualScroll !== scroll.animatedScroll || link.hash === '#admission-process') scroll.resize();
    scroll.scrollTo(link.hash === '#top' ? 0 : target, {
      onComplete: () => target.focus({ preventScroll: true }),
    });
  }
  const anchors = document.querySelectorAll<HTMLAnchorElement>(anchorSelector);
  anchors.forEach(link => link.addEventListener('click', onAnchor));

  // Observe each card separately so mobile rows wait until they enter view.
  // Only start a tween on entry. Content always renders without JavaScript.
  const reveals = gsap.context(() => {});
  let initial = true;
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter(entry => entry.isIntersecting);
    const skip = initial && typeof reveal === 'function';
    initial = false;
    const targets = visible.map(entry => entry.target);
    if (!targets.length) return;
    targets.forEach(target => observer.unobserve(target));
    // A restored scroll position or a deep link must remain readable on first paint.
    if (skip) return;
    reveals.add(() => {
      if (typeof reveal === 'function') return reveal(visible, scroll.velocity);
      gsap.from(targets, {
        y: reveal, opacity: 0.32, duration: 0.58, ease: 'power3.out',
        stagger: { each: Math.min(0.075, 0.3 / targets.length) },
        clearProps: 'transform,opacity',
      });
    });
  });
  document.querySelectorAll(revealSelector).forEach(target => observer.observe(target));

  return () => {
    anchors.forEach(link => link.removeEventListener('click', onAnchor));
    observer.disconnect();
    reveals.revert();
    scroll.destroy();
  };
}
