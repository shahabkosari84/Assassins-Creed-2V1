(() => {
  const intro = document.getElementById('introScreen');
  const enter = document.getElementById('enterButton');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const progress = document.getElementById('progressBar');
  const toTop = document.getElementById('toTop');
  const glow = document.querySelector('.cursor-glow');

  // Cinematic opening seal
  document.body.classList.add('locked');
  enter.addEventListener('click', () => {
    intro.classList.add('exit');
    document.body.classList.remove('locked');
    window.setTimeout(() => intro.remove(), 1400);
  });

  // Mobile navigation
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
  }));

  // Scroll progress and back-to-top visibility
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    toTop.classList.toggle('visible', window.scrollY > 650);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal sections as they enter the viewport
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Gentle pointer glow on devices with a fine pointer
  if (window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', e => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }, { passive: true });
  } else {
    glow.style.display = 'none';
  }

  // Subtle parallax on the hero character
  const parallax = document.querySelector('[data-parallax]');
  if (parallax && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('scroll', () => {
      const amount = Math.min(window.scrollY, 650) * Number(parallax.dataset.parallax);
      parallax.style.transform = `translateY(${amount}px)`;
    }, { passive: true });
  }

  // Image archive lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    window.setTimeout(() => { if (!lightbox.classList.contains('open')) lightboxImage.src = ''; }, 350);
  };
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = item.querySelector('img').alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
})();