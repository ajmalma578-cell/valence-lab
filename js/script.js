/**
 * VALENCE LAB — Vanilla JavaScript (ES6+) Interactive Controller
 * Handles mobile hamburger navigation, smooth scrolling, scroll reveal,
 * interactive 3D card tilt, project category filtering, and contact form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Hamburger Navigation
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-nav-drawer');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });
  }

  // 2. Smooth Scrolling & Active Navigation Highlighting
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        if (mobileMenu) mobileMenu.hidden = true;
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const sections = document.querySelectorAll('section[id]');
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 180;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // 3. Interactive 3D Card & Mascot Tilt
  const tiltElements = document.querySelectorAll('[data-tilt]');
  tiltElements.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (relX * 12).toFixed(2);
      const rotateX = (-relY * 12).toFixed(2);
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  });

  // 4. Frontend Contact Form Validation & Demo State
  const contactForm = document.getElementById('valence-contact-form');
  const formFeedback = document.getElementById('contact-form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const description = String(formData.get('description') || '').trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!name || !emailRegex.test(email) || phone.length < 7 || !service || description.length < 15) {
        formFeedback.textContent =
          'Please complete all required fields with a valid email, phone number, selected service, and project description (15+ characters).';
        formFeedback.style.color = '#DC2626';
        return;
      }

      formFeedback.textContent = `Frontend Demo Confirmation: Thank you, ${name}. Your inquiry for ${service} passed client-side validation (no backend message transmitted).`;
      formFeedback.style.color = '#1557F5';
      contactForm.reset();
    });
  }
});
