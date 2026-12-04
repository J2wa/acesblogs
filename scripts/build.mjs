#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE_URL = 'https://news.acesintelligence.xyz';

const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/posts.json'), 'utf8'))
  .sort((a, b) => b.date.localeCompare(a.date));

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function xmlEsc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderEcoBar() {
  return `  <!-- ACES Intelligence Ecosystem Bar -->
  <div class="aces-eco-bar" role="region" aria-label="ACES Intelligence Ecosystem switcher">
    <div class="container aces-eco-bar__inner">
      <a class="aces-eco-bar__brand" href="https://acesintelligence.xyz" title="ACES Intelligence" aria-label="ACES Intelligence main website">ACES Intelligence</a>
      <div class="aces-eco-bar__tabs">
        <a class="aces-eco-tab" href="https://business.acesintelligence.xyz" title="ACES Business — AI-powered business systems">ACES Business</a>
        <a class="aces-eco-tab" href="https://agents.acesintelligence.xyz" title="ACES Agents — Dedicated AI employees for daily operations">ACES Agents</a>
        <a class="aces-eco-tab" href="https://careers.acesintelligence.xyz" title="ACES Careers — Global talent and domain specialists">ACES Careers</a>
        <a class="aces-eco-tab is-current" href="/" aria-current="page"><span class="aces-eco-tab__dot" aria-hidden="true"></span>ACES News</a>
      </div>
    </div>
  </div>`;
}

function renderHeader(isHome = true) {
  const nav = isHome
    ? `        <ul class="site-nav__links">
          <li><a href="#frontpage" aria-current="page">Front Page</a></li>
          <li><a href="#founders-desk">Founder’s Desk</a></li>
          <li><a href="#research">Research</a></li>
          <li><a href="#archive" data-jump-category="partnerships">Partnerships</a></li>
          <li><a href="#dispatch">Press &amp; Dispatch</a></li>
        </ul>
        <a class="btn btn--primary" href="#dispatch">Subscribe</a>`
    : `        <ul class="site-nav__links">
          <li><a href="/">Front Page</a></li>
          <li><a href="/#founders-desk">Founder’s Desk</a></li>
          <li><a href="/?category=research#archive">Research</a></li>
          <li><a href="/?category=partnerships#archive">Partnerships</a></li>
          <li><a href="/#dispatch">Press &amp; Dispatch</a></li>
        </ul>
        <a class="btn btn--primary" href="/#dispatch">Subscribe</a>`;

  return `  <!-- Sticky Publication Header -->
  <header class="site-header" id="siteHeader">
    <div class="container site-header__inner">
      <a class="brand-lockup" href="/" aria-label="ACES INTELLIGENCE | NEWS Home">
        <span class="brand-lockup__logo">
          <aces-logo id="headerLogo" size="50" wordmark="hide" animate="none" label="ACES Intelligence"><img src="/assets/logo.svg" alt="" width="50" height="39"></aces-logo>
        </span>
        <span class="brand-lockup__text">
          <span class="brand-lockup__primary">ACES</span>
          <span class="brand-lockup__secondary">INTELLIGENCE</span>
        </span>
        <span class="brand-lockup__divider" aria-hidden="true"></span>
        <span class="brand-lockup__unit">NEWS</span>
      </a>

      <button class="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="siteNav" aria-label="Toggle navigation menu">
        Menu
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <nav class="site-nav" id="siteNav" aria-label="Primary newsroom navigation">
${nav}
      </nav>
    </div>
    <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  </header>`;
}

function renderFooter() {
  return `  <footer class="aces-footer">
    <div class="aces-footer-inner">
      <div class="aces-footer-top">
        <div>
          <a class="aces-brand" href="https://acesintelligence.xyz" aria-label="ACES Intelligence home">
            <aces-logo class="aces-logo-footer" theme="dark" animate="none" aria-hidden="true"><img src="/assets/logo-white.svg" alt="" width="148" height="116"></aces-logo>
          </a>
          <p>Where human mastery becomes machine intelligence.<br>Official newsroom &amp; research journal of ACES Intelligence.<br>Philippines · Working globally</p>
        </div>

        <nav class="aces-footer-pages" aria-label="Publication sections">
          <a href="/?category=editorial#archive" data-jump-category="editorial">Editorials</a>
          <a href="/?category=founders-notes#archive" data-jump-category="founders-notes">Founder’s Notes</a>
          <a href="/?category=research#archive" data-jump-category="research">Research &amp; Methodology</a>
          <a href="/?category=partnerships#archive" data-jump-category="partnerships">Partnerships</a>
          <a href="/?category=announcements#archive" data-jump-category="announcements">Announcements</a>
          <a href="/feed.xml">RSS Feed</a>
        </nav>

        <nav class="aces-footer-ecosystem" aria-label="ACES Ecosystem">
          <a href="https://acesintelligence.xyz">ACES Intelligence</a>
          <a href="https://acesintelligence.xyz/ecosystem">ACES Ecosystem</a>
          <a href="https://business.acesintelligence.xyz">ACES Business</a>
          <a href="https://agents.acesintelligence.xyz">ACES Agents</a>
          <a href="https://careers.acesintelligence.xyz">ACES Careers</a>
          <a href="https://news.acesintelligence.xyz">ACES News</a>
        </nav>

        <div class="aces-footer-actions">
          <a class="icon-action" href="mailto:press@acesintelligence.xyz">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
            <span>press@acesintelligence.xyz</span>
          </a>
          <a class="icon-action" href="mailto:partners@acesintelligence.xyz">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
            <span>partners@acesintelligence.xyz</span>
          </a>
          <a class="icon-action" href="mailto:hello@acesintelligence.xyz">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
            <span>hello@acesintelligence.xyz</span>
          </a>
          <a class="icon-action" href="https://www.linkedin.com/company/aces-intelligence" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4"/></svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      <div class="aces-footer-trust">
        Media inquiries, speaking invitations, and NDA-backed research briefings: <a href="mailto:press@acesintelligence.xyz">press@acesintelligence.xyz</a>.
      </div>
      <div class="aces-footer-bottom">
        <span>© <span id="year">2026</span> ACES Intelligence — News, Research &amp; Founder’s Notes.</span>
        <span>news.acesintelligence.xyz · Philippines · Working globally</span>
      </div>
    </div>
  </footer>`;
}

function renderStoryCard(post) {
  const href = `/articles/${encodeURIComponent(post.slug)}`;
  return `        <article class="story-card" data-category="${esc(post.categorySlug)}">
          <a class="story-card__media" href="${href}">
            <img src="${esc(post.cover)}" alt="${esc(post.coverAlt)}" loading="lazy" width="688" height="384">
          </a>
          <div class="meta-line">
            <span class="meta-cat">${esc(post.category)}</span>
            <span class="meta-sep" aria-hidden="true">/</span>
            <time datetime="${esc(post.date)}">${esc(post.dateDisplay)}</time>
          </div>
          <h3 class="story-card__title"><a href="${href}">${esc(post.title)}</a></h3>
          <p class="story-card__excerpt">${esc(post.excerpt)}</p>
          <div class="story-card__foot">
            <span class="story-card__author">${esc(post.author.name)}</span>
            <span>${esc(post.readTime)}</span>
          </div>
        </article>`;
}

// ---------- Build index.html ----------
const leadPost = posts.find((p) => p.lead) || posts[0];
const wirePosts = posts.filter((p) => p.slug !== leadPost.slug).slice(0, 4);
const founderNotes = posts.filter((p) => p.categorySlug === 'founders-notes').slice(0, 2);
const researchNotes = posts.filter((p) => p.categorySlug === 'research');

const categories = [
  { slug: 'all', label: 'All' },
  { slug: 'editorial', label: 'Editorial' },
  { slug: 'founders-notes', label: "Founder's Notes" },
  { slug: 'research', label: 'Research' },
  { slug: 'partnerships', label: 'Partnerships' },
  { slug: 'announcements', label: 'Announcements' }
];

const categoryTabsHtml = categories.map((c) => {
  const count = c.slug === 'all' ? posts.length : posts.filter((p) => p.categorySlug === c.slug).length;
  const active = c.slug === 'all' ? ' is-active' : '';
  return `          <button type="button" class="filter-tab${active}" data-category="${c.slug}" aria-pressed="${c.slug === 'all'}">${esc(c.label)} <span class="filter-tab__count">${count}</span></button>`;
}).join('\n');

const wireHtml = wirePosts.map((p) => `          <article class="wire-item">
            <div class="meta-line">
              <span class="meta-cat">${esc(p.category)}</span>
              <span class="meta-sep" aria-hidden="true">/</span>
              <time datetime="${esc(p.date)}">${esc(p.dateDisplay)}</time>
            </div>
            <h3 class="wire-item__headline"><a href="/articles/${encodeURIComponent(p.slug)}">${esc(p.title)}</a></h3>
            <p class="wire-item__summary">${esc(p.excerpt)}</p>
            <div class="wire-item__foot">
              <span>${esc(p.issueCode)}</span>
              <span>${esc(p.readTime)}</span>
            </div>
          </article>`).join('\n');

const founderCardsHtml = founderNotes.map((p) => `          <a class="founder-note-card" href="/articles/${encodeURIComponent(p.slug)}">
            <div class="meta-line">
              <span class="meta-cat">${esc(p.issueCode)}</span>
              <span class="meta-sep" aria-hidden="true">/</span>
              <time datetime="${esc(p.date)}">${esc(p.dateDisplay)}</time>
              <span class="meta-sep" aria-hidden="true">/</span>
              <span>${esc(p.readTime)}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.excerpt)}</p>
            <span class="read-link">Read founder’s note <span aria-hidden="true">→</span></span>
          </a>`).join('\n');

const researchLedgerHtml = researchNotes.map((p) => `          <article class="research-row">
            <div class="research-row__id">${esc(p.issueCode)}</div>
            <div class="research-row__mod">${esc(p.modality || 'AI Evaluation')}</div>
            <div class="research-row__body">
              <h3><a href="/articles/${encodeURIComponent(p.slug)}">${esc(p.title)}</a></h3>
              <p>${esc(p.excerpt)}</p>
            </div>
            <div class="research-row__action">
              <a class="read-link" href="/articles/${encodeURIComponent(p.slug)}">Read note <span aria-hidden="true">→</span></a>
            </div>
          </article>`).join('\n');

const indexHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ACES News — Editorials, Research &amp; Founder’s Notes | ACES Intelligence</title>
  <meta name="description" content="Official newsroom and research journal of ACES Intelligence. Read editorials, founder’s notes from Joshua Dela Cruz, AI evaluation methodology, partnerships, and ecosystem announcements.">
  <meta name="theme-color" content="#1548ed">
  <link rel="canonical" href="${SITE_URL}/">
  <link rel="alternate" type="application/rss+xml" title="ACES Intelligence News RSS" href="${SITE_URL}/feed.xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ACES Intelligence News">
  <meta property="og:url" content="${SITE_URL}/">
  <meta property="og:title" content="ACES News — Where Human Mastery Becomes Machine Intelligence">
  <meta property="og:description" content="Editorials, founder’s notes, AI evaluation research, partnerships, and company announcements from ACES Intelligence.">
  <meta property="og:image" content="${SITE_URL}/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="ACES News — Editorials, Research &amp; Founder’s Notes">
  <meta name="twitter:description" content="Where human mastery becomes machine intelligence. Official newsroom &amp; research journal of ACES Intelligence.">
  <meta name="twitter:image" content="${SITE_URL}/og-image.jpg">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="/css/newsroom.css">
  <link rel="stylesheet" href="/css/ecosystem-frame.css">
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'ACES Intelligence News',
    url: SITE_URL,
    description: 'Official newsroom, research journal, and founder notes of ACES Intelligence.',
    publisher: {
      '@type': 'Organization',
      name: 'ACES Intelligence',
      url: 'https://acesintelligence.xyz',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo.svg` }
    }
  })}</script>
  <script src="/assets/aces-logo.js" defer></script>
  <script src="/js/posts-index.js" defer></script>
  <script src="/js/newsroom.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#frontpage">Skip to main content</a>

${renderEcoBar()}

${renderHeader(true)}

  <main id="frontpage" tabindex="-1">
    <!-- Broadsheet Masthead -->
    <section class="masthead" aria-labelledby="masthead-heading">
      <div class="container">
        <div class="masthead__rule-top">
          <span class="masthead__edition">ACES Intelligence Dispatch · Vol. 01 · Issue ${String(posts.length).padStart(2, '0')}</span>
          <span class="masthead__motto">Where human mastery becomes machine intelligence</span>
          <span class="masthead__meta-right">
            <span>Manila · Global</span>
            <a class="masthead__rss" href="/feed.xml" aria-label="Subscribe to RSS feed">RSS</a>
          </span>
        </div>

        <div class="masthead__title-row">
          <div class="masthead__title-block">
            <p class="masthead__kicker">Newsroom · Research · Founder’s Notes</p>
            <h1 class="masthead__h1" id="masthead-heading">The ACES <em>Journal</em></h1>
          </div>
          <p class="masthead__deck">
            Editorials, technical research notes, founder letters, and partnership dispatches on how verified human judgment shapes frontier AI and real-world business operations.
          </p>
        </div>
      </div>
    </section>

    <!-- Front Page Asymmetric Broadsheet -->
    <section class="frontpage" aria-label="Lead story and latest dispatches">
      <div class="container">
        <div class="frontpage__grid">
          <!-- Lead Feature -->
          <article class="lead-story" data-reveal>
            <a class="lead-story__media" href="/articles/${encodeURIComponent(leadPost.slug)}">
              <img src="${esc(leadPost.cover)}" alt="${esc(leadPost.coverAlt)}" width="1376" height="768" fetchpriority="high">
            </a>
            <div class="meta-line">
              <span class="meta-cat">Lead ${esc(leadPost.category)}</span>
              <span class="meta-sep" aria-hidden="true">/</span>
              <span>${esc(leadPost.issueCode)}</span>
              <span class="meta-sep" aria-hidden="true">/</span>
              <time datetime="${esc(leadPost.date)}">${esc(leadPost.dateDisplay)}</time>
              <span class="meta-sep" aria-hidden="true">/</span>
              <span>${esc(leadPost.readTime)}</span>
            </div>
            <h2 class="lead-story__title">
              <a href="/articles/${encodeURIComponent(leadPost.slug)}">${esc(leadPost.title)}</a>
            </h2>
            <p class="lead-story__excerpt">${esc(leadPost.subtitle)}</p>
            <div class="byline-row">
              <div class="byline">
                <span class="byline__avatar" aria-hidden="true">${esc(leadPost.author.initials)}</span>
                <div>
                  <span class="byline__name">${esc(leadPost.author.name)}</span>
                  <span class="byline__role">${esc(leadPost.author.role)}</span>
                </div>
              </div>
              <a class="read-link" href="/articles/${encodeURIComponent(leadPost.slug)}">Read the manifesto <span aria-hidden="true">→</span></a>
            </div>
          </article>

          <!-- Right Rail: The Wire -->
          <aside class="wire-rail" aria-label="Latest dispatches">
            <div class="wire-rail__head">
              <h2 class="wire-rail__title">Latest Dispatches</h2>
              <span class="wire-rail__count">Updated ${esc(posts[0].dateDisplay)}</span>
            </div>
${wireHtml}
          </aside>
        </div>
      </div>
    </section>

    <!-- Founder's Desk Deep-Navy Editorial Band -->
    <section class="founders-band" id="founders-desk" aria-labelledby="founders-desk-heading">
      <div class="container founders-band__inner">
        <div data-reveal>
          <p class="founders-band__kicker" id="founders-desk-heading">From the Founder’s Desk</p>
          <blockquote class="founders-band__quote">“Where human mastery becomes machine intelligence.”</blockquote>
          <p class="founders-band__copy">
            We turn the judgment of the people who know the work best into the data, evaluations, and AI systems the world will run on. In these notes, I document the QA principles, operational trade-offs, and long-term bets behind ACES Intelligence.
          </p>
          <div class="founders-band__sig">
            <span class="byline__avatar" aria-hidden="true">JD</span>
            <div>
              <span class="byline__name">Joshua Dela Cruz</span>
              <span class="byline__role">Founder, ACES Intelligence · Manila, Philippines</span>
            </div>
          </div>
        </div>

        <div class="founders-notes-stack" data-reveal>
${founderCardsHtml}
        </div>
      </div>
    </section>

    <!-- Filterable & Searchable Editorial Index -->
    <section class="archive-section" id="archive" aria-labelledby="archive-heading">
      <div class="container">
        <div class="section-bar">
          <div>
            <span class="section-bar__kicker">Complete Publication Archive</span>
            <h2 class="section-bar__title" id="archive-heading">Editorial Index</h2>
          </div>
          <p class="section-bar__desc" id="resultsCount">${posts.length} publications</p>
        </div>

        <div class="controls-row">
          <div class="filter-tabs" id="filterTabs" role="group" aria-label="Filter publications by category">
${categoryTabsHtml}
          </div>

          <div class="search-controls">
            <label class="search-box" aria-label="Search articles">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="search" id="archiveSearch" placeholder="Search notes, topics, tags…" autocomplete="off">
              <kbd class="search-box__kbd" aria-hidden="true">/</kbd>
            </label>

            <select class="sort-select" id="archiveSort" aria-label="Sort articles">
              <option value="latest">Latest first</option>
              <option value="featured">Featured first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        <div class="story-grid" id="storyGrid">
${posts.map(renderStoryCard).join('\n')}
        </div>

        <div class="empty-state" id="emptyState" hidden>
          <h3>No matching dispatches found</h3>
          <p>Try clearing your search term or switching back to all categories.</p>
          <button type="button" class="btn btn--ink" id="resetFiltersBtn">Reset filters</button>
        </div>
      </div>
    </section>

    <!-- Research & Technical Notes Ledger -->
    <section class="research-section" id="research" aria-labelledby="research-heading">
      <div class="container">
        <div class="section-bar">
          <div>
            <span class="section-bar__kicker">ACES Evaluation &amp; Methodology</span>
            <h2 class="section-bar__title" id="research-heading">Research &amp; Technical Notes</h2>
          </div>
          <p class="section-bar__desc">Open methodology briefs documenting how ACES designs rubrics, audits reasoning traces, and evaluates speech and vision-language models.</p>
        </div>

        <div class="research-ledger" data-reveal>
${researchLedgerHtml}
        </div>
      </div>
    </section>

    <!-- ACES Dispatch Newsletter & Press Room -->
    <section class="dispatch-section" id="dispatch" aria-labelledby="dispatch-heading">
      <div class="container">
        <div class="dispatch-grid">
          <div class="dispatch-card" data-reveal>
            <span class="dispatch-card__kicker">ACES Dispatch</span>
            <h2 id="dispatch-heading">Receive new essays, research notes &amp; announcements.</h2>
            <p>No noise or automated marketing blasts—only substantive editorials, founder letters, evaluation methodology notes, and major ACES Intelligence milestones.</p>

            <ul class="dispatch-highlights">
              <li><span>01</span>Founder’s letters and thesis essays from Joshua Dela Cruz</li>
              <li><span>02</span>Open VLM, speech, and multimodal evaluation methodology notes</li>
              <li><span>03</span>Partnership programs, ecosystem launches, and hiring dispatches</li>
            </ul>

            <form class="dispatch-form" id="dispatchForm" novalidate>
              <div class="trap" aria-hidden="true">
                <label for="dispatchWebsite">Leave empty</label>
                <input id="dispatchWebsite" name="website" tabindex="-1" autocomplete="off">
              </div>
              <select name="track" id="dispatchTrack" aria-label="Preferred topics">
                <option value="All Dispatches">All Dispatches (News, Research &amp; Founder’s Notes)</option>
                <option value="Research & Evaluation">Research &amp; Model Evaluation Only</option>
                <option value="Founder's Notes & Editorials">Founder’s Notes &amp; Editorials</option>
                <option value="Partnerships & Press">Partnerships &amp; Press Releases</option>
              </select>
              <div class="dispatch-form__row">
                <input type="email" id="dispatchEmail" name="email" required maxlength="254" placeholder="you@company.com" autocomplete="email" aria-label="Email address">
                <button class="btn btn--primary" type="submit">Subscribe</button>
              </div>
              <p class="dispatch-form__note">Prefer RSS? Subscribe directly via <a href="/feed.xml" style="color:var(--blue);text-decoration:underline;text-underline-offset:3px">news.acesintelligence.xyz/feed.xml</a>.</p>
              <p class="form-status" id="dispatchStatus" role="status" aria-live="polite"></p>
            </form>
          </div>

          <div class="press-card" data-reveal>
            <span class="press-card__kicker">Press &amp; Media Kit</span>
            <h2>Resources for journalists, partners &amp; analysts.</h2>
            <p>Official brand assets, boilerplate copy, and direct newsroom contacts for ACES Intelligence.</p>

            <ul class="press-list">
              <li>
                <span><strong>Press &amp; Editorial Desk</strong></span>
                <a href="mailto:press@acesintelligence.xyz">press@acesintelligence.xyz</a>
              </li>
              <li>
                <span><strong>Pilot &amp; Partner Inquiries</strong></span>
                <a href="mailto:partners@acesintelligence.xyz">partners@acesintelligence.xyz</a>
              </li>
              <li>
                <span><strong>ACES Vector Logos (Light &amp; Dark)</strong></span>
                <span>
                  <a href="/assets/logo.svg" download="aces-intelligence-logo.svg">Light SVG</a>
                  &nbsp;·&nbsp;
                  <a href="/assets/logo-white.svg" download="aces-intelligence-logo-white.svg">Dark SVG</a>
                </span>
              </li>
              <li>
                <span><strong>Official Company Boilerplate</strong></span>
                <button type="button" id="copyBoilerplateBtn">Copy text</button>
              </li>
            </ul>

            <p class="press-card__boilerplate" id="boilerplateText">
              ACES Intelligence is building the human intelligence layer of the AI economy. Founded in the Philippines and operating globally, ACES turns the judgment of vetted domain experts into frontier training data, rigorous model evaluations, and autonomous business solutions through ACES Business and ACES Agents.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>

${renderFooter()}
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'index.html'), indexHtml, 'utf8');

// ---------- Build individual article pages: articles/<slug>/index.html ----------
const articlesDir = path.join(ROOT, 'articles');
fs.rmSync(articlesDir, { recursive: true, force: true });
fs.mkdirSync(articlesDir, { recursive: true });

for (const post of posts) {
  const canonical = `${SITE_URL}/articles/${post.slug}`;
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.categorySlug === post.categorySlug) - Number(a.categorySlug === post.categorySlug) || b.date.localeCompare(a.date))
    .slice(0, 3);

  const tocHtml = post.sections.map((s, idx) =>
    `              <li><a href="#${esc(s.id)}"${idx === 0 ? ' class="is-active"' : ''}>${esc(s.heading)}</a></li>`
  ).join('\n');

  const sectionsHtml = post.sections.map((s) => {
    const paras = s.paragraphs.map((p) => `          <p>${esc(p)}</p>`).join('\n');
    const quote = s.pullQuote ? `\n          <blockquote class="pull-quote">“${esc(s.pullQuote)}”</blockquote>` : '';
    return `        <section id="${esc(s.id)}">
          <h2>${esc(s.heading)}</h2>
${paras}${quote}
        </section>`;
  }).join('\n\n');

  const citationHtml = post.citation ? `
        <div class="citation-box">
          <div class="citation-box__head">
            <span>Cite this technical note (BibTeX)</span>
            <button type="button" class="article-action-btn" id="copyCiteBtn">Copy BibTeX</button>
          </div>
          <pre id="citationCode">${esc(post.citation)}</pre>
        </div>` : '';

  const tagsHtml = (post.tags || []).map((t) => `<span class="article-tag">${esc(t)}</span>`).join('');

  const articleHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(post.title)} — ACES Intelligence News</title>
  <meta name="description" content="${esc(post.excerpt)}">
  <meta name="theme-color" content="#1548ed">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="application/rss+xml" title="ACES Intelligence News RSS" href="${SITE_URL}/feed.xml">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="ACES Intelligence News">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(post.title)}">
  <meta property="og:description" content="${esc(post.excerpt)}">
  <meta property="og:image" content="${SITE_URL}${esc(post.cover)}">
  <meta property="article:published_time" content="${esc(post.date)}">
  <meta property="article:section" content="${esc(post.category)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(post.title)}">
  <meta name="twitter:description" content="${esc(post.excerpt)}">
  <meta name="twitter:image" content="${SITE_URL}${esc(post.cover)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="/css/newsroom.css">
  <link rel="stylesheet" href="/css/ecosystem-frame.css">
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.cover}`,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author.name },
    publisher: {
      '@type': 'Organization',
      name: 'ACES Intelligence',
      url: 'https://acesintelligence.xyz',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo.svg` }
    },
    mainEntityOfPage: canonical
  })}</script>
  <script src="/assets/aces-logo.js" defer></script>
  <script src="/js/article.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#article-main">Skip to article</a>

${renderEcoBar()}

${renderHeader(false)}

  <main id="article-main" tabindex="-1">
    <article>
      <header class="article-header">
        <div class="container">
          <a class="article-breadcrumb" href="/">← Back to ACES News</a>

          <div class="article-header__inner">
            <div class="meta-line">
              <span class="meta-cat">${esc(post.category)}</span>
              <span class="meta-sep" aria-hidden="true">/</span>
              <span>${esc(post.issueCode)}</span>
              <span class="meta-sep" aria-hidden="true">/</span>
              <time datetime="${esc(post.date)}">${esc(post.dateDisplay)}</time>
              <span class="meta-sep" aria-hidden="true">/</span>
              <span>${esc(post.readTime)}</span>
            </div>

            <h1 class="article-header__title">${esc(post.title)}</h1>
            <p class="article-header__subtitle">${esc(post.subtitle)}</p>

            <div class="byline-row">
              <div class="byline">
                <span class="byline__avatar" aria-hidden="true">${esc(post.author.initials)}</span>
                <div>
                  <span class="byline__name">${esc(post.author.name)}</span>
                  <span class="byline__role">${esc(post.author.role)}</span>
                </div>
              </div>
              <a class="read-link" href="https://acesintelligence.xyz/#pilot-inquiry">Discuss a pilot with ACES <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <figure class="article-cover">
            <div class="article-cover__frame">
              <img src="${esc(post.cover)}" alt="${esc(post.coverAlt)}" width="1376" height="768" fetchpriority="high">
            </div>
            <figcaption>${esc(post.coverCaption)}</figcaption>
          </figure>
        </div>
      </header>

      <div class="article-body-wrap">
        <div class="container article-layout">
          <aside class="article-rail" aria-label="Article contents and actions">
            <nav class="article-toc" aria-label="On this page">
              <p class="article-toc__label">In this dispatch</p>
              <ul class="article-toc__list">
${tocHtml}
              </ul>
            </nav>

            <div class="article-actions">
              <button type="button" class="article-action-btn" id="copyLinkBtn">Copy article link</button>
              <a class="article-action-btn" href="/?category=${esc(post.categorySlug)}#archive">More in ${esc(post.category)}</a>
              <a class="article-action-btn" href="mailto:press@acesintelligence.xyz?subject=${encodeURIComponent(`Regarding: ${post.title}`)}">Email editorial desk</a>
            </div>
          </aside>

          <div class="article-prose">
${sectionsHtml}
${citationHtml}

            <div class="article-tags" aria-label="Topics">
              ${tagsHtml}
            </div>

            <div class="article-author-box">
              <span class="byline__avatar" aria-hidden="true">${esc(post.author.initials)}</span>
              <div>
                <h3>${esc(post.author.name)} · ${esc(post.author.role)}</h3>
                <p>ACES Intelligence builds frontier training data, domain-grounded model evaluations, and autonomous enterprise software from the Philippines for organizations worldwide.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>

    <section class="related-section" aria-labelledby="related-heading">
      <div class="container">
        <div class="section-bar">
          <div>
            <span class="section-bar__kicker">Continue Reading</span>
            <h2 class="section-bar__title" id="related-heading">More from ACES News</h2>
          </div>
          <a class="read-link" href="/#archive">Browse full archive <span aria-hidden="true">→</span></a>
        </div>
        <div class="story-grid">
${related.map(renderStoryCard).join('\n')}
        </div>
      </div>
    </section>
  </main>

${renderFooter()}
</body>
</html>
`;

  const slugDir = path.join(articlesDir, post.slug);
  fs.mkdirSync(slugDir, { recursive: true });
  fs.writeFileSync(path.join(slugDir, 'index.html'), articleHtml, 'utf8');
}

// ---------- Build js/posts-index.js ----------
const indexData = posts.map(({ sections, citation, ...meta }) => meta);
fs.writeFileSync(
  path.join(ROOT, 'js/posts-index.js'),
  `window.ACES_POSTS = ${JSON.stringify(indexData, null, 2)};\n`,
  'utf8'
);

// ---------- Build feed.xml (RSS 2.0) ----------
const rssItems = posts.map((p) => {
  const url = `${SITE_URL}/articles/${p.slug}`;
  const pubDate = new Date(`${p.date}T08:00:00Z`).toUTCString();
  return `    <item>
      <title>${xmlEsc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${xmlEsc(p.category)}</category>
      <description>${xmlEsc(p.excerpt)}</description>
    </item>`;
}).join('\n');

const feedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ACES Intelligence News</title>
    <link>${SITE_URL}/</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Where human mastery becomes machine intelligence. Editorials, founder's notes, AI research, and announcements from ACES Intelligence.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(ROOT, 'feed.xml'), feedXml, 'utf8');

// ---------- Build sitemap.xml & robots.txt ----------
const sitemapUrls = [
  `  <url><loc>${SITE_URL}/</loc><lastmod>${posts[0].date}</lastmod><priority>1.0</priority></url>`,
  ...posts.map((p) => `  <url><loc>${SITE_URL}/articles/${p.slug}</loc><lastmod>${p.date}</lastmod><priority>0.8</priority></url>`)
].join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

fs.writeFileSync(
  path.join(ROOT, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8'
);

console.log(`Built ACES News: index.html, ${posts.length} article pages, js/posts-index.js, feed.xml, sitemap.xml, robots.txt`);
