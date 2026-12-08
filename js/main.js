/* ==========================================================================
   Reizzy7 Portfolio - Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const headerEl = document.getElementById('site-header');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navOverlay = document.getElementById('nav-transition-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const navTriggers = document.querySelectorAll('.nav-trigger');
  const typedNameEl = document.getElementById('typed-name');
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const submitIcon = document.getElementById('submit-icon');
  const submitText = document.getElementById('submit-text');
  const formStatus = document.getElementById('form-status');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  /* ------------------------------------------------------------------------
     1. Theme Switcher (Dark Galaxy <-> Uncommon Light) + Click Animation
     ------------------------------------------------------------------------ */
  const savedTheme = localStorage.getItem('reizzy7-theme') || 'dark';
  applyTheme(savedTheme, false);

  function applyTheme(theme, animate = true) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('reizzy7-theme', theme);

    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#070518' : '#f5f1e8');
    }

    if (animate && themeToggleBtn) {
      themeToggleBtn.classList.remove('is-animating');
      void themeToggleBtn.offsetWidth;
      themeToggleBtn.classList.add('is-animating');
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme');
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme, true);
    });
  }

  /* ------------------------------------------------------------------------
     2. Typing + Deleting Loop Animation ("Muhamad Raihan Firdaus")
     ------------------------------------------------------------------------ */
  if (typedNameEl) {
    const fullName = 'Muhamad Raihan Firdaus';
    let charIndex = 0;
    let isDeleting = false;

    function runTypewriter() {
      if (!isDeleting) {
        charIndex += 1;
        typedNameEl.textContent = fullName.slice(0, charIndex);

        if (charIndex === fullName.length) {
          isDeleting = true;
          setTimeout(runTypewriter, 1900);
          return;
        }
        setTimeout(runTypewriter, 85);
      } else {
        charIndex -= 1;
        typedNameEl.textContent = fullName.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          setTimeout(runTypewriter, 450);
          return;
        }
        setTimeout(runTypewriter, 42);
      }
    }

    runTypewriter();
  }

  /* ------------------------------------------------------------------------
     3. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  function openMobileMenu() {
    mainNav.classList.add('is-open');
    hamburgerBtn.classList.add('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    navBackdrop.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mainNav.classList.remove('is-open');
    hamburgerBtn.classList.remove('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    navBackdrop.classList.remove('is-visible');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('is-open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMobileMenu);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mainNav.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     4. Animated Navigation Transition & Scroll Spy
     ------------------------------------------------------------------------ */
  function triggerNavTransition(targetSection) {
    if (navOverlay) {
      navOverlay.classList.remove('is-active');
      void navOverlay.offsetWidth;
      navOverlay.classList.add('is-active');
      setTimeout(() => {
        navOverlay.classList.remove('is-active');
      }, 700);
    }

    if (targetSection) {
      targetSection.classList.remove('section-entering');
      void targetSection.offsetWidth;
      targetSection.classList.add('section-entering');
      setTimeout(() => {
        targetSection.classList.remove('section-entering');
      }, 750);
    }
  }

  function setActiveNavLink(targetId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-target') === targetId;
      link.classList.toggle('active', isMatch);
    });
  }

  navTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const targetId = trigger.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);

      if (!targetSection) return;
      e.preventDefault();

      if (mainNav.classList.contains('is-open')) {
        closeMobileMenu();
      }

      setActiveNavLink(targetId);
      triggerNavTransition(targetSection);

      const headerOffset = headerEl ? headerEl.offsetHeight + 14 : 84;
      const topPosition = targetSection.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, topPosition),
        behavior: 'smooth',
      });

      history.replaceState(null, '', `#${targetId}`);
    });
  });

  window.addEventListener(
    'scroll',
    () => {
      if (!headerEl) return;
      headerEl.classList.toggle('scrolled', window.scrollY > 20);
    },
    { passive: true }
  );

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animation for Cards & Timeline
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal-item');
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const parent = entry.target.parentElement;
          if (parent) {
            const siblings = Array.from(parent.children).filter((el) =>
              el.classList.contains('reveal-item')
            );
            const idx = siblings.indexOf(entry.target);
            if (idx > 0) {
              entry.target.style.transitionDelay = `${Math.min(idx * 70, 350)}ms`;
            }
          }
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-revealed'));
  }

  /* ------------------------------------------------------------------------
     6. Galaxy Starfield Canvas (Active in Dark Mode)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('galaxy-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let stars = [];
    let shootingStar = null;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
    }

    function createStars() {
      const count = Math.min(160, Math.floor((canvas.width * canvas.height) / 9500));
      const palette = ['#ffffff', '#e0e7ff', '#c4b5fd', '#67e8f9', '#f9a8d4'];
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.7 + 0.35,
        alpha: Math.random() * 0.75 + 0.2,
        twinkleSpeed: Math.random() * 0.018 + 0.005,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
      }));
    }

    function spawnShootingStar() {
      if (shootingStar || Math.random() > 0.007) return;
      shootingStar = {
        x: Math.random() * canvas.width * 0.8,
        y: Math.random() * canvas.height * 0.35,
        vx: 9 + Math.random() * 5,
        vy: 4 + Math.random() * 3,
        length: 90 + Math.random() * 50,
        alpha: 1,
      };
    }

    function drawGalaxy() {
      if (htmlEl.getAttribute('data-theme') === 'dark') {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const star of stars) {
          star.phase += star.twinkleSpeed;
          const currentAlpha = Math.max(0.15, star.alpha + Math.sin(star.phase) * 0.3);
          ctx.globalAlpha = Math.min(1, currentAlpha);
          ctx.fillStyle = star.color;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        spawnShootingStar();
        if (shootingStar) {
          ctx.save();
          ctx.globalAlpha = shootingStar.alpha;
          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            shootingStar.x - shootingStar.length,
            shootingStar.y - shootingStar.length * 0.45
          );
          grad.addColorStop(0, '#67e8f9');
          grad.addColorStop(1, 'transparent');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(
            shootingStar.x - shootingStar.length,
            shootingStar.y - shootingStar.length * 0.45
          );
          ctx.stroke();
          ctx.restore();

          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.alpha -= 0.02;

          if (shootingStar.alpha <= 0) {
            shootingStar = null;
          }
        }
        ctx.globalAlpha = 1;
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      requestAnimationFrame(drawGalaxy);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      drawGalaxy();
    }
  }

  /* ------------------------------------------------------------------------
     7. Message Box Form Submission (Directly to raihanfirdaus627@gmail.com)
     ------------------------------------------------------------------------ */
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !subject || !message) {
        showFormStatus('Mohon lengkapi seluruh kolom sebelum mengirim pesan.', 'error');
        return;
      }

      setSubmitting(true);

      try {
        const response = await fetch('https://formsubmit.co/ajax/raihanfirdaus627@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _subject: `[Reizzy7 Portfolio] ${subject}`,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const result = await response.json();

        if (response.ok && (result.success === 'true' || result.success === true)) {
          showFormStatus(
            'Terima kasih! Pesan Anda berhasil dikirim ke email Muhamad Raihan Firdaus.',
            'success'
          );
          contactForm.reset();
        } else {
          if (result.message && result.message.toLowerCase().includes('activat')) {
            showFormStatus(
              'Form butuh aktivasi pertama kali. Membuka halaman aktivasi FormSubmit...',
              'error'
            );
            contactForm.submit();
            return;
          }
          throw new Error(result.message || 'Pengiriman gagal');
        }
      } catch (err) {
        const mailtoLink = `mailto:raihanfirdaus627@gmail.com?subject=${encodeURIComponent(
          `[Reizzy7] ${subject}`
        )}&body=${encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`)}`;

        showFormStatus(
          `Pengiriman AJAX terblokir/belum aktif. <button type="button" id="fallback-submit-btn" style="background:none;border:none;color:inherit;text-decoration:underline;font-weight:700;cursor:pointer;">Klik di sini untuk kirim langsung via FormSubmit</button> atau <a href="${mailtoLink}">kirim via aplikasi Email</a>.`,
          'error'
        );

        const fallbackBtn = document.getElementById('fallback-submit-btn');
        if (fallbackBtn) {
          fallbackBtn.addEventListener('click', () => contactForm.submit());
        }
      } finally {
        setSubmitting(false);
      }
    });
  }

  function setSubmitting(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    if (isLoading) {
      submitIcon.className = 'fa-solid fa-spinner fa-spin';
      submitText.textContent = 'Mengirim Pesan...';
    } else {
      submitIcon.className = 'fa-solid fa-paper-plane';
      submitText.textContent = 'Kirim Pesan Sekarang';
    }
  }

  function showFormStatus(htmlMessage, type) {
    if (!formStatus) return;
    formStatus.innerHTML = htmlMessage;
    formStatus.className = `form-status is-visible ${type === 'success' ? 'is-success' : 'is-error'}`;
  }
});
