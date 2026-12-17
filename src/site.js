'use strict';

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');
  nav.classList.toggle('is-open',open);
}
menuButton.addEventListener('click',()=>setMenu(!nav.classList.contains('is-open')));
document.addEventListener('keydown', event=>{
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});
for(const type of ['click','focusin']) document.addEventListener(type,event=>{
  if(!event.target.closest('.site-header') && nav.classList.contains('is-open')) setMenu(false);
});
window.matchMedia('(min-width: 961px)').addEventListener('change',()=>setMenu(false));
window.addEventListener('pageshow',()=>setMenu(false));

const areas = document.querySelectorAll('.disclosure');
for (const button of areas) {
  button.addEventListener('click',()=>{
    const expand = button.getAttribute('aria-expanded') !== 'true';
    for(const item of areas) {
      const visible = item===button && expand;
      item.setAttribute('aria-expanded',String(visible));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !visible;
    }
  });
}

const moreButton = document.querySelector('#show-patients');
moreButton?.addEventListener('click',()=>{
  const additional = document.getElementById('more-patients');
  const show = additional.hidden;
  additional.hidden = !show;
  moreButton.setAttribute('aria-expanded',String(show));
  moreButton.firstChild.nodeValue = show?'Show Fewer Patients ':'View More Patients ';
  if (show) additional.querySelector('button').focus({preventScroll:true});
});
for(const opener of document.querySelectorAll('[data-story]')) {
  const dialog = document.getElementById(opener.dataset.story);
  opener.addEventListener('click',()=>{
    dialog.querySelector('img').loading = 'eager';
    dialog.showModal();
  });
  dialog.querySelector('.close-story').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{ if (event.target===dialog) dialog.close(); });
  dialog.addEventListener('close',()=>opener.focus({preventScroll:true}));
}

const form = document.querySelector('#contact-form');
if(form) {
  const subject = document.querySelector('#subject');
  const initial = new URLSearchParams(location.search).get('subject');
  if([...subject.options].some(option=>option.value===initial)) subject.value = initial;
  const fields = [...form.querySelectorAll('input,select,textarea')];
  const status = form.querySelector('[role=status]');
  function checkField(field) {
    const value = field.value.trim();
    let message = '';
    if(field.required && !value) {
      message = field.id==='subject'?'Choose a subject.':'Please fill in this field.';
    } else if(field.id==='full-name' && !/\p{L}/u.test(value)) {
      message='Enter your name.';
    } else if(field.id==='email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
      message='Enter a valid email address.';
    } else if(field.id==='phone' && value && (!/^\+?[\d().\s-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g,'')))) {
      message='Enter a phone number with 7 to 15 digits, or leave it blank.';
    }
    const error = document.getElementById(field.id+'-error');
    error.textContent=message;
    error.hidden=!message;
    field.setAttribute('aria-invalid',String(Boolean(message)));
    return !message;
  }
  for(const field of fields) {
    field.addEventListener('input',()=>{
      status.textContent='';
      if (field.hasAttribute('aria-invalid')) checkField(field);
    });
    field.addEventListener('blur',()=>checkField(field));
  }
  // Validation only. No network requests, logs or persistence of inquiry data.
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const invalid=fields.filter(field=>!checkField(field));
    if (invalid.length) {
      status.textContent='Please correct the highlighted fields.';
      invalid[0].focus();
      return;
    }
    status.textContent='Your entries look good. No message was sent. Please use the email address or phone number in Get in Touch.';
  });
}
