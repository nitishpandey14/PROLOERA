# PROLOERA Executive Team Profiles

## What changed
- Replaced the API-only team placeholder with three resume-based executive profiles.
- Used the three original user-uploaded photographs without AI edits:
  - `public/team/nitish-pandey.webp` — Nitish Pandey
  - `public/team/harshit-raja-parmar.webp` — Harshit Raja Parmar
  - `public/team/ashish-prasad-gupta.webp` — Ashish Prasad Gupta
- Added a dedicated `/team` page and an `Our Team` navigation link.
- Added responsive executive profile styling.
- Kept COO, CFO and CMO as pending profiles until names and biographies are supplied.

## Run locally
1. Extract the project.
2. Open a terminal in the project folder.
3. Run `npm ci`.
4. Run `npm run dev`.
5. Open `http://localhost:5173/team`.

## Notes
- Photos are copied byte-for-byte from the uploaded image files; no face replacement or AI retouching was applied.
- Profile content is based on the supplied resumes. Confirm any role-specific leadership responsibilities before publishing.
- A TypeScript check passed in the preparation environment. A production Vite build could not be completed there because the archived `node_modules` did not contain the platform-specific Rollup binary; run a fresh `npm ci` on the deployment machine before building.
