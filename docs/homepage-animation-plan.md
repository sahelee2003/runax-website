# Indian IHM homepage animation plan

Status — review draft, 18 December 2026. Scope sirf homepage / hai. Existing red, navy aur white design, content, URLs, CTA order aur original alumni photos same rahenge.

## Experience

Hero turant readable ho. About se golden plane student ki journey ko guide kare aur enquiry form ke paas land kare. Har section mein pehle readable content, phir ek visual detail par focus rahe. User scroll speed aur direction control kare. Koi preloader, auto-scroll, section pinning ya forced pause nahi.

## Current build ka audit

- src/pages/index.astro mein ten sections hain. Header aur footer shared layout se aate hain.
- src/scripts/homeMotion.ts mein GSAP hero entry, programme hover, About orbit, Campus Life zoom aur Training parallax already hain. Inhe tune karna hai, duplicate triggers add nahi karne.
- src/scripts/scrollMotion.ts Lenis (autoRaf, lerp 0.12, syncTouch false), anchor handling aur one-time IntersectionObserver reveals share karta hai. Current default reveal 20px, 580ms, opacity 0.32 se start hota hai. Other layouts bhi is helper ko use karte hain.
- src/scripts/homeFlight.ts mein sampled SVG path, 0.38s scrub aur resize refresh hai. Flight positions document layout par depend karti hain. FAQ height change, viewport resize aur font load important cases hain.
- Header ka glass transition, ChefButton ka cloche icon, FAQ aur alumni navigation component level par hain. src/styles/motion.css mein 200ms page transition aur reduced-motion rules hain.

## Motion rules

| Type | Desktop | Touch aur small screens |
| --- | --- | --- |
| First view | Hero sequence 750–850ms total, overlapping | 450–550ms total |
| Heading | 12px rise, 420ms, power3.out | 6px, 300ms |
| Text aur cards | 16px rise, 480ms, opacity 0.55 se 1 | 8px, 340ms |
| Group reveal | 65ms gap, total delay max 220ms | Sirf visible items, 40ms gap, max 100ms |
| Hover aur focus | 180–320ms, existing chef lid 420ms | Tap feedback, no hover dependency |
| Scroll movement | ScrollTrigger scrub 0.35–0.6s, ease none | Touch scroll native, motion distance half |

- Heading aur cards viewport mein aate hi reveal hon. Tall section ko ek saath animate na karein. Fresh page load par already visible content ko flash ya re-hide na karein. Fast scroll mein visible item ko pending stagger se release karein.
- Entry sirf ek baar per page visit ho. Scroll back pe ring, plane aur parallax reverse ho sakte hain. Text, numbers aur CTA dobara hide na hon. Refresh at scroll position, direct hash aur back navigation par intro skip ho.
- Scroll reveal wrapper ko move kare. Hover child link ko aur image zoom nested media ko move kare. Ek element ke transform ko do independent animations control na karein.

## Section-by-section storyboard

| Section | Scroll aur interaction | Success check |
| --- | --- | --- |
| Header | Existing floating threshold, 220ms glass transition aur logo scale 0.82 retain karein. Dropdown aur drawer par native scroll chale. | Header height stable, keyboard focus visible, anchors navbar ke neeche clear. |
| Hero | Poster first paint par visible. Location, heading ki do lines aur description 80–100ms overlap ke saath settle hon. CTA start se clickable ho. Film click par hi chale. | H1 visible even before JS. No plane here. Explore Programmes correct anchor tak jaaye. |
| About | Main portrait pehle, inset portrait 80ms baad, 20+ glass badge 100ms baad softly settle ho. Existing orbit 360° scroll se linked rahe. | Face aur badge clear. Orbit aur plane same time par text distract na karein. |
| Our Programmes | Heading ke around ek smooth plane loop. Four cards left-to-right enter hon. Existing hover lift 6px, image scale 1.055 aur arrow 5px retain karein. | Focus aur hover same feedback dein. Mobile par next row tabhi reveal ho jab visible ho. |
| Why Choose Indian IHM | Checklist rows short stagger. Staircase cards bottom row se top tak rise karein. Optional number count-up 700ms, once, only approved figures. | Current stats DEV-only hain. Production without stats mein empty space ya missing target error na ho. Final values aur Up to qualifier accessible rahein. |
| Campus Life | Feature photo 1.06 se 1.0, side photos 1.04 se 1.0. Existing 1.09 zoom reduce karein. Navy glass caption stable rahe. | Chefs ke faces aur cooking action crop na hon. Text aur photo ek saath unnecessarily move na karein. |
| Training & Placements | Existing backdrop -7% se +7% desktop, touch pe ±3%. Navy overlay fixed within section. Glass cards 65ms stagger, hover image zoom max 1.05. | Background edges expose na hon. Brochure aur placement link immediately usable. |
| Our Alumni | Visible profiles first time reveal hon. Native horizontal snap aur buttons retain karein. No autoplay. | Horizontal swipe par vertical page jump na ho. Last profile tak navigation aur disabled arrows check karein. |
| Industry Speaks | Photo aur quote soft dissolve, 80ms offset. Quote ek block rahe. Glass name badge photo ke saath move kare. | Existing 452px desktop panel stable rahe. Portrait par plane aur trail overlap na ho. |
| FAQ | Heading reveal once. Open-close 360ms, colour fade 220ms. Existing exclusive details group retain karein. | Rapid toggle, Enter, Space aur #admission-process test karein. Last transition ke baad flight measure update ho. |
| Admissions CTA | Panel stable rakhein, inner copy aur form ko reveal karein. Plane land hone par ek baar 400ms subtle border highlight. | Input auto-focus na ho. Focus ring priority le. No fake submission feedback. |
| Footer | Contact strip aur visible columns 50ms stagger se dissolve hon. Back to top par hero intro replay na ho. | Mobile par har column readable ho aur keyboard focus top pe restore ho. |

## Golden plane choreography

1. About visual viewport mein aaye tab flight start. Reverse scroll par hero se pehle hide ho.
2. Programmes heading ko clear margin ke saath loop kare. Container ke bajay actual heading bounds se radius calculate karein. Abrupt direction changes avoid karne ke liye curves ke join par direction match karein.
3. Why Choose ki right-side tiles ke peeche aur Campus Life ke outer edge se route chale. Training cards, alumni portraits aur industry panel ko foreground mein rakhein.
4. FAQ mein right edge use karein. Open answer ke upar path nahi aana chahiye. CTA mein desktop par form ke left gap mein short loop aur nose email field ki taraf. Mobile par compact landing above form. Footer mein path extend na ho.
5. Existing 54px desktop aur 34px mobile plane se start karein. Narrow screens par loop simplify karein. Agar text overlap ho, us segment ki trail fade karein.
6. Current path rebuild har leg ke liye sampled points use karta hai. Profile first. Agar scroll frames expensive hain, measured paths cache karke stroke-dashoffset mask test karein. Dotted styling preserve karein. Resize aur FAQ transitions par repeated full refresh coalesce karein.

## Implementation order

| Phase | Kaam | Review gate |
| --- | --- | --- |
| 1 | Desktop aur mobile baseline recordings, hero timing, performance aur anchor tests capture karein. | Existing experience se before/after comparison ready. |
| 2 | Homepage-specific reveal options aur data attributes add karein. Shared helper defaults unchanged. Group timings ko ek jagah rakhein. | Hero, About, Programmes aur keyboard review. |
| 3 | Benefits, Campus Life, Training, Alumni aur Industry tune karein. | Desktop aur mobile slow scroll, fast scroll aur reverse review. |
| 4 | Final section heights ke baad plane route tune karein. FAQ, CTA landing aur footer verify karein. | Real layout mein full journey aur direct anchor tests pass. |
| 5 | Reduced motion, performance profiling aur production build check karein. | No new console errors, off-screen overflow, interaction regressions ya missing links. |

## Technical safeguards

- GSAP matchMedia mein home animations scope karein. Cleanup par timelines, observers, listeners aur Lenis instance release hon. Current autoRaf ke saath second ticker add na karein. Dropdown, drawer aur carousel gestures isolate karein.
- Transform aur opacity prefer karein. FAQ ki height animation local rakhein. Full-screen blur, background-position animation, persistent will-change aur infinite effects avoid karein. Koi extra animation dependency required nahi.
- JS ke bina text, links, image layout aur native FAQ usable ho. Reduced motion par plane, smooth scrolling, parallax, count-up aur stagger skip karein. ChefButton aur navbar immediate visual feedback dein.
- SEO text HTML mein rahe. Heading ko individual letters mein split na karein. Decorative SVG aria-hidden rahe. Counter changes screen reader ko announce na karein.
- Optional targets jaise missing campus film aur DEV-only stats ko guard karein. Animations fail hone par remaining sections visible rahein.

## QA checklist

- [ ] 320, 390, 768, 1024, 1280, 1440 aur 1536px widths. iOS Safari, Android Chrome aur desktop Chrome, Safari, Firefox where available.
- [ ] Fresh load, cached load, mid-page reload, fast wheel, touch flick, direction reversal, orientation change, browser back/forward.
- [ ] Test #about, #programmes, #advantages, #campus-life, #training-placements, #alumni, #industry-title, #faq, #admission-process, #admissions-heading, #footer, #top.
- [ ] Test keyboard-only navigation, mobile drawer, rapid FAQ switching, carousel swipe, form validation, CTA hover and touch, reduced motion toggle during scroll.
- [ ] Run npm run build and test production output with stats absent. Compare three mobile Lighthouse runs before and after. Target LCP ≤2.5s, CLS ≤0.1, field INP ≤200ms. Field targets need real traffic. Inspect frame drops and long tasks over 50ms during flight and FAQ interaction.
- [ ] Deliver short desktop and mobile scroll recordings plus list of remaining issues. No deployment in this plan.
