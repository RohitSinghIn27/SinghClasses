/**
 * SinghClasses.in — Dictionaries in Python (Test Builder)
 * Interactive Worksheet Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeFilter = 'objective';
  let searchDebounceTimer = null;

  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function initMobileNav() {
    const toggleBtn = document.getElementById('hamburgerToggle');
    const navMenu = document.getElementById('nav-menu');
    if (!toggleBtn || !navMenu) return;
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  function initPrintMeta() {
    const container = document.querySelector('.sc-widget-container');
    if (!container || container.querySelector('.tb-print-meta')) return;
    const meta = document.createElement('div');
    meta.className = 'tb-print-meta';
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    meta.textContent = `Class XI Computer Science (083) · Dictionaries in Python (Worksheet 01) · Printed: ${today}`;
    container.querySelector('.tb-hero-banner')?.insertAdjacentElement('afterend', meta);
  }

  function setAnswerBoxState(answerBox, btn, shouldShow) {
    if (!answerBox) return;
    if (shouldShow) {
      answerBox.hidden = false;
      if (!prefersReducedMotion) {
        answerBox.classList.add('is-opening');
        requestAnimationFrame(() => answerBox.classList.remove('is-opening'));
      }
      if (btn) {
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'Hide Answer';
      }
      const query = (document.getElementById('questionSearch')?.value || '').trim().toLowerCase();
      if (query) {
        clearHighlights(answerBox);
        highlightTextInElement(answerBox, query);
      }
    } else {
      answerBox.hidden = true;
      answerBox.classList.remove('is-opening');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Show Answer';
      }
    }
  }

  function syncGroupButtons() {
    document.querySelectorAll('.tb-question-stack').forEach((stack) => {
      const groupBtn = stack.querySelector(':scope > .tb-group-ans-btn');
      if (!groupBtn) return;
      const visibleCards = Array.from(stack.querySelectorAll('.tb-q-card:not(.is-hidden)'));
      groupBtn.classList.toggle('is-hidden', visibleCards.length === 0);
      const allOpen = visibleCards.length > 0 && visibleCards.every((c) => !c.querySelector('.tb-answer')?.hidden);
      groupBtn.setAttribute('aria-expanded', String(allOpen));
      groupBtn.textContent = allOpen ? 'Hide Solutions' : 'Show Solutions';
    });
  }

  function initAnswerToggles() {
    const answerButtons = Array.from(document.querySelectorAll('.tb-ans-btn'));
    const toggleAllBtn = document.getElementById('toggleAllAnswersBtn');
    if (!answerButtons.length) return;

    const syncToggleAllButton = () => {
      syncGroupButtons();
      if (!toggleAllBtn) return;
      const allOpen = answerButtons.every((b) => b.getAttribute('aria-expanded') === 'true');
      toggleAllBtn.setAttribute('aria-pressed', String(allOpen));
      toggleAllBtn.textContent = allOpen ? 'Hide All Answers' : 'Show All Answers';
    };

    document.querySelectorAll('.tb-question-stack').forEach((stack) => {
      if (stack.querySelector(':scope > .tb-group-ans-btn')) return;
      const groupBtn = document.createElement('button');
      groupBtn.type = 'button';
      groupBtn.className = 'tb-group-ans-btn';
      groupBtn.setAttribute('aria-expanded', 'false');
      groupBtn.textContent = 'Show Solutions';
      groupBtn.addEventListener('click', () => {
        const nextState = groupBtn.getAttribute('aria-expanded') !== 'true';
        stack.querySelectorAll('.tb-q-card:not(.is-hidden)').forEach((card) => {
          setAnswerBoxState(card.querySelector('.tb-answer'), card.querySelector('.tb-ans-btn'), nextState);
        });
        syncToggleAllButton();
      });
      stack.appendChild(groupBtn);
    });

    toggleAllBtn?.addEventListener('click', () => {
      const nextState = toggleAllBtn.getAttribute('aria-pressed') !== 'true';
      answerButtons.forEach((btn) => {
        const answerBox = btn.closest('.tb-q-card')?.querySelector('.tb-answer');
        setAnswerBoxState(answerBox, btn, nextState);
      });
      syncToggleAllButton();
    });
  }

  function clearHighlights(root) {
    if (!root) return;
    root.querySelectorAll('mark.tb-highlight').forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
      parent.normalize();
    });
  }

  function highlightTextInElement(el, term) {
    if (!term || !el) return;
    const lowerTerm = term.toLowerCase();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parentEl = node.parentElement;
        if (!parentEl || parentEl.closest('code, pre, button, mark')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((textNode) => {
      const text = textNode.nodeValue;
      const lower = text.toLowerCase();
      let idx = lower.indexOf(lowerTerm);
      if (idx === -1) return;

      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      while (idx !== -1) {
        if (idx > lastIdx) frag.appendChild(document.createTextNode(text.slice(lastIdx, idx)));
        const mark = document.createElement('mark');
        mark.className = 'tb-highlight';
        mark.textContent = text.slice(idx, idx + term.length);
        frag.appendChild(mark);
        lastIdx = idx + term.length;
        idx = lower.indexOf(lowerTerm, lastIdx);
      }
      if (lastIdx < text.length) frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  function applyFilters() {
    const searchInput = document.getElementById('questionSearch');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const emptyStateEl = document.getElementById('emptySearchState');
    const sections = Array.from(document.querySelectorAll('.tb-section'));
    const allCards = Array.from(document.querySelectorAll('.tb-q-card'));

    const query = (searchInput?.value || '').trim().toLowerCase();
    if (clearSearchBtn) clearSearchBtn.hidden = !query;

    allCards.forEach((card) => clearHighlights(card));

    let visibleCards = 0;

    sections.forEach((section) => {
      const category = section.getAttribute('data-category');
      const sectionMatches = activeFilter === 'all' || category === activeFilter;

      if (!sectionMatches) {
        section.classList.add('is-hidden');
        section.querySelectorAll('.tb-q-card').forEach((c) => c.classList.add('is-hidden'));
        return;
      }

      const cards = Array.from(section.querySelectorAll('.tb-q-card'));
      let sectionVisible = 0;

      cards.forEach((card) => {
        const searchableText = [
          card.querySelector('.tb-q-num')?.textContent || '',
          card.querySelector('p')?.textContent || '',
          card.querySelector('.tb-options')?.textContent || '',
          card.querySelector('.tb-sublist')?.textContent || '',
          card.querySelector('.tb-table')?.textContent || '',
          card.querySelector('.tb-answer')?.textContent || ''
        ].join(' ').toLowerCase();

        const show = !query || searchableText.includes(query);
        card.classList.toggle('is-hidden', !show);

        if (show) {
          sectionVisible += 1;
          visibleCards += 1;
          if (query) {
            highlightTextInElement(card.querySelector('p'), query);
            highlightTextInElement(card.querySelector('.tb-options'), query);
            highlightTextInElement(card.querySelector('.tb-sublist'), query);
            const answerEl = card.querySelector('.tb-answer');
            if (answerEl && !answerEl.hidden) highlightTextInElement(answerEl, query);
          }
        }
      });

      section.classList.toggle('is-hidden', sectionVisible === 0);
    });

    syncGroupButtons();
    if (emptyStateEl) emptyStateEl.hidden = visibleCards > 0;
  }

  function initFilterAndSearch() {
    const filterBar = document.querySelector('.tb-filter-bar');
    const filterChips = Array.from(document.querySelectorAll('.tb-filter-chip'));
    const searchInput = document.getElementById('questionSearch');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');

    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeFilter = chip.getAttribute('data-filter') || 'objective';
        filterChips.forEach((btn) => {
          const isActive = btn === chip;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });
        applyFilters();
      });
    });

    filterBar?.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const idx = filterChips.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % filterChips.length : (idx - 1 + filterChips.length) % filterChips.length;
      filterChips[nextIdx].focus();
    });

    searchInput?.addEventListener('input', () => {
      window.clearTimeout(searchDebounceTimer);
      searchDebounceTimer = window.setTimeout(applyFilters, 150);
    });

    searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        window.clearTimeout(searchDebounceTimer);
        applyFilters();
      }
    });

    clearSearchBtn?.addEventListener('click', () => {
      if (!searchInput) return;
      searchInput.value = '';
      searchInput.focus();
      applyFilters();
    });

    clearFiltersBtn?.addEventListener('click', () => {
      activeFilter = 'all';
      if (searchInput) searchInput.value = '';
      filterChips.forEach((btn) => {
        const isAll = btn.getAttribute('data-filter') === 'all';
        btn.classList.toggle('active', isAll);
        btn.setAttribute('aria-pressed', String(isAll));
      });
      applyFilters();
    });
  }

  function initBackToTop() {
    const backTopBtn = document.getElementById('backToTopBtn');
    if (!backTopBtn) return;

    const onScroll = () => {
      backTopBtn.hidden = window.scrollY < 600;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  function initPrintMenu() {
    const fabBtn = document.getElementById('floatingPrintBtn');
    const menu = document.getElementById('printMenuList');
    if (!fabBtn || !menu) return;

    const setMenuOpen = (open) => {
      menu.hidden = !open;
      fabBtn.setAttribute('aria-expanded', String(open));
    };

    fabBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(menu.hidden);
    });

    menu.querySelectorAll('[data-print-mode]').forEach((opt) => {
      opt.addEventListener('click', () => {
        const mode = opt.getAttribute('data-print-mode');
        document.body.classList.remove('print-worksheet', 'print-key');
        document.body.classList.add(mode === 'key' ? 'print-key' : 'print-worksheet');
        setMenuOpen(false);
        window.print();
      });
    });

    window.addEventListener('afterprint', () => {
      document.body.classList.remove('print-worksheet', 'print-key');
    });

    document.addEventListener('click', (e) => {
      if (!menu.hidden && !menu.contains(e.target) && !fabBtn.contains(e.target)) setMenuOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) setMenuOpen(false);
    });
  }

  initFooterYear();
  initMobileNav();
  initPrintMeta();
  initAnswerToggles();
  initFilterAndSearch();
  initBackToTop();
  initPrintMenu();
  applyFilters();
});