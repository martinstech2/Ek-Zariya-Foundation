import { action, banner, circle, contact, features, hero, mailLink, phoneLink, photo, icon } from './components.mjs';

const subjects = {
  general:'General inquiry',
  patient:'Patient support',
  clinic:'Free OPD',
  volunteering:'Volunteering',
  partnerships:'Sponsorship or partnership',
  fundraising:'Fundraising'
};
const input = (id,label,attributes,placeholder,required=true) => `<div class="field">
  <label for="${id}">${label}${required?' <span aria-hidden="true">*</span>':' (optional)'}</label>
  <input id="${id}" ${attributes} placeholder="${placeholder}" ${required?'required':''} aria-describedby="${id}-error">
  <p class="error" id="${id}-error" hidden></p>
</div>`;

function form() {
  // No field names or submission endpoint until delivery is explicitly configured.
  return `<form id="contact-form" novalidate>
    <h2>Send Us a Message</h2>
    <p class="form-note" id="form-note">Online sending isn’t available yet. Please call or email us directly. You can check your message here.</p>
    ${input('full-name','Full Name','type="text" autocomplete="name" maxlength="100"', 'Your full name')}
    ${input('email','Email Address','type="email" autocomplete="email" maxlength="254"', 'Your email address')}
    ${input('phone','Phone Number','type="tel" autocomplete="tel" maxlength="30"', 'Your phone number',false)}
    <div class="field">
      <label for="subject">Subject <span aria-hidden="true">*</span></label>
      <select id="subject" required aria-describedby="subject-error">
        <option value="">Select a topic</option>
        ${Object.entries(subjects).map(([value,text])=>`<option value="${value}">${text}</option>`).join('')}
      </select>
      <p class="error" id="subject-error" hidden></p>
    </div>
    <div class="field">
      <label for="message">Your Message <span aria-hidden="true">*</span></label>
      <textarea id="message" maxlength="2500" rows="5" required placeholder="Write your message here" aria-describedby="message-help message-error"></textarea>
      <p class="hint" id="message-help">Please leave out medical records and personal health details.</p>
      <p class="error" id="message-error" hidden></p>
    </div>
    <button type="submit" class="button" aria-describedby="form-note">Check Message ${icon('ClipboardCheck')}</button>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>`;
}
const point = (symbol,label,value) => `<div class="point">${circle(symbol)}<div><h3>${label}</h3><p>${value}</p></div></div>`;
export function contactUs(){
  const address = '888+Sargent+Avenue%2C+Winnipeg%2C+MB+R3E+0C7%2C+Canada';
  return hero({
    image:'contact',alt:'A healthcare professional listens to an older patient',
    heading:'Contact Us',subheading:'Let’s work together for healthier communities.',
    body:'Reach out about patient support, the free clinic in Ludhiana or a way you’d like to get involved.'
  }) + `<section class="wrap inquiries" aria-label="Inquiry categories">
    ${features([
      ['MessageCircle','General Inquiries','Ask about our work.'],
      ['Handshake','Partnerships','Explore a collaboration.'],
      ['Heart','Patient Support','Ask about care options.'],
      ['HandHeart','Volunteering','Share your time.']
    ])}
    </section>
    <div class="wrap contact-grid">
      ${form()}
      <section class="contact-info">
        ${photo('meeting','Two visitors meeting with a community coordinator')}
        <h2>Get in Touch</h2>
        <p>Call our Canada office or email the foundation. For a question about the free OPD, mention the Hambran Road clinic.</p>
        <address>
          ${point('MapPin','Headquarters in India',contact.india+'<br>'+contact.opd)}
          ${point('Building2','Canada Office',contact.canada+'<br>Canada')}
          ${point('Phone','Phone in Canada',phoneLink)}
          ${point('Mail','Email',mailLink)}
        </address>
      </section>
    </div>
    <section class="wrap location" aria-label="Winnipeg office map">
      <div><h2>Winnipeg Office</h2><a class="text-link" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=${address}">Open in Google Maps ${icon('ArrowUpRight')}</a></div>
      <iframe loading="lazy" title="Map of 888 Sargent Avenue, Winnipeg, Manitoba, Canada" src="https://www.google.com/maps?q=${address}&amp;z=16&amp;output=embed" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </section>` +
    banner('Make Time for Your Community','Find a way to volunteer, partner or organize a local event.',action('/get-involved','Get Involved','white','Heart'));
}
