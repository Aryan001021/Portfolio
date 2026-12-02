(() => {
  'use strict';

  // Mobile navigation toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal animations on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav highlighting on index page
  const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const observedSections = Array.from(sectionLinks)
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          sectionLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  // Project category filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  // Click-to-load YouTube embeds
  document.querySelectorAll('.video-facade[data-youtube-id]').forEach((facade) => {
    facade.addEventListener('click', () => {
      const id = facade.dataset.youtubeId;
      if (!id) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = facade.getAttribute('aria-label') || 'Project Showcase Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      facade.replaceWith(iframe);
    });
  });

  // Shared helper: mount WebGL demo or show PC-required notice on mobile
  const isMobileDevice = () =>
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 900);

  const mountIframe = (container, src, title, id) => {
    container.innerHTML = '';
    const iframe = document.createElement('iframe');
    if (id) iframe.id = id;
    iframe.src = src;
    iframe.title = title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; gamepad; pointer-lock';
    iframe.allowFullscreen = true;
    container.appendChild(iframe);
  };

  const renderDemoStage = (container, { url, title, youtubeId, iframeId }) => {
    const isLocalWebGL = url && url.startsWith('./demos/');
    if (isLocalWebGL && isMobileDevice()) {
      container.innerHTML = '';
      const notice = document.createElement('div');
      notice.className = 'demo-mobile-notice';

      const heading = document.createElement('h3');
      heading.textContent = 'Open on PC to Play Live WebGL Demo';

      const text = document.createElement('p');
      text.textContent =
        'This interactive Unity WebGL build requires a desktop PC (keyboard/mouse & desktop memory).';

      notice.appendChild(heading);
      notice.appendChild(text);

      if (youtubeId) {
        const watchBtn = document.createElement('button');
        watchBtn.type = 'button';
        watchBtn.className = 'btn btn-primary btn-sm';
        watchBtn.textContent = 'Watch Video Showcase';
        watchBtn.addEventListener('click', () => {
          mountIframe(
            container,
            `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`,
            `${title} Showcase Video`,
            iframeId
          );
        });
        notice.appendChild(watchBtn);
      }

      container.appendChild(notice);
      return;
    }

    if (url) {
      mountIframe(container, url, `${title} Live Demo`, iframeId);
    }
  };

  // Interactive WebGL Demo Modal (index.html)
  const demoModal = document.getElementById('demo-modal');
  const demoStage = document.getElementById('demo-modal-stage');
  const demoTitle = document.getElementById('demo-modal-title');
  const demoItch = document.getElementById('demo-modal-itch');
  const demoClose = document.getElementById('demo-modal-close');
  const demoFullscreen = document.getElementById('demo-modal-fullscreen');

  const closeDemoModal = () => {
    if (!demoModal || !demoStage) return;
    demoModal.hidden = true;
    demoStage.innerHTML = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-demo-url]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!demoModal || !demoStage) return;
      const url = trigger.dataset.demoUrl;
      const title = trigger.dataset.demoTitle || 'Live Demo';
      const itchUrl = trigger.dataset.demoItch || '#';
      const youtubeId = trigger.dataset.demoYoutube || '';

      demoTitle.textContent = title;
      demoItch.href = itchUrl;
      renderDemoStage(demoStage, { url, title, youtubeId });

      demoModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (demoClose) demoClose.addEventListener('click', closeDemoModal);
  if (demoModal) {
    demoModal.addEventListener('click', (e) => {
      if (e.target === demoModal) closeDemoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !demoModal.hidden) closeDemoModal();
    });
  }

  if (demoFullscreen && demoStage) {
    demoFullscreen.addEventListener('click', () => {
      const target = demoStage.querySelector('iframe') || demoStage;
      if (target.requestFullscreen) target.requestFullscreen();
    });
  }

  // Demo Hub switcher (demos.html)
  const arcadeTabs = document.querySelectorAll('.demo-tab[data-arcade-demo]');
  const arcadeStage = document.getElementById('arcade-stage');
  const arcadeTitle = document.getElementById('arcade-title');
  const arcadeDesc = document.getElementById('arcade-desc');
  const arcadeItch = document.getElementById('arcade-itch');
  const arcadeFullscreen = document.getElementById('arcade-fullscreen');

  if (arcadeTabs.length && arcadeStage) {
    const activateTab = (tab) => {
      arcadeTabs.forEach((t) => t.classList.toggle('active', t === tab));
      renderDemoStage(arcadeStage, {
        url: tab.dataset.url,
        title: tab.dataset.title,
        youtubeId: tab.dataset.youtube || '',
        iframeId: 'arcade-iframe',
      });
      if (arcadeTitle) arcadeTitle.textContent = tab.dataset.title;
      if (arcadeDesc) arcadeDesc.textContent = tab.dataset.desc;
      if (arcadeItch) {
        arcadeItch.href = tab.dataset.itch;
        arcadeItch.textContent = tab.dataset.cta || 'Open on itch.io';
      }
    };

    arcadeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.classList.contains('active')) return;
        const targetDemo = tab.dataset.arcadeDemo;
        if (targetDemo) {
          window.location.search = `?demo=${encodeURIComponent(targetDemo)}`;
        }
      });
    });

    const params = new URLSearchParams(window.location.search);
    const initial = params.get('demo');
    const initialTab =
      (initial && Array.from(arcadeTabs).find((t) => t.dataset.arcadeDemo === initial)) ||
      arcadeTabs[0];
    if (initialTab) activateTab(initialTab);

    if (arcadeFullscreen) {
      arcadeFullscreen.addEventListener('click', () => {
        const target = arcadeStage.querySelector('iframe') || arcadeStage;
        if (target.requestFullscreen) target.requestFullscreen();
      });
    }
  }

  // Copy email helper
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
