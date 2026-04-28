/* ============================================
   HAUS STUDIO — JavaScript
   Scroll natural + animações suaves
   ============================================ */

(function () {
  'use strict';

  // ========== UTILS ==========

  function throttle(fn, limit) {
    let last = 0;
    return function (...args) {
      const now = Date.now();
      if (now - last >= limit) {
        last = now;
        fn.apply(this, args);
      }
    };
  }

  function isMobile() {
    return window.innerWidth <= 768;
  }


  // ========== LOADER ==========

  const loader = document.getElementById('loader');
  const loaderProgress = document.getElementById('loaderProgress');
  let loadProgress = 0;

  function simulateLoader() {
    const interval = setInterval(() => {
      loadProgress += Math.random() * 20 + 8;
      if (loadProgress >= 100) {
        loadProgress = 100;
        loaderProgress.style.width = '100%';
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add('hidden');
          document.body.style.overflow = '';
          initHeroAnimations();
          dotsNav.classList.add('visible');
        }, 400);
      } else {
        loaderProgress.style.width = loadProgress + '%';
      }
    }, 100);
  }

  document.body.style.overflow = 'hidden';
  window.addEventListener('load', () => {
    setTimeout(simulateLoader, 200);
  });


  // ========== CURSOR ==========

  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  if (!isMobile()) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = 'a, button, .project-card, .service-card, .btn';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) document.body.classList.add('cursor-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) document.body.classList.remove('cursor-hover');
    });
  }


  // ========== HEADER ==========

  const header = document.getElementById('header');
  const heroSection = document.getElementById('hero');
  let lastScrollY = 0;
  let headerHidden = false;

  function updateHeader() {
    const scrollY = window.scrollY || window.pageYOffset;
    const heroBottom = heroSection ? heroSection.offsetHeight : 0;

    // Fundo do header
    if (scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Header claro/escuro baseado em se está sobre o hero
    if (scrollY < heroBottom - 100) {
      header.classList.add('on-hero');
    } else {
      header.classList.remove('on-hero');
    }

    // Esconde ao descer, mostra ao subir
    if (scrollY > 400 && scrollY > lastScrollY && !headerHidden) {
      header.classList.add('hidden');
      headerHidden = true;
    } else if (scrollY < lastScrollY && headerHidden) {
      header.classList.remove('hidden');
      headerHidden = false;
    }

    lastScrollY = scrollY;
  }


  // ========== SCROLL PROGRESS ==========

  const scrollProgressBar = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgressBar.style.width = progress + '%';
  }


  // ========== MENU MOBILE ==========

  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  let menuOpen = false;

  menuToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    menuToggle.classList.toggle('active', menuOpen);
    mobileMenu.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      menuOpen = false;
      menuToggle.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';

      const targetId = link.getAttribute('href').replace('#', '');
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ========== DOTS NAVIGATION ==========
  // Os dots apenas indicam a seção atual e permitem clicar para navegar.
  // NÃO há scroll snap — a navegação é totalmente natural.

  const sections = document.querySelectorAll('.section');
  const dotsNav = document.getElementById('sectionDots');
  const dots = document.querySelectorAll('.dot');
  let currentSection = 0;

  // Clique nos dots
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.dataset.index);
      if (sections[index]) {
        sections[index].scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Observer para detectar seção ativa
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = parseInt(entry.target.dataset.section);
        if (!isNaN(index)) {
          currentSection = index;
          dots.forEach((d, i) => d.classList.toggle('active', i === index));
        }
      }
    });
  }, {
    threshold: 0.35,
    rootMargin: '-10% 0px -10% 0px'
  });

  sections.forEach((sec) => sectionObserver.observe(sec));


  // ========== NAV LINKS DESKTOP ==========

  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.getElementById(href.replace('#', ''));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ========== INTERSECTION OBSERVER — REVEALS ==========

  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-image');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Para de observar após ativar
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  // Fallback: após o loader sumir, força verificação de elementos já visíveis
  function checkVisibleReveals() {
    revealElements.forEach((el) => {
      if (el.classList.contains('active')) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        el.classList.add('active');
        revealObserver.unobserve(el);
      }
    });
  }

  // Checa após loader e também em scroll (safety net)
  setTimeout(checkVisibleReveals, 1500);
  setTimeout(checkVisibleReveals, 3000);
  window.addEventListener('scroll', throttle(checkVisibleReveals, 200), { passive: true });


  // ========== HERO ANIMATIONS ==========

  const heroVideoWrap = document.querySelector('.hero-video-wrap');
  const heroVideo = document.getElementById('heroVideo');

  function initHeroAnimations() {
    // Zoom-out no vídeo
    if (heroVideoWrap) heroVideoWrap.classList.add('loaded');

    // Ativa reveals do hero imediatamente
    const heroReveals = document.querySelectorAll('.hero .reveal, .hero .reveal-right');
    heroReveals.forEach((el) => el.classList.add('active'));

    // Header começa sobre o hero
    header.classList.add('on-hero');
  }

  // Fallback se vídeo não carregar
  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      heroVideo.style.display = 'none';
    });
  }


  // ========== PARALLAX EM IMAGENS ==========

  const parallaxImages = document.querySelectorAll('.parallax-img');

  function updateParallax() {
    if (isMobile()) return;
    parallaxImages.forEach((img) => {
      const rect = img.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const viewCenter = window.innerHeight / 2;
      const offset = (centerY - viewCenter) * 0.06;
      img.style.transform = `translateY(${offset}px)`;
    });
  }


  // ========== MOUSE PARALLAX NOS DECORATIVOS ==========

  function handleMouseMove(e) {
    if (isMobile()) return;
    const mx = (e.clientX / window.innerWidth - 0.5) * 2;
    const my = (e.clientY / window.innerHeight - 0.5) * 2;

    const decos = document.querySelectorAll('.hero-deco');
    decos.forEach((deco, i) => {
      const factor = (i + 1) * 6;
      deco.style.transform = `translate(${mx * factor}px, ${my * factor}px)`;
    });
  }

  document.addEventListener('mousemove', throttle(handleMouseMove, 30));


  // ========== PROCESSO — TIMELINE FILL ==========

  const processSection = document.getElementById('process');
  const processLineFill = document.getElementById('processLineFill');
  const processSteps = document.querySelectorAll('.process-step');

  function updateProcessTimeline() {
    if (!processSection || !processLineFill) return;
    const rect = processSection.getBoundingClientRect();
    const sectionHeight = processSection.offsetHeight;
    const viewHeight = window.innerHeight;

    const progress = 1 - (rect.top / (viewHeight * 0.5));
    const clamped = Math.max(0, Math.min(1, progress));

    processLineFill.style.height = (clamped * 100) + '%';

    processSteps.forEach((step, i) => {
      const stepThreshold = (i + 1) / processSteps.length;
      if (clamped >= stepThreshold * 0.65) {
        step.classList.add('active');
      }
    });
  }


  // ========== BACK TO TOP ==========

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ========== SCROLL EVENT PRINCIPAL ==========

  function onScroll() {
    updateHeader();
    updateScrollProgress();
    updateParallax();
    updateProcessTimeline();
  }

  window.addEventListener('scroll', throttle(onScroll, 16), { passive: true });

  // Estado inicial
  onScroll();
  dotsNav.classList.add('visible');

})();
