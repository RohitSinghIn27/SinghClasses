/**
 * SinghClasses.in — Dictionaries in Python (Daily Practice Problem)
 * Interactive Worksheet Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeFilter = 'case';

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
    if (!container || container.querySelector('.sb-print-meta')) return;
    const meta = document.createElement('div');
    meta.className = 'sb-print-meta';
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    meta.textContent = `Class XI Computer Science (083) · Dictionaries in Python · Printed: ${today}`;
    container.querySelector('.sc-hero-banner')?.insertAdjacentElement('afterend', meta);
  }

  function initNumbering() {
    document.querySelectorAll('.sb-section').forEach((section, sIdx) => {
      const sectionNum = section.getAttribute('data-section-num') || String(sIdx + 1);
      section.querySelectorAll('.sb-q-card').forEach((card, cIdx) => {
        const qNum = card.getAttribute('data-q-num') || String(cIdx + 1);
        const subBadge = card.getAttribute('data-badge-label');
        card.id = `q-${sectionNum}-${qNum}`;
        const numBadge = card.querySelector('.sb-q-num');
        if (numBadge) {
          numBadge.title = numBadge.textContent.trim();
          numBadge.textContent = subBadge || `${sectionNum}.${qNum}`;
        }
      });
    });
  }

  function repositionCaseButtons() {
    document.querySelectorAll('#sec-case .sb-case-card').forEach((card) => {
      const btn = card.querySelector('.sb-case-head .sb-ans-btn');
      if (!btn) return;
      const answerBox = card.querySelector('.sb-answer');
      if (answerBox) {
        card.insertBefore(btn, answerBox);
      } else {
        card.appendChild(btn);
      }
    });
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
        btn.textContent = 'Hide Solution';
      }
    } else {
      answerBox.hidden = true;
      answerBox.classList.remove('is-opening');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Show Solution';
      }
    }
  }

  function syncGroupButtons() {
    document.querySelectorAll('.sb-section:not(#sec-case) .sb-case-stack').forEach((stack) => {
      const groupBtn = stack.querySelector(':scope > .sb-group-ans-btn');
      if (!groupBtn) return;
      const visibleCards = Array.from(stack.querySelectorAll('.sb-q-card:not(.is-hidden)'));
      groupBtn.classList.toggle('is-hidden', visibleCards.length === 0);
      const allOpen = visibleCards.length > 0 && visibleCards.every((c) => !c.querySelector('.sb-answer')?.hidden);
      groupBtn.setAttribute('aria-expanded', String(allOpen));
      groupBtn.textContent = allOpen ? 'Hide Solutions' : 'Show Solutions';
    });
  }

  function initAnswerToggles() {
    const answerButtons = Array.from(document.querySelectorAll('.sb-ans-btn'));
    if (!answerButtons.length) return;

    answerButtons.forEach((btn) => {
      if (btn.closest('#sec-case .sb-case-card')) {
        btn.textContent = btn.getAttribute('aria-expanded') === 'true' ? 'Hide Solution' : 'Show Solution';
      }
      btn.addEventListener('click', () => {
        const answerBox = btn.closest('.sb-q-card')?.querySelector('.sb-answer');
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        setAnswerBoxState(answerBox, btn, !isExpanded);
        syncGroupButtons();
      });
    });

    document.querySelectorAll('.sb-section:not(#sec-case) .sb-case-stack').forEach((stack) => {
      if (stack.querySelector(':scope > .sb-group-ans-btn')) return;
      const groupBtn = document.createElement('button');
      groupBtn.type = 'button';
      groupBtn.className = 'sb-group-ans-btn';
      groupBtn.setAttribute('aria-expanded', 'false');
      groupBtn.textContent = 'Show Solutions';
      groupBtn.addEventListener('click', () => {
        const nextState = groupBtn.getAttribute('aria-expanded') !== 'true';
        stack.querySelectorAll('.sb-q-card:not(.is-hidden)').forEach((card) => {
          setAnswerBoxState(card.querySelector('.sb-answer'), card.querySelector('.sb-ans-btn'), nextState);
        });
        syncGroupButtons();
      });
      stack.appendChild(groupBtn);
    });
  }

  function applyFilters() {
    const sections = Array.from(document.querySelectorAll('.sb-section'));
    sections.forEach((section) => {
      const category = section.getAttribute('data-category');
      const sectionMatches = activeFilter === 'all' || category === activeFilter;
      section.classList.toggle('is-hidden', !sectionMatches);
      section.querySelectorAll('.sb-q-card').forEach((card) => {
        card.classList.toggle('is-hidden', !sectionMatches);
      });
    });
    syncGroupButtons();
  }

  function initFilterBar() {
    const filterBar = document.querySelector('.sb-filter-bar');
    const filterChips = Array.from(document.querySelectorAll('.sb-filter-chip'));

    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeFilter = chip.getAttribute('data-filter') || 'case';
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
      const nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % filterChips.length
        : (idx - 1 + filterChips.length) % filterChips.length;
      filterChips[nextIdx].focus();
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

  function initJumpLinksObserver() {
    const links = Array.from(document.querySelectorAll('.sb-jump-link'));
    const targets = links
      .map((link) => document.getElementById(link.getAttribute('data-jump-target') || ''))
      .filter(Boolean);
    if (!links.length || !targets.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => {
            l.classList.toggle('active', l.getAttribute('data-jump-target') === entry.target.id);
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    targets.forEach((t) => observer.observe(t));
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
  initNumbering();
  repositionCaseButtons();
  initAnswerToggles();
  initFilterBar();
  initBackToTop();
  initJumpLinksObserver();
  initPrintMenu();
  applyFilters();
});