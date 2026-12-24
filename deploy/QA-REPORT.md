# PROLOERA V2 — QA report

## Verified in this environment

- Production TypeScript + Vite build passed.
- 8 route-render/API smoke checks passed, including absent admin route, separate homepage content, successful mocked enquiry receipt, rejected input and offline handling.
- 11 canonical public route files verified: prerendered headings, metadata, social image, sitemap and robots.txt. 18 unique href values inspected; internal links resolve to generated public routes. The supplied Instagram URL is included, but external account accessibility was not independently verified.
- Chrome desktop production preview rendered successfully, including home and direct service URL; verified navigation, service quote preselection, independent FAQ interaction, and no application console errors on the tested production screens.
- Chrome responsive preview tested using 390×844 and 320×740 iframe viewports (375px and 305px content widths with desktop scrollbars). The mobile menu, services, FAQ and contact layouts were checked. Horizontal overflow was found and fixed; both measured content widths equaled scroll widths after the fix.
- Production preview navigation measured 1549 ms and 1557 ms in the two concurrently loaded mobile-width frames, using the local preview browser. This is an observed preview load-event measurement (not LCP or a guaranteed public-internet result). Development preview had been 3330 and 3517 ms.
- Build budget: approximately 147.4 KiB initial gzip-estimated HTML/CSS/JS and WebP hero/logo. The initial page uses a 41 KiB hero and 6.7 KiB logo instead of the previous full 95 KiB banner; the about banner has independent responsive versions. Actual transfer depends on hosting compression and caching.
- npm audit, including development dependencies, returned zero known vulnerabilities in the registry audit at the time of testing. This is not a full penetration test or security guarantee.
- Static hosting header configuration generated and inspected. HTTPS and header enforcement on a live server are not verified yet.
- No invented portfolio, customer reviews, staff, contact details or business statistics.

## Pending or deliberately not provisioned

- Safari/WebKit and actual physical mobile device tests: the available test browser was Chrome. Use the checklist on a Mac/iPhone and Android before public launch.
- Production domain deploy and TLS certificate/redirect, live security headers, real network speed and Core Web Vitals.
- Real Django API end-to-end execution, enforcement of authentication/access controls where applicable and abuse prevention.
- Google Analytics property, measurement ID and Realtime verification; domain email provisioning; DNS ownership verification; Google Search Console sitemap submission and indexing.
- Actual messaging/social link-preview fetch by third-party services after the website is publicly reachable.
