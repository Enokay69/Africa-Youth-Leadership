/*
  Africa Youth Leadership Network (AYLN) — Script
  - Smooth scrolling
  - Mobile navigation
  - Section reveal on scroll
  - Contact form validation
  - Avatar initials generation
  - Active link highlighting
*/

// Utility: Selectors
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// Mobile Navigation Toggle
(() => {
  const toggle = $('.nav-toggle');
  const nav = $('.site-nav');
  if (!toggle || !nav) return;
  const setExpanded = (val) => toggle.setAttribute('aria-expanded', String(val));
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    setExpanded(isOpen);
  });
})();

// Smooth Scrolling for in-page links
(() => {
  const links = $$('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const el = $(targetId);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nav = $('.site-nav');
      if (nav && nav.classList.contains('open')) nav.classList.remove('open');
      const toggle = $('.nav-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// Section Reveal on Scroll
(() => {
  const reveals = $$('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { rootMargin: '0px 0px -80px 0px', threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
})();

// Avatar Initials Generation from data-name
(() => {
  const avatars = $$('.avatar');
  avatars.forEach((avatar) => {
    const name = avatar.getAttribute('data-name') || '';
    const initials = name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('');
    avatar.textContent = initials || 'AY';
  });
})();

// Active Nav Link Highlighting
(() => {
  const sections = ['home', 'about', 'executive', 'programs', 'events', 'membership', 'contact']
    .map((id) => ({ id, el: document.getElementById(id) }))
    .filter((s) => s.el);
  const navLinks = $$('nav.site-nav a');
  const map = new Map(navLinks.map((a) => [a.getAttribute('href').replace('#', ''), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const id = entry.target.id;
      const link = map.get(id);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0.2 });
  sections.forEach((s) => io.observe(s.el));
})();

// Contact Form Validation
(() => {
  const form = $('#contact-form');
  if (!form) return;
  const statusEl = $('.form-status', form.parentElement);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setStatus = (msg, ok = true) => {
    statusEl.textContent = msg;
    statusEl.style.color = ok ? '#115f47' : '#b00020';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const message = $('#message').value.trim();
    let valid = true;

    if (name.length < 2) { valid = false; setStatus('Please enter your full name.', false); }
    else if (!emailRegex.test(email)) { valid = false; setStatus('Please enter a valid email address.', false); }
    else if (message.length < 10) { valid = false; setStatus('Your message should be at least 10 characters.', false); }

    if (!valid) return;

    // Simulate network submission — ready to integrate with backend endpoint
    setStatus('Submitting…', true);
    setTimeout(() => {
      setStatus('Thank you! Your message has been received. We will get back to you soon.', true);
      form.reset();
    }, 900);
  });
})();
