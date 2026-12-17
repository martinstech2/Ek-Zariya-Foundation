import { action, banner, eyebrow, features, hero, icon, photo, title } from './components.mjs';

// Illustrative profiles from the design handoff. Use approved case details before publishing real appeals.
const patientStories = [
  {
    id:'ayaan', name:'Ayaan', age:6, tag:'Heart care', need:'Heart Surgery',
    photo:'child-treatment', detail:'child-care', alt:'A young patient with a teddy bear in a hospital bed',
    summary:'Ayaan was born with a heart condition. His family is preparing for his surgery.',
    story:'At six, Ayaan needs an operation for a heart condition he has had since birth. For his family, preparing for the operation also means finding a way to cover the hospital stay.',
    support:'Help with tests, hospital costs and follow-up visits can make it easier for a parent to stay with Ayaan during his recovery.'
  },
  {
    id:'neha', name:'Neha', age:32, tag:'Cancer care', need:'Breast Cancer Treatment',
    photo:'cancer-treatment', detail:'cancer-care', alt:'A woman in a patterned headscarf resting during treatment',
    summary:'Neha is a young mother receiving treatment for breast cancer. She needs help keeping up with the cost of care.',
    story:'For Neha, a hospital visit means finding someone to care for her child and setting aside money for the journey. Her family has to make those arrangements again each time she returns for treatment.',
    support:'Help with travel, medicines and appointments can give Neha and her family a more predictable routine.'
  },
  {
    id:'ramesh', name:'Ramesh', age:58, tag:'Kidney care', need:'Dialysis Support',
    photo:'dialysis', alt:'An older man sitting beside a dialysis machine in a clinic',
    summary:'Ramesh needs regular dialysis. Each visit brings another treatment bill and a journey to the clinic.',
    story:'Ramesh plans his week around dialysis appointments. His family needs to arrange a ride to the clinic and back each time, alongside the continuing cost of treatment.',
    support:'Reliable transport and help with session costs can ease the pressure on his household from one appointment to the next.'
  },
  {
    id:'ayesha', name:'Ayesha', age:6, tag:'Cancer care', need:'Leukaemia Treatment',
    homeTitle:'Ayesha’s Cancer Treatment', photo:'ayesha', alt:'A young girl in a pink hat holding a doll on a hospital bed',
    summary:'Six-year-old Ayesha needs ongoing care for leukaemia. Her family needs help with medicines and hospital visits.',
    story:'Ayesha’s treatment for leukaemia involves repeated hospital visits. A parent needs to travel with her, and the cost of each trip adds to what the family already spends on medicines.',
    support:'Help with essential expenses can give Ayesha’s family more time to focus on her care, both in hospital and at home.'
  },
  {
    id:'harjit', name:'S. Harjit Singh', tag:'Heart care', need:'Heart Surgery',
    homeTitle:'S. Harjit Singh’s Heart Surgery', photo:'harjit', alt:'An older man wearing a navy turban by a hospital window',
    summary:'S. Harjit Singh needs heart surgery. His family is working out how to cover the operation and follow-up care.',
    story:'For S. Harjit Singh, heart surgery is one part of a longer period of care. His family is considering the cost of tests and admission as well as the time he will need to recover.',
    support:'Help with the hospital stay and the visits that follow can ease the financial burden as he returns home.'
  },
  {
    id:'rohan', name:'Rohan', tag:'Kidney care', need:'Kidney Treatment',
    homeTitle:'Rohan’s Kidney Treatment', photo:'rohan', alt:'A boy in a light green hospital gown sitting up in bed',
    summary:'Rohan needs regular dialysis while his family prepares for a kidney transplant.',
    story:'Rohan’s family is balancing the immediate cost of repeated dialysis sessions with preparations for a transplant. Getting to each appointment takes time and planning.',
    support:'Practical help with transport and ongoing hospital expenses can keep his appointments within reach while his family prepares for the next stage of care.'
  }
];

function patientCard(patient, preview = false) {
  const { id, name, age, tag, need, homeTitle, alt, summary, story, support } = patient;
  const heading = preview ? homeTitle : name + (age ? `<span>, ${age} years</span>` : '');
  return `<article class="patient-card case-${id}">
    <div class="case-portrait">${photo(patient.photo,alt)}<span class="tag">${tag}</span></div>
    <div class="case-body"><h3>${heading}</h3>${preview ? '' : `<strong>${need}</strong>`}
    <p>${summary}</p>${preview ? '' : `
    <button type="button" data-story="story-${id}" class="text-link" aria-haspopup="dialog">Read ${name}’s story ${icon('ArrowRight')}</button>
    <dialog id="story-${id}" aria-labelledby="title-${id}">
      <div class="story-layout">
        <div class="story-photo">${photo(patient.detail || patient.photo,alt)}</div>
        <div class="story-text">
          ${eyebrow('Illustrative story')}
          <h2 id="title-${id}">${name}’s story</h2>
          <strong>${need}</strong><p>${story}</p><p>${support}</p>
          <button type="button" class="close-story" aria-label="Close ${name}’s story" autofocus>${icon('X')}</button>
        </div>
      </div>
    </dialog>`}</div>
  </article>`;
}

export function homePatients() {
  return `<section class="wrap home-patients">
    <div class="section-action">
      ${title('Patient stories','Patients in Need','These examples show the challenges families can face during treatment.')}
      ${action('/patients-in-need','View All Patients','outline')}
    </div>
    <div class="grid-three">${patientStories.slice(3).map(item=>patientCard(item,true)).join('')}</div>
  </section>`;
}

export function patients() {
  return hero({
    image:'patients', alt:'A mother sitting beside her daughter in hospital',
    kicker:'Patient support', heading:'Patients in Need',
    subheading:'A little help can keep care within reach.',
    body:'A hospital bill, the cost of a test or even the next trip to a clinic can put treatment out of reach. EK Zariya Foundation helps families manage these costs.',
    actions:action('/contact-us?subject=patient','Ask About Patient Support')
  }) + `<div class="feature-strip">
    <div class="wrap">${features([
      ['HandHeart','Patient Support','Help with treatment'],
      ['Stethoscope','Free OPD','Outpatient visits'],
      ['UsersRound','Community Care','Local volunteers'],
      ['House','Family Support','Everyday needs']
    ],'horizontal')}</div></div>
    <section class="wrap listing">
      ${title('Patient stories','What Treatment Can Mean for a Family','These illustrative stories show where patients and their families may need support.')}
      <div class="grid-three">${patientStories.slice(0,3).map(item=>patientCard(item)).join('')}</div>
      <div class="grid-three more-cases" id="more-patients" hidden>${patientStories.slice(3).map(item=>patientCard(item)).join('')}</div>
      <div class="center"><button type="button" class="button outline" id="show-patients" aria-controls="more-patients" aria-expanded="false">View More Patients ${icon('Plus')}</button></div>
    </section>
    <section class="split patient-assistance">
      <div class="split-media">${photo('patient-support','A nurse holding a patient’s hand during a hospital visit')}</div>
      <div class="split-text">
        ${eyebrow('How your support helps')}<h2>Care Beyond the Hospital Visit</h2>
        <p>Patients may need several tests before treatment begins. Once home, they may still need medicines and follow-up visits. Our work helps families plan for each step.</p>
        ${features([['Pill','Medicines'],['Hospital','Hospital Care'],['Microscope','Tests'],['HeartPulse','Follow-up Care']],'compact')}
      </div>
    </section>` +
    banner('Stand With a Family','Find a way to support patients in your community.',action('/get-involved','Get Involved','white','Heart'));
}
