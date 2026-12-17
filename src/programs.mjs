import { action, banner, circle, eyebrow, features, hero, icon, impactItems, photo, title } from './components.mjs';

const services = [
  {
    id:'medical-support', alt:'An older woman speaking with a pharmacist about her prescription',
    icon:'Stethoscope', tone:'mint', name:'Medical Support',
    summary:'We help patients manage the cost of consultations, tests, medicines and treatment.',
    label:'Medical support details',
    details:'A prescription or a referral can bring unexpected expenses. Families can ask our team about help with a particular medicine, diagnostic test or hospital visit.'
  },
  {
    id:'opd', alt:'A member of the outpatient team handing supplies to a patient',
    icon:'UsersRound', tone:'sky', name:'Free OPD',
    summary:'Our outpatient department on Hambran Road in Ludhiana offers free consultations.',
    label:'About the free clinic',
    details:'OPD stands for outpatient department. People can see a doctor without an overnight hospital stay. Contact the foundation before travelling to confirm the clinic schedule and ask what to bring.'
  },
  {
    id:'patient-transport', alt:'A volunteer assisting a patient outside the hospital',
    icon:'Heart', tone:'rose', name:'Patients in Need',
    summary:'We support families facing the cost of surgery, cancer treatment and ongoing dialysis.',
    label:'View patient stories', path:'/patients-in-need'
  },
  {
    id:'community-support', alt:'A volunteer bringing a meal to an older neighbour',
    icon:'HandHeart', tone:'gold', name:'Community Support',
    summary:'We help families access meals, hygiene items and other everyday essentials.',
    label:'Community support details',
    details:'Local volunteers bring together supplies for households going through a difficult time. A prepared meal or a box of groceries can help when a family member is away at the hospital.'
  },
  {
    id:'outreach', alt:'A volunteer sharing health information with visitors at a community event',
    icon:'Megaphone', tone:'lilac', name:'Outreach & Awareness',
    summary:'We bring information about local healthcare and everyday hygiene into the community.',
    label:'About outreach',
    details:'At local gatherings, volunteers help families learn where to find a consultation, how to contact the free OPD and where to ask about patient assistance.'
  },
  {
    id:'family-assistance', alt:'A volunteer talking with a mother and her daughter about family support',
    icon:'House', tone:'mint', name:'Family Assistance',
    summary:'We work with families to understand what they need during an illness or after a hospital stay.',
    label:'Family assistance details',
    details:'A caregiver may need help getting a relative to an appointment or finding supplies for the return home. Our team listens first, then discusses which local resources might help.'
  }
];

function serviceCard(s) {
  return `<article class="service-card">
    ${photo(s.id,s.alt)}
    <div class="service-copy">
      ${circle(s.icon,s.tone)}
      <h3>${s.name}</h3><p>${s.summary}</p>
      ${s.path
        ? `<a class="text-link" href="${s.path}">${s.label} ${icon('ArrowRight')}</a>`
        : `<button type="button" class="text-link disclosure" aria-expanded="false" aria-controls="more-${s.id}">${s.label} ${icon('Plus')}${icon('Minus')}</button>
           <div class="details" id="more-${s.id}" hidden><p>${s.details}</p></div>`}
    </div>
  </article>`;
}

export function help() {
  return hero({
    image:'how-we-help',alt:'A doctor in conversation with an older woman at home',
    kicker:'How We Help', heading:'Care Today.<br>Stronger Communities<br>Tomorrow.',
    body:'From a first visit to the doctor to help with meals at home, we support patients and families through each stage of care.',
    end:'<p class="script">People. Support. Hope.</p>'
  }) + `
    <section class="wrap support-areas">
      ${title('Our support areas','How We Make a Difference','Explore the six ways we help patients, caregivers and their communities.')}
      <div class="grid-three">${services.map(serviceCard).join('')}</div>
    </section>
    <section class="impact-strip"><div class="wrap">
      <div>${eyebrow('Our impact')}<h2>Care Close to Home</h2><p>From our clinic in Ludhiana to the homes of local families.</p></div>
      ${features(impactItems,'compact')}
    </div></section>` +
    banner('Be Part of the Change','Bring your time, skills or ideas to our work.',action('/get-involved','Get Involved','amber'));
}

const ways = [
  ['give-hope', 'A visitor at a hospital reception desk', 'Patient support', 'Give Hope Today',
    'Help can start with a lift to an appointment or a call to a family that needs support. Learn what patients face during treatment.',
    '/patients-in-need','Read Patient Stories'],
  ['volunteer','A team of volunteers packing food and supplies outdoors','Volunteer','Give Your Time',
    'Pack essentials for a family, help at a community event or share information about the free clinic. Tell us when you’re available and what you enjoy doing.',
    '/contact-us?subject=volunteering','Join as a Volunteer'],
  ['partner','A healthcare partnership meeting in an office','Sponsor / Partner','Work With Us',
    'Local businesses, healthcare teams and community groups can offer supplies, skills or a space for an event. Tell us how your organization would like to help.',
    '/contact-us?subject=partnerships','Partner With Us'],
  ['fundraiser','Neighbours holding a community bake sale','Fundraise','Turn an Idea Into Action',
    'Organize a bake sale, a neighbourhood walk or a gathering with friends. Share your idea with our team so we can discuss your plans together.',
    '/contact-us?subject=fundraising','Start a Fundraiser']
];
export function involved() {
  return hero({
    image:'get-involved',alt:'A young patient and a doctor sharing a high five',
    kicker:'Get Involved', heading:'Be the Reason for a Brighter Tomorrow',
    body:'Share your time, bring your community together or partner with us to help families get the care they need.',
    actions:action('/how-we-help','See How We Help')
  }) + `
    <section class="wrap ways-overview" aria-label="Ways to take part">
      ${features([
        ['Heart','Patient Support','Help families access care.','rose'],
        ['UsersRound','Volunteer','Share your time and skills.','mint'],
        ['Handshake','Sponsor / Partner','Work with our team.','sky'],
        ['ChartNoAxesCombined','Fundraise','Plan a community event.','gold']
      ])}
    </section>
    <section class="team-intro">
      <div class="wrap">
        <div>${eyebrow('Ways to get involved')}<h2>Different Ways.<br>A Shared Purpose.</h2>
          <p>A volunteer with an afternoon to spare and a business with supplies to share can both help a family through treatment.</p>
          <p class="script">Together, we can reach more families.</p>
        </div>
        ${photo('teamwork','A group of volunteers putting their hands together in a park')}
      </div>
    </section>
    <section class="wrap opportunities" aria-label="Ways to contribute">
      ${ways.map(([id,alt,label,heading,desc,path,cta])=>`<article class="way way-${id}">
        <div>${eyebrow(label)}<h2>${heading}</h2><p>${desc}</p>${action(path,cta)}</div>
        ${photo(id,alt)}
      </article>`).join('')}
    </section>
    <section class="wrap your-impact">
      ${title('The difference you make','How Your Support Reaches Families')}
      ${features([
        ['UsersRound','A ride to the clinic','','mint'],
        ['Heart','A meal at home','','rose'],
        ['HandHeart','Help with medicines','','sky'],
        ['Sprout','A follow-up visit','','mint']
      ],'compact')}
    </section>` +
    banner('A Community That Shows Up','From packing food boxes to welcoming families, every helping hand matters.','','lend-a-hand','A volunteer handing a box of groceries to a girl and her mother');
}
