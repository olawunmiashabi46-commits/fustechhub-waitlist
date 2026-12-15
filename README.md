# FUSTECHHub Waitlist

Static site, no build step. Tailwind is loaded from its CDN.

## Structure
- index.html          Waitlist landing page (form + FAQ)
- confirmation.html   "You're on the list" page
- css/styles.css      Icon font + utility fixes
- js/tailwind.config.js  Design tokens (colors, fonts, spacing)
- js/main.js          Form submit (Formspree), status cards, FAQ accordion
- js/confirmation.js  Fills the confirmation page with the person's details

## Run
Open index.html in a browser, or serve the folder: `npx serve .`

## Form backend
Submissions go to https://formspree.io/f/xzeggjqa (set in js/main.js).
Entries appear in your Formspree dashboard, and Formspree emails you each one.

## Deploy
Drag the folder onto Netlify, Vercel, Cloudflare Pages or GitHub Pages.
