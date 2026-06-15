/* =============================================
   InAmigos Foundation v2 — Full Interactivity
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNav();
  initHeroSlider();
  initTabs();
  initAccordion();
  initGallery();
  initLightbox();
  initTestimonialCarousel();
  initDonationCards();
  initCounters();
  initProgressBars();
  initScrollReveal();
  initBackToTop();
  initSmoothScroll();
  initParallax();
});

/* ── Preloader ── */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  const hidePreloader = () => {
    setTimeout(() => preloader.classList.add('hide'), 600);
  };

  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener('load', hidePreloader);
  }
  // Fallback — force hide after 3s
  setTimeout(hidePreloader, 3000);
}

/* ── Navigation ── */
function initNav() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  const items = document.querySelectorAll('[data-nav]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    links.classList.toggle('active');
    document.body.style.overflow = links.classList.contains('active') ? 'hidden' : '';
  });

  items.forEach(a => a.addEventListener('click', () => {
    toggle.classList.remove('active');
    links.classList.remove('active');
    document.body.style.overflow = '';
  }));

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 120;
    sections.forEach(s => {
      const link = document.querySelector(`[data-nav][href="#${s.id}"]`);
      if (link) {
        link.classList.toggle('active', y >= s.offsetTop && y < s.offsetTop + s.offsetHeight);
      }
    });
  });
}

/* ── Hero Slideshow ── */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  let current = 0;
  let interval;

  function goTo(i) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAuto() {
    interval = setInterval(() => goTo(current + 1), 5000);
  }

  dots.forEach(d => d.addEventListener('click', () => {
    clearInterval(interval);
    goTo(+d.dataset.slide);
    startAuto();
  }));

  startAuto();

  // Swipe support for mobile
  let touchStartX = 0;
  const hero = document.querySelector('.hero');
  hero.addEventListener('touchstart', e => touchStartX = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      clearInterval(interval);
      goTo(current + (diff > 0 ? 1 : -1));
      startAuto();
    }
  }, { passive: true });
}

/* ── Tabs (Causes) ── */
function initTabs() {
  const btns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');

  btns.forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btns.forEach(b => b.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    
    const targetPanel = document.getElementById('tab-' + btn.dataset.tab);
    if (targetPanel) {
      targetPanel.classList.add('active');
      // Re-animate progress bars in new tab
      const fills = targetPanel.querySelectorAll('.progress-fill');
      fills.forEach(f => {
        f.style.width = '0';
        setTimeout(() => f.style.width = f.dataset.width + '%', 100);
      });
    }
  }));
}

/* ── Accordion (Volunteers) ── */
function initAccordion() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

      // Toggle clicked
      if (!isActive) item.classList.add('active');
    });
  });
}

/* ── Gallery Filter ── */
function initGallery() {
  const btns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');

  btns.forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    items.forEach((item, i) => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hidden', !show);
      if (show) {
        item.style.animation = `fadeUp .4s ease ${i * .05}s both`;
      }
    });
  }));
}

/* ── Lightbox ── */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const items = document.querySelectorAll('.gallery-item');
  let sources = [];
  let currentIdx = 0;

  function updateSources() {
    sources = [...document.querySelectorAll('.gallery-item:not(.hidden)')].map(i => i.dataset.src);
  }

  function open(idx) {
    updateSources();
    currentIdx = idx;
    lbImg.src = sources[currentIdx];
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach(item => item.addEventListener('click', () => {
    updateSources();
    currentIdx = sources.indexOf(item.dataset.src);
    open(currentIdx);
  }));

  document.getElementById('lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });

  document.getElementById('lightbox-prev').addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + sources.length) % sources.length;
    lbImg.src = sources[currentIdx];
  });

  document.getElementById('lightbox-next').addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % sources.length;
    lbImg.src = sources[currentIdx];
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lightbox-next').click();
  });
}

/* ── Testimonial Carousel ── */
function initTestimonialCarousel() {
  const track = document.getElementById('testimonial-track');
  if (!track) return;
  const cards = track.querySelectorAll('.testimonial-card');
  if (cards.length === 0) return;
  
  let pos = 0;

  function getVisible() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateSlide() {
    const max = cards.length - getVisible();
    pos = Math.max(0, Math.min(pos, max));
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(window.getComputedStyle(track).gap) || 24;
    track.style.transform = `translateX(-${pos * (cardWidth + gap)}px)`;
  }

  function slide(dir) {
    pos += dir;
    updateSlide();
  }

  const prevBtn = document.getElementById('test-prev');
  const nextBtn = document.getElementById('test-next');
  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); slide(-1); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); slide(1); });

  // Auto play
  let autoInterval = setInterval(() => {
    const max = cards.length - getVisible();
    pos = pos >= max ? 0 : pos + 1;
    updateSlide();
  }, 4000);

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(autoInterval));
  track.addEventListener('mouseleave', () => {
    autoInterval = setInterval(() => {
      const max = cards.length - getVisible();
      pos = pos >= max ? 0 : pos + 1;
      updateSlide();
    }, 4000);
  });

  window.addEventListener('resize', updateSlide);
}

/* ── Donation Cards ── */
function initDonationCards() {
  const cards = document.querySelectorAll('.cta-card');
  const donateBtn = document.getElementById('donate-btn');
  if (!donateBtn) return;

  cards.forEach(card => card.addEventListener('click', (e) => {
    e.stopPropagation();
    cards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    const amount = card.dataset.amount;
    donateBtn.innerHTML = `<i class="fa-solid fa-heart"></i> Donate ₹${Number(amount).toLocaleString('en-IN')}`;
  }));
}

/* ── Counters ── */
function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = +el.dataset.count;
  const duration = 2200;
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.floor(eased * target);
    el.textContent = (target >= 1000 ? val.toLocaleString('en-IN') : val) + '+';
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ── Progress Bars ── */
function initProgressBars() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.progress-fill').forEach(f => observer.observe(f));
}

/* ── Scroll Reveal ── */
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── Back to Top ── */
function initBackToTop() {
  const btn = document.getElementById('btt');
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Smooth Scroll ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ── Parallax on Hero Images ── */
function initParallax() {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelectorAll('.hero-slide').forEach(s => {
      s.style.backgroundPositionY = `${50 + y * 0.08}%`;
    });
  });
}

/* ── Contact Form Submit ── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Sent Successfully!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    document.getElementById('contact-form').reset();
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; }, 3000);
  }, 1500);
}
