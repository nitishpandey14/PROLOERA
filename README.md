# PROLOERA — Frontend V2

Independent React + TypeScript + Vite public website, configured for proloera.in. No Python backend, admin panel, account login or database is included.

## Run in VS Code

Requires Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Open the printed URL, normally http://localhost:5173/. Frontend runs without Django while offline; enquiry submission remains disabled until the API is configured. No default backend calls are made, avoiding the previous 404 console errors.

## Pages and source structure

- Home: unique introduction and navigation; no duplicated full pages.
- Services: service overview with individual service detail pages and process.
- Portfolio: actual published work.
- About: company, team, client testimonials.
- FAQ: independent question-and-answer page.
- Contact: project enquiry form and confirmed Instagram handle.

Source: src/pages, src/sections, src/components, src/styles, src/lib; public/assets contains optimized branding. Assets include logo, desktop banner, mobile banner, hero and social preview image.

## Local API

Copy .env.example to .env.local and set VITE_API_BASE_URL=/api/v1/ to enable the supplied Vite proxy, or another matching Django API URL. Restart Vite. Django should run independently on port 8000. The frontend expects:
GET company/; GET content/{services,projects,team,testimonials,process,faqs}/; POST enquiries/ (beneath the configured API base).
The form only confirms an enquiry after a valid HTTP 201 receipt from Django.

## Production build

    npm run build
    npm test
    npm run test:production

.env.production contains the public canonical site URL and empty API/GA4 values. Set the real HTTPS API URL and real Measurement ID when available. Never place passwords or private keys in VITE_ variables.

Build output dist includes static prerendered HTML for each known route, unique title/description and share metadata, sitemap.xml, robots.txt, production security headers, and optimized assets. Serve with a host that supports static paths plus appropriate SPA fallback and secure headers. A TLS certificate and HTTP redirect must be set at the actual hosting provider.

Read deploy/LAUNCH-CHECKLIST.md for hosting, security, HTTPS, email, Google Analytics, Google Search Console, performance and browser testing steps. deploy/nginx.conf.example is an optional server configuration example, not deployed.

## Notes

The design intentionally separates the page content from the homepage. Actual projects, contact email, phone, address, team and testimonials are loaded from Django when published; no fictitious client names or results are shown. Analytics is opt-in and disabled until a real ID is configured. The previous ScrollTop crash is fixed with a non-returning React effect.
