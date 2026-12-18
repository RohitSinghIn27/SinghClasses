document.addEventListener('DOMContentLoaded', function() {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Centralized, Content-Refined SVG Icons
  const CARD_ICONS = {
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
    viewnow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    details: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    oneshot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="15" height="14" rx="2.5"></rect><polygon points="22 7 17 12 22 17 22 7" fill="currentColor"></polygon><polygon points="8 9.5 13 12 8 14.5 8 9.5" fill="currentColor"></polygon></svg>`,
    notes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg>`,
    mcq: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>`,
    mcqs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>`,
    dpp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7"></path><path d="M14 2v6h6"></path><line x1="8" y1="11" x2="14" y2="11"></line><line x1="8" y1="15" x2="12" y2="15"></line><path d="M18.5 14.5a1.8 1.8 0 0 1 2.5 2.5L16 22l-3.5 1 1-3.5 5-5z"></path></svg>`,
    skillbuilder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    pro: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 18 3 22 9 12 21 2 9 6 3"></polygon><line x1="2" y1="9" x2="22" y2="9"></line><polyline points="12 21 8 9 10 3"></polyline><polyline points="12 21 16 9 14 3"></polyline></svg>`,
    pyq: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"></path><rect x="8" y="6" width="13" height="16" rx="2"></rect><line x1="11.5" y1="11" x2="17.5" y2="11"></line><line x1="11.5" y1="14.5" x2="17.5" y2="14.5"></line><line x1="11.5" y1="18" x2="15" y2="18"></line></svg>`,
    pyqs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"></path><rect x="8" y="6" width="13" height="16" rx="2"></rect><line x1="11.5" y1="11" x2="17.5" y2="11"></line><line x1="11.5" y1="14.5" x2="17.5" y2="14.5"></line><line x1="11.5" y1="18" x2="15" y2="18"></line></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5" ry="2.5"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`
  };

  const toast = document.getElementById('scToast');
  let toastTimeout;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // 3. Format Unit Badge Left Pill
  document.querySelectorAll('.sc-unit-badge').forEach(badge => {
    const firstSpan = badge.querySelector('span:first-child');
    if (!firstSpan || firstSpan.querySelector('.sc-badge-hl')) return;

    const rawText = firstSpan.textContent.trim();
    if (rawText.includes('·') || rawText.includes('•')) {
      const parts = rawText.split(/[·•]/);
      const prefix = parts[0].trim();
      const suffix = parts.slice(1).join('·').trim();
      firstSpan.innerHTML = `<span class="sc-badge-hl">${prefix}</span><span class="sc-badge-dot">•</span><span>${suffix}</span>`;
    } else {
      firstSpan.innerHTML = `<span class="sc-badge-hl">${rawText}</span>`;
    }
  });

  // 4. Prepend SVG Icons & Append Chevron Badges on Card Action Links
  document.querySelectorAll('.sc-card-links a').forEach(link => {
    link.querySelectorAll('svg:not(.sc-svg-icon svg):not(.sc-btn-arrow svg)').forEach(el => el.remove());
    if (link.querySelector('.sc-svg-icon')) return;

    const text = link.textContent.trim();
    const key = text.toLowerCase().replace(/[\s_-]+/g, '');
    const isSkillBuilder = key === 'skillbuilder';

    const icon =
      CARD_ICONS[key] ||
      CARD_ICONS[text.toLowerCase()] ||
      (link.classList.contains('sc-btn-oneshot') ? CARD_ICONS.oneshot : '') ||
      (link.classList.contains('sc-btn-notes') ? CARD_ICONS.notes : '') ||
      (link.classList.contains('sc-btn-mcq') ? CARD_ICONS.mcqs : '') ||
      (link.classList.contains('sc-btn-dpp') ? CARD_ICONS.dpp : '') ||
      (link.classList.contains('sc-btn-pyq') ? CARD_ICONS.pyq : '') ||
      (link.classList.contains('sc-btn-pro') ? CARD_ICONS.pro : '') ||
      CARD_ICONS.notes;

    const iconMarkup = isSkillBuilder ? '' : `<span class="sc-svg-icon">${icon}</span>`;

    link.innerHTML = `
      ${iconMarkup}
      <span class="sc-btn-label">${text}</span>
      <span class="sc-btn-arrow" aria-hidden="true">${CARD_ICONS.chevronRight}</span>
    `;
  });

  // 5. Lock Unready Links (# or empty href) with Coming Soon Toast & Normalize Ready Links
  const isExternalMediaOrDrive = url =>
    url && (
      url.includes('youtube.com') ||
      url.includes('youtu.be') ||
      url.includes('drive.google.com') ||
      url.includes('vimeo.com')
    );

  document.querySelectorAll('.sc-custom-card .sc-card-links a').forEach(link => {
    const href = link.getAttribute('href');
    const isReady = href && href !== '#' && href.trim() !== '';
    if (!isReady) {
      link.removeAttribute('target');
      link.removeAttribute('rel');
      link.classList.add('sc-locked');
      link.setAttribute('aria-disabled', 'true');
      let iconSpan = link.querySelector('.sc-svg-icon');
      if (!iconSpan) {
        iconSpan = document.createElement('span');
        iconSpan.className = 'sc-svg-icon';
        link.insertBefore(iconSpan, link.firstChild);
      }
      iconSpan.innerHTML = CARD_ICONS.lock;
      link.addEventListener('click', e => {
        e.preventDefault();
        showToast('🚧 Coming Soon: This study resource is currently being prepared.');
      });
    } else if (isExternalMediaOrDrive(href)) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    } else {
      link.removeAttribute('target');
      link.removeAttribute('rel');
    }
  });

  // 6. Smooth Scroll for Hero Quick-Jump & CTA Anchor Links
  const header = document.querySelector('.site-header');
  document.querySelectorAll('.sc-hero-tab').forEach(tab => {
    tab.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || !href.startsWith('#') || href.length <= 1) return;

      const target = document.getElementById(href.substring(1));
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - (headerHeight + 18),
        behavior: 'smooth'
      });
    });
  });

  // 7. Video Modal Intercept
  const videoModal = document.getElementById('scVideoModal');
  const btnStay = document.getElementById('scModalStay');
  const btnWatch = document.getElementById('scModalWatch');
  let currentVideoUrl = '';

  const isVideoUrl = url => url && (url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com'));

  document.querySelectorAll('.sc-btn-oneshot').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href !== '#' && !this.classList.contains('sc-locked') && isVideoUrl(href) && videoModal) {
        e.preventDefault();
        currentVideoUrl = href;
        videoModal.classList.add('show');
        if (btnWatch) btnWatch.focus();
      }
    });
  });

  const closeModal = () => {
    if (videoModal) videoModal.classList.remove('show');
    currentVideoUrl = '';
  };

  if (videoModal) videoModal.addEventListener('click', e => { if (e.target === videoModal) closeModal(); });
  if (btnStay) btnStay.addEventListener('click', closeModal);
  if (btnWatch) {
    btnWatch.addEventListener('click', () => {
      if (currentVideoUrl) {
        window.open(currentVideoUrl, '_blank', 'noopener,noreferrer');
        closeModal();
      }
    });
  }

  // 8. Mobile Navigation Hamburger Menu Toggle
  const hamburgerBtn = document.getElementById('hamburgerToggle');
  const navMenu = document.getElementById('nav-menu');
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', function() {
      const isOpen = navMenu.classList.toggle('open');
      this.setAttribute('aria-expanded', isOpen);
    });
  }

  // 9. Reusable CBT Button Component
  function buildCBTButtonHTML(href = '#', highlight = 'Attempt', text = 'Objective Questions') {
    const targetAttr = isExternalMediaOrDrive(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `
      <div class="sc-cbt-wrapper">
        <a href="${href}" class="sc-cbt-btn"${targetAttr}>
          <span class="sc-cbt-doc-icon" aria-hidden="true">
            <svg width="24" height="26" viewBox="0 0 32 34" fill="none">
              <path d="M4 4C4 2.34315 5.34315 1 7 1H19L26 8V27C26 28.6569 24.6569 30 23 30H7C5.34315 30 4 28.6569 4 27V4Z" fill="#ffffff"/>
              <path d="M19 1L26 8H21C19.8954 8 19 7.10457 19 6V1Z" fill="#BFDBFE"/>
              <rect x="8" y="12" width="12" height="2" rx="1" fill="#0649B8"/>
              <rect x="8" y="16" width="12" height="2" rx="1" fill="#0649B8"/>
              <rect x="8" y="20" width="8" height="2" rx="1" fill="#0649B8"/>
              <circle cx="24" cy="26" r="7" fill="#F5C400"/>
              <path d="M21.2 26.2L23.1 28.1L26.8 24.2" stroke="#061B4F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="sc-cbt-label">
            <strong class="sc-cbt-highlight">${highlight}</strong>
            <span class="sc-cbt-subtext">${text}</span>
          </span>
          <span class="sc-cbt-divider" aria-hidden="true"></span>
          <span class="sc-cbt-arrow" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </a>
      </div>
    `;
  }

  function initCBTButtons() {
    document.querySelectorAll('.sc-cbt-section').forEach(section => {
      const href = section.getAttribute('data-cbt-href') || '#';
      const highlight = section.getAttribute('data-cbt-highlight') || 'Attempt';
      const text = section.getAttribute('data-cbt-text') || 'Objective Questions';

      if (!section.querySelector('.sc-cbt-btn')) {
        section.innerHTML = buildCBTButtonHTML(href, highlight, text);
      }

      const btn = section.querySelector('.sc-cbt-btn');
      if (btn) {
        btn.addEventListener('click', e => {
          const currentHref = btn.getAttribute('href');
          if (!currentHref || currentHref === '#' || currentHref.trim() === '') {
            e.preventDefault();
            showToast('🚧 Coming Soon: This study resource is currently being prepared.');
          }
        });
      }
    });
  }

  window.renderCBTButton = function(targetSelector, options = {}) {
    const container = typeof targetSelector === 'string' ? document.querySelector(targetSelector) : targetSelector;
    if (!container) return;
    const section = document.createElement('div');
    section.className = 'sc-cbt-section';
    section.setAttribute('data-cbt-href', options.href || '#');
    section.setAttribute('data-cbt-highlight', options.highlight || 'Attempt');
    section.setAttribute('data-cbt-text', options.text || 'Objective Questions');
    container.appendChild(section);
    initCBTButtons();
  };

  initCBTButtons();
});