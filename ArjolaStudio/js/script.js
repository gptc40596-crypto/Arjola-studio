const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealElements.forEach((el) => observer.observe(el));

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !phone || !message) {
      feedback.textContent = 'Ju lutemi plotësoni të gjitha fushat para se të dërgoni mesazhin.';
      return;
    }

    feedback.textContent = 'Faleminderit! Mesazhi juaj u dërgua me sukses. Ne do t&#39;ju kontaktojmë së shpejti.';
    form.reset();
  });
}
