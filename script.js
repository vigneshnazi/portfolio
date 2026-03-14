/* ========================================
   Vignesh Balusamy — Portfolio Scripts
   ======================================== */

// ── 1. SCROLL REVEAL ──────────────────────
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 90);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealElements.forEach(el => revealObserver.observe(el));


// ── 2. ACTIVE NAV HIGHLIGHT ON SCROLL ─────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});


// ── 3. CONTACT FORM SUBMIT (TOAST) ────────
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);

  fetch(contactForm.action, {
    method: 'POST',
    body: formData,
    headers: { 'Accept': 'application/json' }
  }).then(res => {
    if (res.ok) {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
      contactForm.reset();
    } else {
      alert('Something went wrong. Please try again.');
    }
  }).catch(() => {
    alert('Network error. Please try again.');
  });
});


// ── 4. HIRE ME BUTTON SCROLL ──────────────
const hireBtn = document.querySelector('.nav-btn');
if (hireBtn) {
  hireBtn.addEventListener('click', () => {
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });
}


// ── 5. SMOOTH SCROLL FOR ALL ANCHOR LINKS ─
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* Animate progress bar when the project card scrolls into view */
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelector('.proj-progress-fill')?.classList.add('animate');
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0 });

const featuredCard = document.querySelector('.proj-card');
if (featuredCard) progressObserver.observe(featuredCard);
