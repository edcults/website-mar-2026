/* ============================================================
   Hydari Officers' Club — Main JavaScript
   ============================================================ */

// ── Navbar scroll effect ──────────────────────────────────
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Mobile hamburger ──────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.nav-mobile');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  // Close on link click
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
}

// ── Active nav link ───────────────────────────────────────
function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
setActiveNav();

// ── Toast notification ────────────────────────────────────
function showToast(message, duration = 3500) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ── Smooth scroll for anchor links ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Gallery filter ────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ── Portal tabs ───────────────────────────────────────────
const portalTabs = document.querySelectorAll('.portal-tab');
const portalSections = document.querySelectorAll('.portal-section');
portalTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    portalTabs.forEach(t => t.classList.remove('active'));
    portalSections.forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    const section = document.getElementById(target);
    if (section) section.classList.add('active');
  });
});

// ── Booking: facility selection ───────────────────────────
const bookingCards = document.querySelectorAll('.booking-card');
bookingCards.forEach(card => {
  card.addEventListener('click', () => {
    bookingCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    const facility = card.dataset.facility;
    const formWrap = document.getElementById('booking-form-wrap');
    if (formWrap) {
      formWrap.classList.remove('hidden');
      const facilityInput = document.getElementById('selected-facility');
      if (facilityInput) facilityInput.value = facility;
      const formTitle = formWrap.querySelector('h3');
      if (formTitle) formTitle.textContent = `Book: ${facility}`;
    }
  });
});

// ── Booking: time slot selection ──────────────────────────
const timeSlots = document.querySelectorAll('.time-slot:not(.unavailable)');
timeSlots.forEach(slot => {
  slot.addEventListener('click', () => {
    timeSlots.forEach(s => s.classList.remove('selected'));
    slot.classList.add('selected');
  });
});

// ── Booking form submission ───────────────────────────────
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Booking request submitted! You will receive a confirmation shortly.');
    bookingForm.reset();
    bookingCards.forEach(c => c.classList.remove('selected'));
    document.getElementById('booking-form-wrap')?.classList.add('hidden');
    timeSlots.forEach(s => s.classList.remove('selected'));
  });
}

// ── Contact form submission ───────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message sent! We will get back to you within 24 hours.');
    contactForm.reset();
  });
}

// ── Login form ────────────────────────────────────────────
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    // Demo: redirect to portal
    window.location.href = 'portal.html';
  });
}

// ── Event registration ────────────────────────────────────
document.querySelectorAll('.btn-register-event').forEach(btn => {
  btn.addEventListener('click', () => {
    const eventName = btn.closest('.event-card')?.querySelector('h3')?.textContent || 'Event';
    showToast(`Registered for "${eventName}" successfully!`);
    btn.textContent = 'Registered ✓';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  });
});

// ── Counter animation ─────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + (el.dataset.suffix || '');
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + (el.dataset.suffix || '');
      }
    }, 16);
  });
}

// Trigger counter when hero is visible
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });
  observer.observe(heroStats);
}

// ── Fade-in on scroll ─────────────────────────────────────
const fadeEls = document.querySelectorAll('.facility-card, .event-card, .member-card, .gallery-item');
if ('IntersectionObserver' in window) {
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    fadeObserver.observe(el);
  });
}
