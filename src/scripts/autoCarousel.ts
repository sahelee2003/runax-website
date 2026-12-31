export function initAutoCarousels(delayMs = 1500): () => void {
  const tracks = Array.from(document.querySelectorAll<HTMLElement>('[data-auto-carousel]'));
  if (!tracks.length) return () => {};

  const cleanups: Array<() => void> = [];

  for (const track of tracks) {
    let timer: ReturnType<typeof setInterval> | undefined;
    let paused = false;

    const stepWidth = () => {
      const card = Array.from(track.children).find(
        (el): el is HTMLElement => el instanceof HTMLElement && !el.hidden && el.offsetParent !== null,
      );
      if (!card) return 280;
      const gap = parseFloat(getComputedStyle(track).columnGap || '16');
      return card.getBoundingClientRect().width + gap;
    };

    const tick = () => {
      if (paused) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 4) return;
      if (track.scrollLeft >= maxScroll - 4) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: stepWidth(), behavior: 'smooth' });
      }
    };

    const start = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(tick, delayMs);
    };

    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);
    track.addEventListener('focusin', pause);
    track.addEventListener('focusout', resume);
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('touchend', resume, { passive: true });
    track.addEventListener('touchcancel', resume, { passive: true });

    start();

    cleanups.push(() => {
      if (timer) clearInterval(timer);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
      track.removeEventListener('focusin', pause);
      track.removeEventListener('focusout', resume);
      track.removeEventListener('touchstart', pause);
      track.removeEventListener('touchend', resume);
      track.removeEventListener('touchcancel', resume);
    });
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}
