import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { layout, action } from './components.mjs';
import { home,about } from './home-about.mjs';
import { patients } from './patients.mjs';
import { involved,help } from './programs.mjs';
import { contactUs } from './contact.mjs';

const routes = new Map([
  ['/',home],['/about-us',about],['/how-we-help',help],['/patients-in-need',patients],
  ['/get-involved',involved],['/contact-us',contactUs],
  ['/404',()=>`<section class="wrap missing"><h1>Page not found</h1><p>We couldn’t find the page you requested.</p>${action('/','Return Home')}</section>`]
]);
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist');
cpSync('assets','dist/assets',{recursive:true});
for (const file of ['site.css','site.js']) copyFileSync('src/'+file, 'dist/'+file);
// The favicon uses only the emblem of the supplied logo. Keep the full original in the page.
const logo = readFileSync('assets/ek-zariya-foundation.webp','base64');
writeFileSync('dist/assets/favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 60 480 480"><image width="1600" height="596" href="data:image/webp;base64,${logo}"/></svg>`);
for(const [route,render] of routes) {
  const html = layout(route,render());
  for (const [,file] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
    if (!existsSync('dist'+file)) throw Error('Missing asset '+file);
  }
  writeFileSync('dist'+(route==='/'?'/index':route)+'.html',html);
}
console.log('Built six pages and a 404 page.');

// Check the build before making each Vercel preview available for review.
if (process.env.VERCEL_ENV === 'preview') await import('../tests/browser.mjs');
