# EK Zariya Foundation

This is a static, six-page site for EK Zariya Foundation. Each page has its own URL and independent HTML. The site ships local fonts, the supplied logo, WebP photographs and a small script for navigation and interactive elements.

## Development

Use Node.js 22 or newer. Build with `npm run build`, then start a local server with `npm start` and visit http://127.0.0.1:3784. The generated `dist` directory is disposable. Run `npm test` to rebuild and check routes, asset paths, controls and the contact form.

On Vercel preview builds the browser checks run automatically. They test all six pages at 15 widths, including interactive checks at 390 and 1440 pixels. To run them locally on Linux, install the development dependencies with `npm install`, build, then use `npm run test:browser` with port 3784 available. The checks keep requests on the local test server, so the third-party map is excluded.

- `src/components.mjs` contains shared navigation, contact details and layout components.
- `src/home-about.mjs` contains Home and About Us.
- `src/programs.mjs` contains How We Help and Get Involved.
- `src/patients.mjs` holds the six illustrative patient profiles, cards and detailed stories.
- `src/contact.mjs` builds the contact page. `src/site.js` handles the form and other interactions.
- `vercel.json` configures clean URLs, the build output and browser security headers.

## Editorial and delivery notes

The names and treatment examples are from the design brief. The stories are illustrative. Before presenting a real patient’s medical information publicly, use approved copy and the appropriate permissions. The site has no payment routes, collection totals or progress bars.

The displayed public email and phone are for direct contact. The form only validates the fields on the visitor’s device. The controls have no submission names, there is no submission API and the content security policy blocks form submissions. Once a destination is approved, add a server-side handler with validation and spam controls, choose a mail provider and set credentials in the deployment environment. Update the form text and tests when delivery is active. Keep credentials out of browser code.

The query parameter `subject` preselects one of the listed inquiry categories. No other contact data belongs in a URL.

## Assets

The official header and footer use the same uploaded logo file. Most photography comes from the supplied WebP sets. Additional AI-generated illustrative photographs fill missing Home and Contact Us slots. Six tightly framed supplied scenes have extra headroom added. Site images retain their natural proportions. DM Sans, Caveat and Lora are locally hosted with their OFL notices. The icon paths come from Lucide and include its license.

The preview branch is `build/foundation-website`. A change to `main` deploys to production on the existing connected Vercel project.
