/* ==========================================================================
   TRUJILLO DETAILING — INTERACTIONS, FAQ, REVEAL & WHATSAPP BOOKING
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Navigation Toggle
  var menuToggle = document.querySelector('.menu-toggle');
  var mainNav = document.querySelector('.main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close nav when clicking a link
    var navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Calm Photographic Reveal Animations (White Details DNA)
  var revealItems = document.querySelectorAll('.reveal');
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('visible');
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight && el.offsetHeight < window.innerHeight) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      }
    });
  }

  // 3. FAQ Accordion
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        var otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 4. Booking Form -> Prefilled WhatsApp Message to 14168202897
  var bookingForm = document.getElementById('whatsapp-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('bf-name') || {}).value || '';
      var phone = (document.getElementById('bf-phone') || {}).value || '';
      var vehicle = (document.getElementById('bf-vehicle') || {}).value || '';
      var service = (document.getElementById('bf-service') || {}).value || '';
      var message = (document.getElementById('bf-message') || {}).value || '';

      var lines = [
        'Hi Trujillo Detailing, I would like to book a detail:',
        '• Name: ' + name.trim(),
        '• Phone: ' + phone.trim(),
        '• Vehicle: ' + vehicle.trim(),
        '• Service / Package: ' + service.trim()
      ];
      if (message.trim()) {
        lines.push('• Message: ' + message.trim());
      }

      var waUrl = 'https://wa.me/14168202897?text=' + encodeURIComponent(lines.join('\n'));
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  const header = document.querySelector('.overlay-nav');
  if (header) {
    const updateHeader = () => header.classList.toggle('solid', window.scrollY > 24);
    updateHeader();
    window.addEventListener('scroll', updateHeader, {passive:true});
  }

  function closeMenu() {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded','false');
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mainNav.classList.contains('open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.matchMedia('(max-width:1000px)').addEventListener('change', closeMenu);

  document.querySelectorAll('.package-card-link').forEach(link => {
    const name = link.closest('article').querySelector('.package-name').textContent.trim();
    link.setAttribute('aria-label','Choose ' + name);
    link.addEventListener('click', () => {
      document.getElementById('bf-service').value = name;
    });
  });

  const viewer = document.querySelector('.viewer');
  const frames = Array.from(document.querySelectorAll('.gallery-item, .gallery-frame'));
  if (!frames.length || !viewer.showModal) return;
  const photo = viewer.querySelector('img');
  const [close, previous, next] = viewer.querySelectorAll('button');
  let current = 0;
  function showPhoto(index) {
    current = (index + frames.length) % frames.length;
    const source = frames[current].querySelector('img');
    photo.src = source.src;
    photo.alt = source.alt;
    viewer.querySelector('output').textContent = (current + 1) + ' / ' + frames.length;
  }
  frames.forEach((frame, index) => {
    frame.tabIndex = 0;
    frame.setAttribute('role','button');
    frame.setAttribute('aria-label','Enlarge ' + frame.querySelector('img').alt);
    frame.addEventListener('click', () => {
      showPhoto(index);
      viewer.showModal();
    });
    frame.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        frame.click();
      }
    });
  });
  close.onclick = () => viewer.close();
  previous.onclick = () => showPhoto(current - 1);
  next.onclick = () => showPhoto(current + 1);
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  };
});

document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('hero-video');
  if (!video) return;
  const toggle = document.querySelector('.video-toggle');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateToggle() {
    toggle.textContent = video.paused ? '▶' : 'Ⅱ';
    toggle.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  }
  function playHero() {
    if (!video.src) video.src = video.dataset.src;
    video.muted = true;
    video.play().catch(updateToggle);
  }
  video.addEventListener('playing', updateToggle);
  video.addEventListener('pause', updateToggle);
  video.addEventListener('error', () => {
    video.hidden = toggle.hidden = true;
  });
  toggle.hidden = false;
  toggle.addEventListener('click', () => video.paused ? playHero() : video.pause());
  reduced.addEventListener('change', () => { if (reduced.matches) video.pause(); });
  if (!reduced.matches) playHero();
});
