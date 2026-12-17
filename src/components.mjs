import { readFileSync } from 'node:fs';

const icons = JSON.parse(readFileSync(new URL('./icons.json', import.meta.url)));
export const pages = {
  '/': ['Home', 'Medical care and community support', 'EK Zariya Foundation helps patients and families in Ludhiana with medical care, a free outpatient department and community support.'],
  '/about-us': ['About Us', 'About Us', 'Meet the people behind EK Zariya Foundation and learn about our mission, values and work in Ludhiana.'],
  '/how-we-help': ['How We Help', 'How We Help', 'Explore medical and family support, the free OPD on Hambran Road, community outreach and other ways EK Zariya helps.'],
  '/patients-in-need': ['Patients in Need', 'Patients in Need', 'See how practical help with hospital visits, treatment and follow-up care can support patients and their families.'],
  '/get-involved': ['Get Involved', 'Get Involved', 'Volunteer, partner with EK Zariya Foundation or organize a community fundraiser to help families access care.'],
  '/contact-us': ['Contact Us', 'Contact Us', 'Get in touch with EK Zariya Foundation. Find our Winnipeg office and learn about our headquarters in Ludhiana, Punjab.']
};
export const contact = {
  email: 'info@ekzariyafoundation.com',
  phone: '587-999-9187',
  tel: '+15879999187',
  canada: '888 Sargent Avenue,<br>Winnipeg, MB R3E 0C7',
  india: 'Ludhiana, Punjab, India',
  opd: 'Free OPD on Hambran Road'
};

export function icon(name, extra = '') {
  if (!icons[name]) throw new Error('Missing icon ' + name);
  return `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}

const dimensions = {
  'give-hope': [1448,1086], teamwork: [1370,1148], comfort: [2172,724],
  'child-care':[1550,1014], 'child-treatment':[1550,1014],
  'cancer-care':[1536,1024], 'cancer-treatment':[1536,1024]
};
export function photo(name, alt, priority = false) {
  const [w,h] = dimensions[name] || [1672,941];
  return `<img src="/assets/photos/${name}.webp" alt="${alt}" width="${w}" height="${h}" decoding="async" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}
export function action(path,label,style='',before='') {
  return `<a href="${path}" class="button ${style}">${before ? icon(before,'solid') : ''}${label}${style.includes('simple') ? '' : icon('ArrowRight')}</a>`;
}
export const eyebrow = text => `<p class="eyebrow">${text}</p>`;
export const circle = (name, theme='mint') => `<span class="circle ${theme}">${icon(name)}</span>`;
const logo = '<img class="logo" width="1600" height="596" src="/assets/ek-zariya-foundation.webp" alt="EK Zariya Foundation">';
const navItems = (current,footer=false) => Object.entries(pages).map(([path,[name]])=>{
  const isContact = path==='/contact-us' && !footer;
  const label = (isContact ? icon('Mail') : '') + name;
  const c = isContact ? ' class="nav-contact"' : '';
  return current === path
    ? `<span aria-current="page"${c}>${label}</span>`
    : `<a href="${path}"${c}>${label}</a>`;
}).join('');

function header(path) {
  return `<header class="site-header">
    <div class="wrap header-inner">
      ${path==='/' ? `<span class="brand">${logo}</span>` : `<a href="/" class="brand" aria-label="EK Zariya Foundation home">${logo}</a>`}
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon('Menu')}${icon('X')}</button>
      <nav id="site-nav" aria-label="Main navigation">${navItems(path)}</nav>
    </div>
  </header>`;
}
export const phoneLink = `<a href="tel:${contact.tel}">${contact.phone}</a>`;
export const mailLink = `<a href="mailto:${contact.email}">${contact.email}</a>`;
function footer(path) {
  const isContact = path==='/contact-us';
  return `<footer>
    <svg width="0" height="0" aria-hidden="true" class="logo-filter">
      <defs>
        <filter id="footer-ink" color-interpolation-filters="sRGB">
          <feColorMatrix type="matrix" values="0 0 -1.55 0 1.48
            .08 -1.63 0 0 1.48
            -1.55 0 0 0 1.48
            0 0 0 1 0"/>
        </filter>
      </defs>
    </svg>
    <div class="wrap footer-grid">
      <div class="footer-brand">${logo}
        <p>Medical care and everyday support for patients, families and their communities.</p>
      </div>
      <nav aria-label="Quick links"><h2>Quick Links</h2>${navItems(path,true)}</nav>
      <div class="footer-contact"><h2>Contact Information</h2>
        <p>${icon('Phone')}${isContact?contact.phone:phoneLink}</p>
        <p>${icon('MapPin')}<span>${contact.canada}<br>Canada</span></p>
        <p>${icon('Mail')}${isContact?contact.email:mailLink}</p>
      </div>
      <div class="footer-india"><h2>India Headquarters</h2>
        <p>${contact.india}<br>${contact.opd}</p>
        <div class="script">People caring for people ${icon('Heart')}</div>
      </div>
    </div>
    <div class="bottom"><div class="wrap">© ${new Date().getFullYear()} EK Zariya Foundation. All rights reserved.</div></div>
  </footer>`;
}
export function layout(path, main) {
  const [,title,description] = pages[path] || ['', 'Page not found', 'This page could not be found.'];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#00594f">
  <title>${title} | EK Zariya Foundation</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title} | EK Zariya Foundation">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="preload" href="/assets/fonts/dm-sans-700.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head>
<body class="page-${path.slice(1)||'home'}">
  ${header(path)}
  <main>${main}</main>
  ${footer(path)}
</body>
</html>`;
}

export function hero({image,alt,kicker,heading,subheading,body,actions='',end='',note=''}) {
  return `<section class="hero hero-${image}">
    <div class="hero-art">${photo(image,alt,true)}${note ? `<div class="margin-note script" aria-hidden="true">${note}${icon('Heart')}</div>` : ''}</div>
    <div class="wrap hero-inner"><div class="hero-text">
      ${kicker?eyebrow(kicker):''}
      <h1>${heading}</h1>
      ${subheading?`<p class="lead">${subheading}</p>`:''}
      <p class="intro">${body}</p>
      ${actions?`<div class="actions">${actions}</div>`:''}
      ${end}
    </div></div>
  </section>`;
}

export function features(items,variant='') {
  return `<ul class="features ${variant}">${items.map(([symbol,label,text='',color='mint'])=>
    `<li>${circle(symbol,color)}<div><strong>${label}</strong>${text?`<span>${text}</span>`:''}</div></li>`).join('')}</ul>`;
}
export function title(kicker,heading,subtitle='') {
  return `<div class="section-title">${eyebrow(kicker)}<h2>${heading}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>`;
}
export function banner(heading,text,link='',image='',alt='') {
  return `<section class="closing ${image?'closing-photo':''}"><div class="wrap">
    <div><h2>${heading}</h2><p>${text}</p></div>
    ${image?photo(image,alt):`<div class="hearts" aria-hidden="true">${icon('Heart','solid')}${icon('Heart','solid')}</div>`}
    ${link}
  </div></section>`;
}
export const impactItems = [
  ['Stethoscope','Free OPD','Hambran Road'],
  ['HeartPulse','Medical Care','Patient support'],
  ['UsersRound','Families','Community care'],
  ['HandHeart','Volunteers','Local outreach']
];
