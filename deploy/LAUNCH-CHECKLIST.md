# PROLOERA — launch checklist for proloera.in

This release is a local, independent React + TypeScript frontend. No hosting account, DNS record, TLS certificate, mail account or Google property has been changed. The Django backend remains a separate project and is not included.

## 1. Connect the Django API

Run Django locally on port 8000, with the public API paths in the project README. Copy .env.example to .env.local and set VITE_API_BASE_URL=/api/v1/ if using the matching Django routes.
Restart Vite. If you use a different Django route structure, edit src/lib/api.ts to match it.

For production, either serve the API under https://proloera.in/api/v1/ via a reverse proxy or set VITE_API_BASE_URL to the real HTTPS API origin and path. Configure the exact allowed frontend origin on Django. All VITE_ values are public; do not put SMTP passwords, Django SECRET_KEY or any private credentials here.

Backend launch prerequisites: DEBUG=False; unique environment-provided secret key; exact ALLOWED_HOSTS and CORS; proper trusted proxy settings; secure cookies where sessions are used; database backups; rate limits at the public edge; reject malformed requests; verify authorization for private routes; production ASGI/WSGI server instead of runserver. Test these on the actual deployed backend. The frontend alone cannot secure the backend.

## 2. HTTPS and browser connection security

After choosing hosting, point your website DNS at its verified destination using the records the provider supplies. Enable a publicly trusted certificate for proloera.in (and www.proloera.in if used), ensure both certificates validate, and choose https://proloera.in as the canonical address. Redirect every HTTP request to HTTPS, including www as appropriate.

This build generates dist/_headers (for compatible static hosts) and dist/security-headers.json (for other servers). Use them to serve the actual response headers: Content-Security-Policy, HSTS, nosniff, Referrer-Policy, DENY framing, and restricted camera/microphone/geolocation permissions. On hosts that do not support _headers, configure the equivalent via the hosting dashboard or web server. Apply HSTS only after HTTPS works; do not enable includeSubDomains until every relevant subdomain has HTTPS.

TLS certificates require control of the public domain and a hosting provider; localhost intentionally stays HTTP. Modern Chrome may show a connection-information icon rather than a literal padlock. The trusted HTTPS connection is what matters.

Verify after publish: a clean certificate chain, correct host, HTTP redirect, no mixed content, headers on relevant responses, and the live enquiry API using HTTPS. No production security guarantee is established by a local frontend test.

## 3. Performance and cross-browser checks

Build with npm run build; the bundled CSS and JS are minified. Deploy dist with gzip/Brotli, CDN or edge caching, immutable caching for fingerprinted JS/CSS (do not cache HTML permanently), and a nearby backend. The logo and hero are independently compressed WebP files; about images use responsive sizes. No third-party fonts block rendering.

After hosting, test https://proloera.in using https://pagespeed.web.dev/ on both mobile and desktop, and repeat in private windows. Target loading within three seconds under the agreed device/network test, and aim for LCP at or under 2.5 seconds. Live speed will depend on network, device, hosting and backend; no fixed time can be guaranteed for every visitor.

Chrome: open the live page, inspect the console, click the header/footer links, use the devtools mobile viewport widths 320, 390, 768 and desktop. Safari on macOS: open the live site, enable Develop menu in Safari settings, enter Responsive Design Mode, retest compact iPhone and laptop layouts, FAQ, back/forward, and service selection on the enquiry form. Use at least one actual Android and iPhone device before launch.

## 4. Google Analytics 4

Sign in at https://analytics.google.com/ and create a GA4 property for PROLOERA. Create a Web data stream with https://proloera.in. In Admin > Data streams, open the stream and copy its G- measurement ID. Under Enhanced measurement, turn off automatic history-based page views if using the included manual SPA page views; also disable automatic form interaction tracking unless its privacy handling is reviewed.

In the frontend environment configuration set VITE_GA_MEASUREMENT_ID to your actual ID, then build and deploy again. In a production build, the optional analytics consent prompt appears only when a valid ID is configured. The Google tag loads only after a visitor allows analytics. Declining or changing the choice disables further client-side measurements. The implementation sends route paths, not enquiry fields; review the analytics settings and the company's privacy notice before public launch.

Verify by visiting the live website, selecting Allow analytics, opening different pages and checking Realtime/DebugView in the correct GA4 property. Tracking is not activated in this delivery because no Measurement ID was supplied.

Official setup guide: https://support.google.com/analytics/answer/9304153

## 5. Google Search Console and link previews

After the public domain works, visit https://search.google.com/search-console and add a Domain property for proloera.in. Copy Google's verification TXT record to the domain registrar's DNS and verify ownership. Submit https://proloera.in/sitemap.xml using the Sitemaps report. Inspect the homepage and request indexing if appropriate.
The build generates sitemap.xml, robots.txt, individual route HTML with canonical URLs, titles, descriptions and Open Graph/Twitter tags, and a 1200 × 630 branded share preview. Google may crawl and index pages on its own schedule. Sitemap submission does not guarantee indexing or ranking.

Verify every route returns the correct HTML and 200 status, sitemap is fetchable, and the domain is not serving a parking page or blocked preview. Unknown paths should return 404 where supported (or runtime noindex); regenerate sitemap/route metadata as published services change. Test previews in actual messaging/social apps after deployment. Some platforms cache link previews, so changes may need cache refresh.

Official sitemap guide: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

## 6. Domain email

Suggested mailbox: hello@proloera.in, with support@proloera.in as an alias if the provider supports it. Choose an email provider (e.g., Google Workspace, Microsoft 365, or Zoho Mail), purchase/activate a suitable mailbox plan, verify domain ownership and create the addresses. Add the provider-issued MX records, SPF TXT record and DKIM record. Set DMARC according to the provider's onboarding guidance and validate SPF/DKIM alignment before enforcing a restrictive policy. Do not replace existing valid records without reviewing all current senders; SPF should have one consolidated record.

Send test emails to and from an external mailbox. Only after the mailbox works, add the actual contact address to the Django company profile. If you later add automated enquiry delivery from Django, use a secure server-side mail integration with credentials stored as secrets, sender verification, rate limits, and failure handling. Never store email credentials in React.

Official Google Workspace email setup: https://knowledge.workspace.google.com/admin/gmail/activate-gmail-with-google-workspace-your-company

## Launch gate

- Public website and API hosting selected, deployed and verified.
- Valid TLS and HTTP-to-HTTPS redirect.
- Live Chrome/Safari and real mobile checks.
- Enquiry successfully saved end-to-end and security controls tested.
- Working domain mailbox.
- Consent-reviewed GA4 integration verified.
- Verified Search Console property and submitted sitemap.
- Correct real company contact details and published portfolio/team/testimonials (no invented claims).
