// ==========================================
// AADITYA SOLARS — script.js
// ==========================================

'use strict';

/* ── Navbar Scroll ── */
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('back-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backTop && backTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backTop && backTop.classList.remove('visible');
  }
});

/* ── Mobile Menu ── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

burger && burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

// Close menu on link click
mobileMenu && mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

/* ── Smooth Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── Back to Top ── */
backTop && backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Scroll Reveal ── */
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

/* ── Counter Animation ── */
function animateCount(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ── Contact Form ── */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm && contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const btn = this.querySelector('.form-submit');
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;

  // Simulate form submission (replace with real API call)
  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.disabled = false;

    // Save to localStorage for admin panel
    const enquiries = JSON.parse(localStorage.getItem('aaditya_enquiries') || '[]');
    enquiries.unshift({
      id: Date.now(),
      name: contactForm.querySelector('#fname').value + ' ' + contactForm.querySelector('#lname').value,
      email: contactForm.querySelector('#email').value,
      phone: contactForm.querySelector('#phone').value,
      service: contactForm.querySelector('#service').value,
      message: contactForm.querySelector('#message').value,
      date: new Date().toLocaleString(),
      status: 'new'
    });
    localStorage.setItem('aaditya_enquiries', JSON.stringify(enquiries));
    localStorage.setItem('aaditya_total_enquiries', enquiries.length);

    formSuccess.style.display = 'block';
    contactForm.reset();
    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  }, 1800);
});

/* ── Newsletter ── */
const newsletterForm = document.getElementById('newsletter-form');
newsletterForm && newsletterForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const input = this.querySelector('input');
  const btn = this.querySelector('button');
  btn.innerHTML = '<i class="fas fa-check"></i>';
  btn.style.background = '#00C864';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
    btn.style.background = '';
    input.value = '';
  }, 2500);
});

/* ── Product Enquiry ── */
document.querySelectorAll('.product-cta').forEach(btn => {
  btn.addEventListener('click', function () {
    const card = this.closest('.product-card');
    const name = card.querySelector('.product-name').textContent;
    const serviceSelect = document.querySelector('#service');
    if (serviceSelect) {
      document.querySelector('#contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const msgArea = document.querySelector('#message');
        if (msgArea) msgArea.value = `Hi, I'm interested in: ${name}. Please provide more details.`;
      }, 800);
    }
  });
});

/* ── Ticker Duplicate ── */
const tickerInner = document.querySelector('.ticker-inner');
if (tickerInner) {
  tickerInner.innerHTML += tickerInner.innerHTML;
}

/* ── Active Nav on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinksAll.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--solar-gold)' : '';
  });
});

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  // Update admin stats from localStorage
  const totalEnquiries = localStorage.getItem('aaditya_total_enquiries') || 0;
  console.log(`%cAaditya Solars ☀️`, 'color:#FFB800;font-size:20px;font-weight:bold;');
  console.log(`Total enquiries: ${totalEnquiries}`);
});
