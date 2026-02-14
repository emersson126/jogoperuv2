(() => {
  // Mobile menu
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  if (btn && menu) {
    btn.addEventListener('click', () => {
      menu.classList.toggle('d-none');
    });
  }

  // Smooth anchors (Bootstrap doesn't do it by default)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
      if (menu && !menu.classList.contains('d-none')) menu.classList.add('d-none');
    });
  });

  // Hero slider
  const slides = [
    'El fútbol<br>no termina<br>en la cancha',
    'El fútbol<br>determina<br>tu pasión',
    'El fútbol<br>no se mancha<br>en la cancha',
  ];
  const heroTitle = document.getElementById('heroTitle');
  const dots = document.querySelectorAll('.dot');
  const bgs = document.querySelectorAll('.hero-slide-bg');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    if (index === currentSlide) return;
    bgs.forEach((bg, i) => bg.classList.toggle('active', i === index));
    heroTitle.style.opacity = '0';
    setTimeout(() => {
      heroTitle.innerHTML = slides[index];
      heroTitle.style.opacity = '1';
    }, 500);
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    currentSlide = index;
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 7000);
    });
  });

  var heroLeft = document.getElementById('heroLeft');
  var heroRight = document.getElementById('heroRight');
  if (heroLeft) heroLeft.addEventListener('click', () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 7000);
  });
  if (heroRight) heroRight.addEventListener('click', () => {
    nextSlide();
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 7000);
  });

  slideInterval = setInterval(nextSlide, 7000);

  // Hero video – autoplay with smooth reveal
  const video = document.getElementById('heroVideo');
  const poster = document.getElementById('videoPoster');
  const videoCta = document.querySelector('.hero-video-cta');
  if (video && poster) {
    function revealVideo() {
      video.classList.add('is-ready');
      poster.classList.add('is-hidden');
      if (videoCta) videoCta.classList.add('is-visible');
    }
    // canplaythrough = enough data to play without buffering
    video.addEventListener('canplaythrough', function once() {
      video.removeEventListener('canplaythrough', once);
      video.play().then(revealVideo).catch(revealVideo);
    });
    // fallback: if already buffered
    if (video.readyState >= 4) {
      video.play().then(revealVideo).catch(revealVideo);
    }
  }

  // Sponsors carousel – infinite loop
  const track = document.querySelector('.sponsors-track');
  const arrowL = document.querySelector('.sponsor-arrow--left');
  const arrowR = document.querySelector('.sponsor-arrow--right');
  if (track && arrowL && arrowR) {
    const origItems = Array.from(track.children);
    const total = origItems.length;
    const gap = 24;
    const visible = 4;

    // Size links to fit exactly 4 in the container
    function sizeItems() {
      const containerW = track.parentElement.offsetWidth;
      const itemW = (containerW - gap * (visible - 1)) / visible;
      track.querySelectorAll('a').forEach(a => { a.style.width = itemW + 'px'; });
      track.querySelectorAll('.sponsor-img').forEach(img => { img.style.width = '100%'; });
    }
    sizeItems();
    window.addEventListener('resize', sizeItems);

    // Clone all items and append for seamless loop
    origItems.forEach(item => track.appendChild(item.cloneNode(true)));
    sizeItems();

    let idx = 0;
    let isMoving = false;

    function getStep() { return origItems[0].offsetWidth + gap; }

    function jumpTo(i, animate) {
      if (!animate) track.style.transition = 'none';
      track.style.transform = 'translateX(-' + (i * getStep()) + 'px)';
      if (!animate) track.offsetHeight; // force reflow
      if (!animate) track.style.transition = '';
    }

    function move(dir) {
      if (isMoving) return;
      isMoving = true;
      idx += dir;
      track.style.transform = 'translateX(-' + (idx * getStep()) + 'px)';

      track.addEventListener('transitionend', function once() {
        track.removeEventListener('transitionend', once);
        if (idx >= total) { idx = 0; jumpTo(0, false); }
        if (idx < 0) { idx = total - 1; jumpTo(total - 1, false); }
        isMoving = false;
      });
    }

    let carouselInterval = setInterval(() => move(1), 10000);
    function resetCarousel() {
      clearInterval(carouselInterval);
      carouselInterval = setInterval(() => move(1), 10000);
    }

    arrowR.addEventListener('click', () => { move(1); resetCarousel(); });
    arrowL.addEventListener('click', () => { move(-1); resetCarousel(); });
  }

  // Torneo slider
  const torneoSlider = document.getElementById('torneoSlider');
  if (torneoSlider) {
    const tSlides = torneoSlider.querySelectorAll('.torneo-slide');
    const tDots = torneoSlider.querySelectorAll('[data-torneo-slide]');
    let tCurrent = 0;

    function torneoGoTo(i) {
      tSlides.forEach((s, idx) => s.classList.toggle('active', idx === i));
      tDots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      tCurrent = i;
    }

    let tInterval = setInterval(() => torneoGoTo((tCurrent + 1) % tSlides.length), 15000);

    function resetTInterval() {
      clearInterval(tInterval);
      tInterval = setInterval(() => torneoGoTo((tCurrent + 1) % tSlides.length), 15000);
    }

    tDots.forEach((d, i) => {
      d.addEventListener('click', () => { torneoGoTo(i); resetTInterval(); });
    });

    var tLeft = document.getElementById('torneoLeft');
    var tRight = document.getElementById('torneoRight');
    if (tLeft) tLeft.addEventListener('click', () => {
      torneoGoTo((tCurrent - 1 + tSlides.length) % tSlides.length);
      resetTInterval();
    });
    if (tRight) tRight.addEventListener('click', () => {
      torneoGoTo((tCurrent + 1) % tSlides.length);
      resetTInterval();
    });
  }
})();