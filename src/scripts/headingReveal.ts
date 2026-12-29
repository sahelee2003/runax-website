import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

const HEADING_SELECTOR = '[data-hero-headline], main h1, main h2:not(article h2)';

export function initHeadingReveals() {
  const splits = new Set<SplitText>();
  const activeSplits = new WeakMap<Element, SplitText>();
  const ctx = gsap.context(() => {});
  const animated = new WeakSet<Element>();
  let disposed = false;

  function revealHeading(el: Element) {
    if (disposed || animated.has(el) || !el.isConnected) return;
    if (!el.textContent?.trim()) return;
    animated.add(el);

    const run = () => {
      if (disposed || !el.isConnected) return;
      // Don't split a heading that belongs to a currently hidden hero slide
      const slide = el.closest('[data-hero-slide]');
      if (slide && slide.getAttribute('aria-hidden') === 'true') {
        animated.delete(el);
        return;
      }

      const previous = activeSplits.get(el);
      if (previous) {
        previous.revert();
        splits.delete(previous);
        activeSplits.delete(el);
      }

      const split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
      });
      splits.add(split);
      activeSplits.set(el, split);

      if (!split.lines.length) {
        split.revert();
        splits.delete(split);
        activeSplits.delete(el);
        return;
      }

      // Give descenders (g, y, p, j) room inside line masks during motion
      gsap.set(split.masks, {
        paddingBottom: '0.12em',
        marginBottom: '-0.12em',
      });

      ctx.add(() => {
        gsap.from(split.lines, {
          yPercent: 115,
          opacity: 0,
          duration: 0.68,
          ease: 'power3.out',
          stagger: 0.14,
          onComplete: () => {
            if (activeSplits.get(el) === split) {
              split.revert();
              splits.delete(split);
              activeSplits.delete(el);
            }
          },
        });
      });
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(run);
    } else {
      run();
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const slide = entry.target.closest('[data-hero-slide]');
        if (slide && slide.getAttribute('aria-hidden') === 'true') continue;
        observer.unobserve(entry.target);
        revealHeading(entry.target);
      }
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(HEADING_SELECTOR).forEach((el) => {
    const slide = el.closest('[data-hero-slide]');
    if (slide) {
      if (slide.getAttribute('aria-hidden') !== 'true') {
        revealHeading(el);
      }
    } else {
      observer.observe(el);
    }
  });

  // Replay line-by-line reveal when the hero carousel switches slides
  const slideObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== 'attributes' || mutation.attributeName !== 'aria-hidden') continue;
      const slide = mutation.target as Element;
      if (slide.getAttribute('aria-hidden') === 'false') {
        const headline = slide.querySelector('[data-hero-headline]');
        if (headline) {
          animated.delete(headline);
          revealHeading(headline);
        }
      }
    }
  });

  document.querySelectorAll('[data-hero-slide]').forEach((slide) => {
    slideObserver.observe(slide, { attributes: true, attributeFilter: ['aria-hidden'] });
  });

  return () => {
    disposed = true;
    observer.disconnect();
    slideObserver.disconnect();
    ctx.revert();
    splits.forEach((split) => split.revert());
    splits.clear();
  };
}
