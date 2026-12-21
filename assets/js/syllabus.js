/**
 * SinghClasses.in — Syllabus Dashboard Interactions
 */
document.addEventListener('DOMContentLoaded', () => {
  const EXTERNAL_MEDIA_HOSTS = [
    'youtube.com',
    'youtu.be',
    'drive.google.com',
    'vimeo.com',
  ];

  const VIDEO_HOSTS = [
    'youtube.com',
    'youtu.be',
    'vimeo.com',
  ];

  const COMING_SOON_MESSAGE =
    '🚧 Coming Soon: This study resource is currently being prepared.';

  const CARD_ICONS = {
    download: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
    `,
    viewnow: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    `,
    details: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
    `,
    oneshot: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="5" width="15" height="14" rx="2.5"></rect>
        <polygon points="22 7 17 12 22 17 22 7" fill="currentColor"></polygon>
        <polygon points="8 9.5 13 12 8 14.5 8 9.5" fill="currentColor"></polygon>
      </svg>
    `,
    notes: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="8" y1="13" x2="16" y2="13"></line>
        <line x1="8" y1="17" x2="13" y2="17"></line>
      </svg>
    `,
    mcq: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 11l3 3L22 4"></path>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
      </svg>
    `,
    mcqs: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 11l3 3L22 4"></path>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
      </svg>
    `,
    dpp: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7"></path>
        <path d="M14 2v6h6"></path>
        <line x1="8" y1="11" x2="14" y2="11"></line>
        <line x1="8" y1="15" x2="12" y2="15"></line>
        <path d="M18.5 14.5a1.8 1.8 0 0 1 2.5 2.5L16 22l-3.5 1 1-3.5 5-5z"></path>
      </svg>
    `,
    test: `
      <svg viewBox="0 0 32 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="2.5" y1="9" x2="7.5" y2="9" stroke="#061B4F" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="4" y1="12.5" x2="7" y2="12.5" stroke="#061B4F" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
        <line x1="1" y1="16" x2="6.5" y2="16" stroke="#061B4F" stroke-width="2" stroke-linecap="round"/>
        <line x1="3" y1="19.5" x2="7" y2="19.5" stroke="#061B4F" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="5" y1="22.8" x2="8.5" y2="22.8" stroke="#061B4F" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="16.5" y="1.5" width="5" height="2.4" rx="1" fill="#061B4F"/>
        <line x1="19" y1="3.8" x2="19" y2="6" stroke="#061B4F" stroke-width="2"/>
        <line x1="11.8" y1="7.2" x2="13.5" y2="8.9" stroke="#061B4F" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="26.2" y1="7.2" x2="24.5" y2="8.9" stroke="#061B4F" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="19" cy="16" r="9.2" fill="#F5C400" stroke="#061B4F" stroke-width="2.5"/>
        <circle cx="11.8" cy="16" r="0.7" fill="#061B4F"/>
        <circle cx="26.2" cy="16" r="0.7" fill="#061B4F"/>
        <line x1="19" y1="16" x2="19" y2="10.2" stroke="#061B4F" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="19" cy="16" r="1.4" fill="#061B4F"/>
      </svg>
    `,
    pro: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="6 3 18 3 22 9 12 21 2 9 6 3"></polygon>
        <line x1="2" y1="9" x2="22" y2="9"></line>
        <polyline points="12 21 8 9 10 3"></polyline>
        <polyline points="12 21 16 9 14 3"></polyline>
      </svg>
    `,
    pyq: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"></path>
        <rect x="8" y="6" width="13" height="16" rx="2"></rect>
        <line x1="11.5" y1="11" x2="17.5" y2="11"></line>
        <line x1="11.5" y1="14.5" x2="17.5" y2="14.5"></line>
        <line x1="11.5" y1="18" x2="15" y2="18"></line>
      </svg>
    `,
    pyqs: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"></path>
        <rect x="8" y="6" width="13" height="16" rx="2"></rect>
        <line x1="11.5" y1="11" x2="17.5" y2="11"></line>
        <line x1="11.5" y1="14.5" x2="17.5" y2="14.5"></line>
        <line x1="11.5" y1="18" x2="15" y2="18"></line>
      </svg>
    `,
    lock: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2.5" ry="2.5"></rect>
        <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
      </svg>
    `,
    chevronRight: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    `,
  };

  const toastElement = document.getElementById('scToast');
  let toastTimerId = null;

  function showToast(message) {
    if (!toastElement) return;
    toastElement.textContent = message;
    toastElement.classList.add('show');
    clearTimeout(toastTimerId);
    toastTimerId = setTimeout(() => toastElement.classList.remove('show'), 3200);
  }

  function matchesAnyHost(url, hosts) {
    return Boolean(url) && hosts.some((host) => url.includes(host));
  }

  function isExternalMediaOrDrive(url) {
    return matchesAnyHost(url, EXTERNAL_MEDIA_HOSTS);
  }

  function isVideoUrl(url) {
    return matchesAnyHost(url, VIDEO_HOSTS);
  }

  function resolveLinkIcon(link, labelText) {
    const normalizedKey = labelText.toLowerCase().replace(/[\s_-]+/g, '');
    if (CARD_ICONS[normalizedKey]) return CARD_ICONS[normalizedKey];

    const classIconMap = [
      ['sc-btn-oneshot', CARD_ICONS.oneshot],
      ['sc-btn-notes', CARD_ICONS.notes],
      ['sc-btn-mcq', CARD_ICONS.mcqs],
      ['sc-btn-dpp', CARD_ICONS.dpp],
      ['sc-btn-test', CARD_ICONS.test],
      ['sc-btn-pyq', CARD_ICONS.pyq],
      ['sc-btn-pro', CARD_ICONS.pro],
    ];

    const matchedClass = classIconMap.find(([className]) =>
      link.classList.contains(className)
    );
    return matchedClass ? matchedClass[1] : CARD_ICONS.notes;
  }

  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function formatUnitBadges() {
    document.querySelectorAll('.sc-unit-badge').forEach((badge) => {
      const primarySpan = badge.querySelector('span:first-child');
      if (!primarySpan || primarySpan.querySelector('.sc-badge-hl')) return;

      const rawText = primarySpan.textContent.trim();
      if (rawText.includes('·') || rawText.includes('•')) {
        const [prefix, ...rest] = rawText.split(/[·•]/);
        const suffix = rest.join('·').trim();
        primarySpan.innerHTML = `
          <span class="sc-badge-hl">${prefix.trim()}</span>
          <span class="sc-badge-dot">•</span>
          <span>${suffix}</span>
        `;
      } else {
        primarySpan.innerHTML = `<span class="sc-badge-hl">${rawText}</span>`;
      }
    });
  }

  function hydrateCardActionLinks() {
    document.querySelectorAll('.sc-card-links a').forEach((link) => {
      if (link.querySelector('.sc-svg-icon')) return;

      const labelText = link.textContent.trim();
      const iconMarkup = resolveLinkIcon(link, labelText);

      link.innerHTML = `
        <span class="sc-svg-icon" aria-hidden="true">${iconMarkup}</span>
        <span class="sc-btn-label">${labelText}</span>
        <span class="sc-btn-arrow" aria-hidden="true">${CARD_ICONS.chevronRight}</span>
      `;
    });
  }

  function initSetsSliders() {
    document.querySelectorAll('.sc-card-links.sc-links-sets').forEach((list) => {
      const items = list.querySelectorAll(':scope > a');
      if (items.length <= 7 || list.dataset.sliderInit === 'true') return;
      list.dataset.sliderInit = 'true';

      const wrap = document.createElement('div');
      wrap.className = 'sc-links-slider-wrap';
      list.parentNode.insertBefore(wrap, list);
      wrap.appendChild(list);
      list.classList.add('is-slider');
    });
  }

  function configureCardLinkStates() {
    document.querySelectorAll('.sc-custom-card .sc-card-links a').forEach((link) => {
      const href = link.getAttribute('href');
      const isReady = Boolean(href && href !== '#' && href.trim() !== '');

      if (!isReady) {
        link.removeAttribute('target');
        link.removeAttribute('rel');
        link.classList.add('sc-locked');
        link.setAttribute('aria-disabled', 'true');

        let iconContainer = link.querySelector('.sc-svg-icon');
        if (!iconContainer) {
          iconContainer = document.createElement('span');
          iconContainer.className = 'sc-svg-icon';
          iconContainer.setAttribute('aria-hidden', 'true');
          link.insertBefore(iconContainer, link.firstChild);
        }
        iconContainer.innerHTML = CARD_ICONS.lock;

        link.addEventListener('click', (event) => {
          event.preventDefault();
          showToast(COMING_SOON_MESSAGE);
        });
      } else if (isExternalMediaOrDrive(href)) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      } else {
        link.removeAttribute('target');
        link.removeAttribute('rel');
      }
    });
  }

  function initSmoothAnchorScroll() {
    const header = document.querySelector('.site-header');
    document.querySelectorAll('.sc-hero-tab').forEach((tab) => {
      tab.addEventListener('click', (event) => {
        const href = tab.getAttribute('href');
        if (!href || !href.startsWith('#') || href.length <= 1) return;

        const targetSection = document.getElementById(href.slice(1));
        if (!targetSection) return;

        event.preventDefault();
        const headerOffset = header ? header.getBoundingClientRect().height : 0;
        const targetTop =
          targetSection.getBoundingClientRect().top + window.scrollY - (headerOffset + 18);

        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      });
    });
  }

  function initVideoModal() {
    const modal = document.getElementById('scVideoModal');
    const stayBtn = document.getElementById('scModalStay');
    const watchBtn = document.getElementById('scModalWatch');
    if (!modal) return;

    let pendingVideoUrl = '';

    const closeModal = () => {
      modal.classList.remove('show');
      pendingVideoUrl = '';
    };

    document.querySelectorAll('.sc-btn-oneshot').forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        const isEligible =
          href &&
          href !== '#' &&
          !link.classList.contains('sc-locked') &&
          isVideoUrl(href);

        if (isEligible) {
          event.preventDefault();
          pendingVideoUrl = href;
          modal.classList.add('show');
          watchBtn?.focus();
        }
      });
    });

    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });

    stayBtn?.addEventListener('click', closeModal);
    watchBtn?.addEventListener('click', () => {
      if (pendingVideoUrl) {
        window.open(pendingVideoUrl, '_blank', 'noopener,noreferrer');
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
      }
    });
  }

  function initMobileNavigation() {
    const toggleBtn = document.getElementById('hamburgerToggle');
    const navMenu = document.getElementById('nav-menu');
    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  function buildCbtButtonHtml(
    href = '#',
    highlight = 'Attempt',
    subtext = 'Objective Questions'
  ) {
    const targetAttr = isExternalMediaOrDrive(href)
      ? ' target="_blank" rel="noopener noreferrer"'
      : '';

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
            <span class="sc-cbt-subtext">${subtext}</span>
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

  function initCbtSections() {
    document.querySelectorAll('.sc-cbt-section').forEach((section) => {
      const href = section.getAttribute('data-cbt-href') || '#';
      const highlight = 'Attempt';
      const subtext = 'Objective Questions';

      if (!section.querySelector('.sc-cbt-btn')) {
        section.innerHTML = buildCbtButtonHtml(href, highlight, subtext);
      }

      const button = section.querySelector('.sc-cbt-btn');
      if (button && !button.dataset.cbtBound) {
        button.dataset.cbtBound = 'true';
        button.addEventListener('click', (event) => {
          const currentHref = button.getAttribute('href');
          if (!currentHref || currentHref === '#' || currentHref.trim() === '') {
            event.preventDefault();
            showToast(COMING_SOON_MESSAGE);
          }
        });
      }
    });
  }

  window.renderCBTButton = (targetSelector, options = {}) => {
    const container =
      typeof targetSelector === 'string'
        ? document.querySelector(targetSelector)
        : targetSelector;
    if (!container) return;

    const section = document.createElement('div');
    section.className = 'sc-cbt-section';
    section.setAttribute('data-cbt-href', options.href || '#');
    section.setAttribute('data-cbt-highlight', options.highlight || 'Attempt');
    section.setAttribute('data-cbt-text', options.text || 'Objective Questions');
    container.appendChild(section);
    initCbtSections();
  };

  initFooterYear();
  formatUnitBadges();
  hydrateCardActionLinks();
  initSetsSliders();
  configureCardLinkStates();
  initSmoothAnchorScroll();
  initVideoModal();
  initMobileNavigation();
  initCbtSections();
});