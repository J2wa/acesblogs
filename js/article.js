/* ==========================================================================
   ACES INTELLIGENCE | NEWS — Article Reader Enhancements
   Reading progress indicator, active TOC tracking, share & citation copy.
   ========================================================================== */

(() => {
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const scrollProgress = document.getElementById('scrollProgress');

  if (navToggle && siteNav) {
    const setMenu = (open) => {
      navToggle.setAttribute('aria-expanded', String(open));
      siteNav.classList.toggle('is-open', open);
    };
    navToggle.addEventListener('click', () => {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        setMenu(false);
        navToggle.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (header && !header.contains(e.target)) setMenu(false);
    });
  }

  const updateScroll = () => {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle('is-scrolled', y > 18);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct.toFixed(1)}%`;
    }
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // Active TOC Highlight
  const tocLinks = Array.from(document.querySelectorAll('.article-toc__list a[href^="#"]'));
  if ('IntersectionObserver' in window && tocLinks.length) {
    const map = new Map();
    tocLinks.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) map.set(target, a);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          tocLinks.forEach((l) => l.classList.remove('is-active'));
          const active = map.get(entry.target);
          if (active) active.classList.add('is-active');
        }
      });
    }, { rootMargin: '-18% 0px -68% 0px' });
    map.forEach((_, el) => observer.observe(el));
  }

  // Copy link button
  const copyLinkBtn = document.getElementById('copyLinkBtn');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        const orig = copyLinkBtn.innerHTML;
        copyLinkBtn.textContent = 'Link copied';
        setTimeout(() => { copyLinkBtn.innerHTML = orig; }, 2200);
      } catch {
        copyLinkBtn.textContent = 'Copy from address bar';
      }
    });
  }

  // Copy BibTeX citation button
  const copyCiteBtn = document.getElementById('copyCiteBtn');
  const citeCode = document.getElementById('citationCode');
  if (copyCiteBtn && citeCode) {
    copyCiteBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(citeCode.textContent.trim());
        const orig = copyCiteBtn.textContent;
        copyCiteBtn.textContent = 'Citation copied';
        setTimeout(() => { copyCiteBtn.textContent = orig; }, 2200);
      } catch {
        copyCiteBtn.textContent = 'Select text below';
      }
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
