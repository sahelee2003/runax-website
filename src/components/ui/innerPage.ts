export const palette = '[--brand:#2d2b75] [--brand-deep:#1e1666] [--brand-dark:#120d42] [--gold:#ed1c24] [--gold-light:#c0121a]';

export const innerPage = `about-page ${palette} [--space:clamp(2.8rem,5vw,5.25rem)] [--gap:clamp(1rem,2vw,2rem)] text-(--body-text) text-[1rem] sm:text-[1.0625rem] leading-[1.78]`;

export const sectionLinks = `about-links border-b border-(--line) bg-(--surface)
  [&_a]:border-b-[3px] [&_a]:border-transparent [&_a]:py-[.85rem] [&_a]:text-[.9rem] [&_a]:font-bold
  lg:[&_a]:py-5 lg:[&_a]:text-[.95rem]
  [&_a:hover]:border-(--brand-red) [&_a:hover]:text-(--brand)!
  [&_a[aria-current]]:border-(--brand-red) [&_a[aria-current]]:text-(--brand-red)!`;

export const linksRow = 'container mx-auto flex flex-wrap items-center gap-y-0 gap-x-4 px-4 sm:gap-x-[clamp(1.1rem,3.6vw,4.5rem)]';
export const headingAccent = 'before:mb-4 before:block before:h-[3px] before:w-12 before:rounded-full before:bg-(--brand-red)';

export const overviewGrid = `overview container mx-auto grid grid-cols-1 gap-[5vw] px-4 py-(--space) lg:grid-cols-[1fr_3.4fr]
  [&_article]:min-w-0 [&_section+section]:mt-(--space) [&_section+section]:border-t
  [&_section+section]:border-t-(--line) [&_section+section]:pt-(--space)
  [&_section>h2]:before:mb-4 [&_section>h2]:before:block [&_section>h2]:before:h-[3px]
  [&_section>h2]:before:w-12 [&_section>h2]:before:rounded-full [&_section>h2]:before:bg-(--brand-red)`;

export const overviewNav = `overview-nav self-start lg:sticky lg:top-28 max-lg:flex max-lg:flex-wrap max-lg:gap-[.4rem_1.1rem]
  [&_a]:flex [&_a]:items-center [&_a]:justify-between [&_a]:border-b [&_a]:border-(--line)
  [&_a]:py-[.9rem] [&_a]:text-[.95rem] [&_a]:font-bold
  max-lg:[&_a]:gap-[.4rem] max-lg:[&_a]:py-[.6rem] [&_svg]:text-(--brand-red) [&_a:hover]:text-(--brand-red)!`;

export const applySection = 'about-apply py-(--space) text-(--body-text) [&_h2]:max-w-[28ch]';
export const applyWithImage = `${applySection} bg-(--surface) bg-blend-screen bg-cover bg-center`;
export const applyRow = 'container mx-auto flex flex-wrap items-center justify-between gap-4 px-4';
