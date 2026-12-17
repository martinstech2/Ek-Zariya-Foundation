import { action, banner, circle, eyebrow, features, hero, icon, impactItems, photo, title } from './components.mjs';
import { homePatients } from './patients.mjs';

const work = [
  ['Stethoscope','Medical Support','Help with treatment costs, tests and medicines.','mint'],
  ['UsersRound','Free OPD','Free outpatient consultations on Hambran Road in Ludhiana.','gold'],
  ['Heart','Community Support','Meals and essential supplies for households facing hardship.','rose'],
  ['Megaphone','Outreach & Awareness','Local volunteers bring health information to families.','sky']
];
export function home() {
  return hero({
    image:'home', alt:'A girl holding her teddy bear in a hospital bed',
    kicker:'People • Care • Stronger Communities',
    heading:'A Helping Hand<br>When It Matters Most',
    body:'EK Zariya Foundation supports patients and families through medical assistance, free outpatient care and community programs in Ludhiana.',
    actions:action('/get-involved','Get Involved','','Heart') + action('/about-us','Our Story','outline simple'),
    end:features([['Heart','Medical Support'],['UsersRound','Community Care'],['Leaf','Stronger Communities']],'hero-traits'),
    note:'Every life<br>matters'
  }) + homePatients() + `
    <section class="split home-about">
      <div class="split-media">${photo('visit','A doctor listening to an older Sikh patient in a clinic')}</div>
      <div class="split-text">
        ${eyebrow('About EK Zariya Foundation')}
        <h2>Compassion in Action</h2>
        <p>In Ludhiana, Punjab, a family can visit our free outpatient department on Hambran Road for a consultation. When treatment brings extra costs, our team helps families find the support they need.</p>
        ${action('/how-we-help','How We Help')}
        ${features(impactItems,'compact')}
      </div>
    </section>
    <section class="wrap work">
      ${title('Our areas of work','Making a Difference, Together')}
      <div class="work-grid">${work.map(([symbol,label,desc,tone])=>`<article>${circle(symbol,tone)}<h3>${label}</h3><p>${desc}</p></article>`).join('')}</div>
    </section>
    <section class="split home-story">
      <div class="split-media">${photo('impact','A mother and her daughter together in a park')}</div>
      <div class="split-text">
        ${eyebrow('Stories of hope')}
        <h2>A Parent at the Bedside</h2>
        <p>When a child needs regular hospital visits, a parent has to plan for travel, meals and time away from work. A ride to the clinic or a meal for the family can give that parent more time beside their child.</p>
      </div>
    </section>` +
    banner('Be Part of Someone’s Recovery','Your time and skills can make a difference for a family close to home.');
}

export function about() {
  return hero({
    image:'mother-and-child',alt:'A mother and her young son sharing a smile in the park',
    kicker:'About Us',heading:'People at the Heart<br>of a Healthier Tomorrow',
    body:'EK Zariya Foundation is a nonprofit based in Ludhiana, Punjab. We bring people together to help patients get treatment and support families through illness.',
    actions:action('/patients-in-need','Meet the Patients')
  }) + `
    <section class="wrap purposes" aria-label="Mission and vision">
      <article class="purpose">
        <div>${icon('Target')}${eyebrow('Our mission')}
          <h2>Help When Care Can’t Wait</h2>
          <p>We help people get medical attention and practical support when the cost of care stands in their way.</p>
        </div>
        ${photo('mission','A small red heart held in a child’s and adult’s hands')}
      </article>
      <article class="purpose">
        <div>${icon('Eye')}${eyebrow('Our vision')}
          <h2>A Healthier Tomorrow</h2>
          <p>We want every family to have a place to turn for care, whatever their circumstances.</p>
        </div>
        ${photo('vision','A woman looking over the city at sunrise with her arms open')}
      </article>
    </section>
    <section class="wrap values">${title('Our values','What Guides Us')}
      ${features([
        ['Heart','Compassion','We listen to each person and respect their choices.'],
        ['UsersRound','Community','We bring neighbours together to help one another.'],
        ['ShieldCheck','Integrity','We are open about the help we can offer.'],
        ['Leaf','Impact','We focus on the difference each action makes for a family.']
      ])}
    </section>
    <section class="split reverse our-story">
      <div class="split-media">${photo('story','Volunteers standing together at a community event in the evening')}</div>
      <div class="split-text">
        ${eyebrow('Our story')}<h2>It Started in Ludhiana</h2>
        <p>Our work began with a simple belief. A family’s income should never decide whether someone can see a doctor.</p>
        <p>At our free outpatient department on Hambran Road, that belief takes the form of a consultation. In the community, it can mean a meal, help with travel or someone who takes the time to listen.</p>
        ${action('/how-we-help','Explore Our Work')}
      </div>
    </section>
    <section class="wrap impact-panel">
      <div>${eyebrow('Our impact')}<h2>Care in the Community</h2></div>
      ${features(impactItems,'compact')}
    </section>
    <section class="wrap people">
      <div class="mosaic">
        ${photo('doctor','A doctor in a clinic')}
        ${photo('senior-support','A care worker and an older man doing a puzzle')}
        ${photo('child-support','A child drawing with a volunteer')}
        ${photo('community-team','Community volunteers packing boxes of food')}
      </div>
      <div>
        ${eyebrow('People behind the mission')}<h2>The People Who Make It Possible</h2>
        <p>Doctors give their time at the clinic. Volunteers pack supplies for families. Partners help us reach more people. Each has a part to play in making care easier to access.</p>
        ${action('/get-involved','Get Involved')}
      </div>
    </section>` +
    banner('A Healthier Tomorrow Starts Together','A little time and a helping hand can change a family’s day.','','comfort','A healthcare worker holding an older patient’s hand');
}
