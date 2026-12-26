// Bundled scripts execute once. Mount only on matching pages and release
// resources before Astro replaces the outgoing document.
export function onPage(selector: string, mount: () => void | (() => void)) {
  document.addEventListener('astro:page-load', () => {
    if (!document.querySelector(selector)) return;
    const cleanup = mount();
    if (cleanup) document.addEventListener('astro:before-swap', cleanup, { once: true });
  });
}
