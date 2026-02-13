---
trigger: always_on
---

* Mobile-first CSS: Start with base styles, then `sm:`, `md:`, `lg:`, `xl:` breakpoints.
* Use Tailwind CSS or CSS Grid/Flexbox: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
* Fluid typography: `text-sm sm:text-base md:text-lg lg:text-xl` (no fixed px).
* Responsive spacing: `p-4 sm:p-6 md:p-8`, `gap-2 sm:gap-4 lg:gap-6`.
* Touch targets ≥48px: `min-h-[48px] min-w-[48px] p-4`.
* Viewport units: `h-screen`, `w-full`, `aspect-video` for media.
* Breakpoint-aware components: `MobileNav`, `DesktopNav`, `TabletSidebar`.
* Container queries: `@container (min-width: 400px) { .card { grid-template-columns: 1fr 1fr; } }`.
* Responsive images: `<Image src="..." sizes="(max-width: 768px) 100vw, 50vw" />`.
* Dark mode: `dark:bg-gray-900 dark:text-white` + `prefers-color-scheme`.
* Example: Replace fixed-width layout with: