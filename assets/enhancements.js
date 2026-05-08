/* ===== Trigal — Enhancements JS ===== */
(function () {
  'use strict';

  // ===== PAGE LOADER =====
  const loader = document.getElementById('page-loader');
  const progress = document.getElementById('loader-progress');
  if (loader && progress) {
    let pct = 0;
    const tick = setInterval(() => {
      pct += Math.random() * 18 + 8;
      if (pct >= 100) { pct = 100; clearInterval(tick); }
      progress.style.width = pct + '%';
    }, 120);
    window.addEventListener('load', () => {
      progress.style.width = '100%';
      setTimeout(() => loader.classList.add('is-done'), 400);
    });
    // Fallback: hide after 2.5s regardless
    setTimeout(() => loader.classList.add('is-done'), 2500);
  }

  // ===== CUSTOM CURSOR =====
  const cursor = document.querySelector('.cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    const dot = cursor.querySelector('.cursor__dot');
    const ring = cursor.querySelector('.cursor__ring');
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
    });

    // Ring follows with lag
    (function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.transform = `translate(calc(${rx}px - 50%), calc(${ry}px - 50%))`;
      requestAnimationFrame(animateRing);
    })();

    document.querySelectorAll('a, button, .item, .step, .padeiro, .clube__card').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
    });

    document.addEventListener('mousedown', () => cursor.classList.add('is-clicking'));
    document.addEventListener('mouseup', () => cursor.classList.remove('is-clicking'));
  }

  // ===== MOBILE MENU =====
  const burger = document.querySelector('.nav__burger');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.querySelector('.mobile-menu__overlay');
  const closeBtn = document.querySelector('.mobile-menu__close');
  const mmLinks = document.querySelectorAll('.mm__link');

  function openMenu() {
    mobileMenu.classList.add('is-open');
    overlay.classList.add('is-visible');
    burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    mobileMenu.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';

    // Stagger links
    mmLinks.forEach((link, i) => {
      link.style.transitionDelay = `${0.05 + i * 0.06}s`;
    });
  }

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    mmLinks.forEach(link => { link.style.transitionDelay = '0s'; });
  }

  if (burger) {
    burger.addEventListener('click', () => {
      mobileMenu.classList.contains('is-open') ? closeMenu() : openMenu();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  mmLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) closeMenu();
  });

  // ===== FORNO TIME COUNTER =====
  // Shows how long the oven has been on (since 04:17)
  const fornoEl = document.querySelector('.forno-time');
  if (fornoEl) {
    function updateFornoTime() {
      const now = new Date();
      const start = new Date(now);
      start.setHours(4, 17, 0, 0);
      if (now < start) start.setDate(start.getDate() - 1);
      const diff = Math.floor((now - start) / 1000);
      const h = Math.floor(diff / 3600).toString().padStart(2, '0');
      const m = Math.floor((diff % 3600) / 60).toString().padStart(2, '0');
      fornoEl.textContent = `04h17 (${h}h${m} aceso)`;
    }
    updateFornoTime();
    setInterval(updateFornoTime, 60000);
  }

  // ===== IMPRENSA CAROUSEL =====
  const track = document.getElementById('imprensa-track');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (track && dots.length) {
    let current = 0;
    const total = dots.length;

    function goTo(idx) {
      current = (idx + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => {
        d.classList.toggle('is-active', i === current);
        d.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

    // Auto-advance
    let autoplay = setInterval(() => goTo(current + 1), 5000);
    track.closest('.imprensa__carousel').addEventListener('mouseenter', () => clearInterval(autoplay));
    track.closest('.imprensa__carousel').addEventListener('mouseleave', () => {
      autoplay = setInterval(() => goTo(current + 1), 5000);
    });

    // Touch swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
    });
  }

  // ===== GSAP ENHANCEMENTS (runs after GSAP loads) =====
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Clube cards
    gsap.from('.clube__card', {
      opacity: 0, y: 40, duration: 0.9, ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: '.clube__grid', start: 'top 80%' }
    });

    // Visite map
    gsap.from('.visite__map', {
      opacity: 0, scale: 0.96, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.visite__map', start: 'top 85%' }
    });

    // Horizontal marquee speed on scroll
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      gsap.to('.marquee__track', {
        x: '-=60',
        ease: 'none',
        scrollTrigger: {
          trigger: '.marquee',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      });
    }

    ScrollTrigger.refresh();
  }

  // Wait for GSAP to be available
  if (typeof gsap !== 'undefined') {
    initGSAP();
  } else {
    window.addEventListener('load', initGSAP);
  }

  // ===== ACTIVE NAV LINK on scroll =====
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav__links a');

  if (navLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
  }

})();
