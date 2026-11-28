const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Course category filters and keyword search.
const filterButtons = [...document.querySelectorAll('.filter')];
const courseCards = [...document.querySelectorAll('.course-card')];
const searchInput = document.getElementById('courseSearch');
const noResults = document.getElementById('noResults');
let activeFilter = 'all';
function filterCourses() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  courseCards.forEach(card => {
    const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
    const textMatch = (card.dataset.title + ' ' + card.textContent).toLowerCase().includes(query);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  filterCourses();
}));
searchInput.addEventListener('input', filterCourses);

// Lead form demo: browser-local storage only. Connect a secure backend before launch.
const modal = document.getElementById('leadModal');
const form = document.getElementById('leadForm');
const success = document.getElementById('successState');
const modalTitle = document.getElementById('modalTitle');
const modalIntro = document.querySelector('.modal-intro');
function openModal(course = '') {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (course) document.getElementById('leadCourse').value = course;
  setTimeout(() => document.querySelector('#leadForm input[name="name"]').focus(), 80);
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-lead]').forEach(button => button.addEventListener('click', () => openModal()));
document.querySelectorAll('[data-course]').forEach(button => button.addEventListener('click', () => openModal(button.dataset.course)));
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('successClose').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const params = new URLSearchParams(window.location.search);
  const lead = {
    name: data.get('name').trim(),
    email: data.get('email').trim(),
    course: data.get('course'),
    consent: data.get('consent') === 'on',
    createdAt: new Date().toISOString(),
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || ''
  };
  const leads = JSON.parse(localStorage.getItem('skillora_demo_leads') || '[]');
  leads.push(lead);
  localStorage.setItem('skillora_demo_leads', JSON.stringify(leads));

  // Meta Pixel Lead Event Tracking
  if (typeof fbq === 'function') {
    fbq('track', 'Lead', {
      content_name: lead.course,
      content_category: 'Course Enquiry'
    });
  }

  form.hidden = true;
  modalTitle.hidden = true;
  modalIntro.hidden = true;
  success.hidden = false;
});
document.getElementById('year').textContent = new Date().getFullYear();

// Tracking integration placeholders. Add real IDs only after consent and configuration.
// Example: window.dataLayer = window.dataLayer || []; window.dataLayer.push({event:'generate_lead'});
