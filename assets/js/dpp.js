/**
 * SinghClasses.in — Dictionaries in Python (Daily Practice Problem)
 * Interactive Worksheet Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  /* 1. Dynamic Footer Year */
  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* 2. Mobile Navigation Toggle */
  function initMobileNav() {
    const toggleBtn = document.getElementById('hamburgerToggle');
    const navMenu = document.getElementById('nav-menu');
    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* 3. Smooth Scroll for Hero Jump Links */
  function initSmoothScroll() {
    const header = document.querySelector('.site-header');
    document.querySelectorAll('.sc-smooth-jump').forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#') || href.length <= 1) return;

        const target = document.getElementById(href.slice(1));
        if (!target) return;

        event.preventDefault();
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const targetTop =
          target.getBoundingClientRect().top + window.scrollY - (headerHeight + 16);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      });
    });
  }

  /* 4. Print Worksheet Button */
  function initPrintButton() {
    const printBtn = document.getElementById('printWorksheetBtn');
    if (!printBtn) return;
    printBtn.addEventListener('click', () => window.print());
  }

  /* 5. Individual & Global Show/Hide Answer Toggles */
  function initAnswerToggles() {
    const answerButtons = Array.from(document.querySelectorAll('.sb-ans-btn'));
    const toggleAllBtn = document.getElementById('toggleAllAnswersBtn');
    if (!answerButtons.length) return;

    const setCardAnswerState = (btn, shouldShow) => {
      const card = btn.closest('.sb-q-card');
      const answerBox = card?.querySelector('.sb-answer');
      if (!answerBox) return;

      answerBox.hidden = !shouldShow;
      btn.setAttribute('aria-expanded', String(shouldShow));
      btn.textContent = shouldShow ? 'Hide Answer' : 'Show Answer';
    };

    const syncToggleAllButton = () => {
      if (!toggleAllBtn) return;
      const allOpen = answerButtons.every(
        (btn) => btn.getAttribute('aria-expanded') === 'true'
      );
      toggleAllBtn.setAttribute('aria-pressed', String(allOpen));
      toggleAllBtn.textContent = allOpen ? 'Hide All Answers' : 'Show All Answers';
    };

    answerButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        setCardAnswerState(btn, !isExpanded);
        syncToggleAllButton();
      });
    });

    toggleAllBtn?.addEventListener('click', () => {
      const currentlyAllOpen = toggleAllBtn.getAttribute('aria-pressed') === 'true';
      const nextState = !currentlyAllOpen;
      answerButtons.forEach((btn) => setCardAnswerState(btn, nextState));
      syncToggleAllButton();
    });
  }

  /* 6. Section Filter Chips & Live Keyword Search */
  function initFilterAndSearch() {
    const filterChips = Array.from(document.querySelectorAll('.sb-filter-chip'));
    const searchInput = document.getElementById('questionSearch');
    const sections = Array.from(document.querySelectorAll('.sb-section'));
    if (!sections.length) return;

    let activeFilter = 'all';

    const applyFilters = () => {
      const query = (searchInput?.value || '').trim().toLowerCase();

      sections.forEach((section) => {
        const category = section.getAttribute('data-category');
        const matchesCategory = activeFilter === 'all' || category === activeFilter;

        if (!matchesCategory) {
          section.classList.add('is-hidden');
          return;
        }

        const cards = Array.from(section.querySelectorAll('.sb-q-card'));
        let visibleCount = 0;

        cards.forEach((card) => {
          const matchesQuery = !query || card.textContent.toLowerCase().includes(query);
          card.classList.toggle('is-hidden', !matchesQuery);
          if (matchesQuery) visibleCount += 1;
        });

        section.classList.toggle('is-hidden', visibleCount === 0);
      });
    };

    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        filterChips.forEach((btn) => btn.classList.remove('active'));
        chip.classList.add('active');
        activeFilter = chip.getAttribute('data-filter') || 'all';
        applyFilters();
      });
    });

    searchInput?.addEventListener('input', applyFilters);
  }

  initFooterYear();
  initMobileNav();
  initSmoothScroll();
  initPrintButton();
  initAnswerToggles();
  initFilterAndSearch();
});