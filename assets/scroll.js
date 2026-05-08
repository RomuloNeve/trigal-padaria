/* Trigal — scroll-triggered cinematics (GSAP + ScrollTrigger) */
(function () {
  if (typeof gsap === 'undefined') { console.warn('GSAP missing'); return; }
  gsap.registerPlugin(ScrollTrigger);

  // Nav scroll state
  const nav = document.getElementById('nav');
  ScrollTrigger.create({
    start: 80,
    end: 99999,
    onUpdate: self => {
      nav.classList.toggle('is-scrolled', self.scroll() > 80);
    }
  });

  // ===== HERO ===== //
  gsap.to('.hero__line > span', {
    yPercent: 0,
    duration: 1.4,
    ease: 'expo.out',
    stagger: 0.14,
    delay: 0.6,
  });
  gsap.from('.hero__top, .hero__bottom', {
    opacity: 0, y: 20, duration: 1.6, delay: 1.4, ease: 'power3.out', stagger: 0.18,
  });

  // Parallax video on scroll
  gsap.to('.hero__video', {
    yPercent: 22,
    scale: 1.1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }
  });

  // Glow blobs parallax
  gsap.to('.hero__glow--1', {
    yPercent: 30, xPercent: 10,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
  });
  gsap.to('.hero__glow--2', {
    yPercent: -20, xPercent: -8,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 2 }
  });

  // ===== MANIFESTO — word-by-word reveal ===== //
  gsap.to('.manifesto__text .word', {
    opacity: 1,
    ease: 'none',
    stagger: { each: 0.04 },
    scrollTrigger: {
      trigger: '.manifesto__text',
      start: 'top 75%',
      end: 'bottom 50%',
      scrub: 0.8,
    }
  });

  // ===== METODO — steps reveal ===== //
  gsap.utils.toArray('.step').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      rotateX: 8,
      transformOrigin: 'top center',
      duration: 1,
      ease: 'expo.out',
      delay: i * 0.07,
      scrollTrigger: { trigger: el, start: 'top 88%' },
      onStart: () => el.classList.add('is-in'),
    });
  });
  gsap.from('.metodo__quote', {
    opacity: 0, y: 40, duration: 1.4, ease: 'power3.out',
    scrollTrigger: { trigger: '.metodo__quote', start: 'top 80%' }
  });

  // ===== CARDAPIO — items stagger ===== //
  gsap.utils.toArray('.menu__family').forEach((fam) => {
    gsap.from(fam.querySelector('.menu__header'), {
      opacity: 0, y: 20, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: fam, start: 'top 85%' }
    });
    gsap.from(fam.querySelectorAll('.item'), {
      opacity: 0, y: 16, duration: 0.7, ease: 'power3.out',
      stagger: 0.05,
      scrollTrigger: { trigger: fam, start: 'top 80%' }
    });
  });

  // ===== PADEIROS ===== //
  gsap.from('.padeiro', {
    opacity: 0, y: 40, scale: 0.97, duration: 1, ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: { trigger: '.padeiros__grid', start: 'top 80%' }
  });

  // ===== TIMELINE — items reveal ===== //
  gsap.utils.toArray('.tl').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, x: -32, duration: 1, ease: 'power3.out',
      delay: i * 0.05,
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  // ===== GALERIA — staggered drop-in ===== //
  gsap.from('.galeria__grid > *', {
    opacity: 0, y: 40, scale: 0.94,
    duration: 1, ease: 'power3.out',
    stagger: 0.09,
    scrollTrigger: { trigger: '.galeria__grid', start: 'top 82%' }
  });

  // ===== IMPRENSA — quotes ===== //
  gsap.from('.quote-card', {
    opacity: 0, y: 30, duration: 1, ease: 'power3.out',
    stagger: 0.14,
    scrollTrigger: { trigger: '.imprensa__carousel', start: 'top 80%' }
  });
  gsap.from('.imprensa__logos > *', {
    opacity: 0, y: 14, duration: 0.7, ease: 'power2.out',
    stagger: 0.07,
    scrollTrigger: { trigger: '.imprensa__logos', start: 'top 90%' }
  });

  // ===== CLUBE ===== //
  gsap.from('.clube__card', {
    opacity: 0, y: 50, scale: 0.96, duration: 1, ease: 'expo.out',
    stagger: 0.14,
    scrollTrigger: { trigger: '.clube__grid', start: 'top 82%' }
  });

  // ===== Generic section heads ===== //
  gsap.utils.toArray('.section-head').forEach(el => {
    gsap.from(el.querySelectorAll(':scope > *'), {
      opacity: 0, y: 32, duration: 1.1, ease: 'expo.out',
      stagger: 0.14,
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  // ===== ENCOMENDAS list ===== //
  gsap.from('.encomendas__list li', {
    opacity: 0, x: -20, duration: 0.8, ease: 'power3.out',
    stagger: 0.09,
    scrollTrigger: { trigger: '.encomendas__list', start: 'top 82%' }
  });

  // ===== VISITE ===== //
  gsap.from('.visite__copy > *', {
    opacity: 0, y: 24, duration: 0.9, ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: { trigger: '.visite__copy', start: 'top 85%' }
  });
  gsap.from('.hour', {
    opacity: 0, y: 16, duration: 0.7, ease: 'power3.out',
    stagger: 0.09,
    scrollTrigger: { trigger: '.visite__hours', start: 'top 85%' }
  });
  gsap.from('.visite__map', {
    opacity: 0, scale: 0.95, duration: 1.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.visite__map', start: 'top 85%' }
  });

  // ===== NEWSLETTER ===== //
  gsap.from('.newsletter__inner', {
    opacity: 0, y: 30, scale: 0.98, duration: 1.2, ease: 'expo.out',
    scrollTrigger: { trigger: '.newsletter', start: 'top 78%' }
  });

  // ===== FOOTER ===== //
  gsap.from('.footer__inner > *', {
    opacity: 0, y: 20, duration: 1, ease: 'power3.out',
    stagger: 0.14,
    scrollTrigger: { trigger: '.footer', start: 'top 92%' }
  });

  // ===== SECTION EYEBROWS — slide in ===== //
  gsap.utils.toArray('.eyebrow-row').forEach(el => {
    gsap.from(el, {
      opacity: 0, x: -16, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });

  ScrollTrigger.refresh();
})();

