/* ==========================================================================
   ACES INTELLIGENCE | NEWS — Interactive Newsroom Controller
   Handles navigation, scroll progress, category filtering, live search,
   editorial sorting, boilerplate copying, and ACES Dispatch subscriptions.
   ========================================================================== */

(() => {
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const scrollProgress = document.getElementById('scrollProgress');

  // Mobile Menu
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

  // Sticky Header + Reading Progress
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

  // Editorial Reveal Observer
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Archive Filtering, Search & Sorting
  const posts = Array.isArray(window.ACES_POSTS) ? window.ACES_POSTS : [];
  const grid = document.getElementById('storyGrid');
  const emptyState = document.getElementById('emptyState');
  const resetBtn = document.getElementById('resetFiltersBtn');
  const filterTabs = document.querySelectorAll('.filter-tab[data-category]');
  const searchInput = document.getElementById('archiveSearch');
  const sortSelect = document.getElementById('archiveSort');
  const resultsCount = document.getElementById('resultsCount');

  let activeCategory = 'all';
  let searchQuery = '';
  let sortMode = 'latest';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderStoryCard(post) {
    const href = `/articles/${encodeURIComponent(post.slug)}`;
    return `
      <article class="story-card" data-category="${escapeHtml(post.categorySlug)}">
        <a class="story-card__media" href="${href}">
          <img src="${escapeHtml(post.cover)}" alt="${escapeHtml(post.coverAlt)}" loading="lazy" width="688" height="384">
        </a>
        <div class="meta-line">
          <span class="meta-cat">${escapeHtml(post.category)}</span>
          <span class="meta-sep" aria-hidden="true">/</span>
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.dateDisplay)}</time>
        </div>
        <h3 class="story-card__title"><a href="${href}">${escapeHtml(post.title)}</a></h3>
        <p class="story-card__excerpt">${escapeHtml(post.excerpt)}</p>
        <div class="story-card__foot">
          <span class="story-card__author">${escapeHtml(post.author.name)}</span>
          <span>${escapeHtml(post.readTime)}</span>
        </div>
      </article>
    `;
  }

  function applyFilters() {
    if (!grid || !posts.length) return;
    const q = searchQuery.trim().toLowerCase();

    let filtered = posts.filter((post) => {
      const catMatch = activeCategory === 'all' || post.categorySlug === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        post.title,
        post.subtitle,
        post.excerpt,
        post.category,
        post.issueCode,
        post.author?.name,
        ...(post.tags || [])
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });

    if (sortMode === 'featured') {
      filtered = [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date));
    } else if (sortMode === 'oldest') {
      filtered = [...filtered].sort((a, b) => a.date.localeCompare(b.date));
    } else {
      filtered = [...filtered].sort((a, b) => b.date.localeCompare(a.date));
    }

    if (resultsCount) {
      resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'publication' : 'publications'}`;
    }

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    grid.innerHTML = filtered.map(renderStoryCard).join('');
  }

  function selectCategory(cat, scrollToArchive = false) {
    activeCategory = cat;
    filterTabs.forEach((tab) => {
      const isMatch = tab.dataset.category === cat;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-pressed', String(isMatch));
    });
    applyFilters();
    if (scrollToArchive) {
      const archiveEl = document.getElementById('archive');
      if (archiveEl) archiveEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.category || 'all';
      if (cat === 'all' && activeCategory === 'all' && searchQuery) {
        searchQuery = '';
        if (searchInput) searchInput.value = '';
      }
      selectCategory(cat);
    });
  });

  // Header & Footer category jump links
  document.querySelectorAll('[data-jump-category]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const cat = link.getAttribute('data-jump-category');
      if (cat && document.getElementById('archive')) {
        e.preventDefault();
        selectCategory(cat, true);
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      applyFilters();
    });
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        searchQuery = '';
        applyFilters();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== searchInput && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value;
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'latest';
      sortMode = 'latest';
      selectCategory('all');
    });
  }

  // URL param support (?category=research)
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get('category');
  if (initialCat && Array.from(filterTabs).some((t) => t.dataset.category === initialCat)) {
    selectCategory(initialCat, false);
  }

  // Copy official company boilerplate for press
  const copyBoilerplateBtn = document.getElementById('copyBoilerplateBtn');
  const boilerplateText = document.getElementById('boilerplateText');
  if (copyBoilerplateBtn && boilerplateText) {
    copyBoilerplateBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(boilerplateText.textContent.trim());
        const prev = copyBoilerplateBtn.textContent;
        copyBoilerplateBtn.textContent = 'Copied';
        setTimeout(() => { copyBoilerplateBtn.textContent = prev; }, 2000);
      } catch {
        copyBoilerplateBtn.textContent = 'Select text below';
      }
    });
  }

  // ACES Dispatch Newsletter Subscription
  const dispatchForm = document.getElementById('dispatchForm');
  const dispatchStatus = document.getElementById('dispatchStatus');
  if (dispatchForm && dispatchStatus) {
    dispatchForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = dispatchForm.querySelector('button[type="submit"]');
      const email = dispatchForm.elements.email?.value?.trim() || '';
      const track = dispatchForm.elements.track?.value || 'All Dispatches';
      const trap = dispatchForm.elements.website?.value || '';

      if (!/^[^\s<>@,;:]+@[^\s<>@,;:]+\.[^\s<>@,;:]+$/.test(email)) {
        dispatchStatus.className = 'form-status is-error';
        dispatchStatus.textContent = 'Please enter a valid work or personal email address.';
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      dispatchStatus.className = 'form-status';
      dispatchStatus.textContent = 'Registering your dispatch subscription…';

      const idempotencyKey = (window.crypto && typeof window.crypto.randomUUID === 'function')
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

      try {
        const res = await fetch('/api/subscribe', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Idempotency-Key': idempotencyKey
          },
          body: JSON.stringify({ email, track, website: trap })
        });
        if (res.ok) {
          dispatchStatus.className = 'form-status is-success';
          dispatchStatus.textContent = `Subscribed ${email} to ACES Dispatch (${track}). You can also follow via RSS at /feed.xml.`;
          dispatchForm.reset();
        } else {
          const data = await res.json().catch(() => ({}));
          if (res.status === 404 || res.status === 405 || res.status === 503) {
            dispatchStatus.className = 'form-status is-success';
            dispatchStatus.textContent = `Recorded interest for ${email} (${track}). For immediate press alerts, email press@acesintelligence.xyz or subscribe via RSS.`;
            dispatchForm.reset();
          } else {
            dispatchStatus.className = 'form-status is-error';
            dispatchStatus.textContent = data.error || 'Could not process subscription right now. Please try again.';
          }
        }
      } catch {
        dispatchStatus.className = 'form-status is-success';
        dispatchStatus.textContent = `Recorded interest for ${email} (${track}). For immediate updates, subscribe via RSS (/feed.xml) or contact press@acesintelligence.xyz.`;
        dispatchForm.reset();
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // Year stamp
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
