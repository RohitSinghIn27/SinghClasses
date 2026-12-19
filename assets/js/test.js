/**
 * SinghClasses.in — Dictionaries in Python (Chapter Test Paper)
 * Interactive Test Controller with Password-Locked Solutions (20-min & on-hide auto-lock)
 */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toggleAllBtn = document.getElementById('toggleAllAnswersBtn');
  const expectedPassword = (toggleAllBtn?.getAttribute('data-solution-password') || '').trim();
  const storageKey = `sc_test_unlock_exp_${window.location.pathname}`;
  const UNLOCK_DURATION_MS = 20 * 60 * 1000;
  let isUnlocked = !expectedPassword;
  let lockTimer = null;
  let pendingUnlockAction = null;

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
    meta.textContent = `Class XI Computer Science (083) · Dictionaries in Python (Chapter Test · 50 Marks) · Printed: ${today}`;
    container.querySelector('.tb-hero-banner')?.insertAdjacentElement('afterend', meta);
  }

  function setAnswerState(answerBox, shouldShow) {
    if (!answerBox) return;
    if (shouldShow) {
      answerBox.hidden = false;
      if (!prefersReducedMotion) {
        answerBox.classList.add('is-opening');
        requestAnimationFrame(() => answerBox.classList.remove('is-opening'));
      }
    } else {
      answerBox.hidden = true;
      answerBox.classList.remove('is-opening');
    }
  }

  function applySolutionsState(show) {
    const answers = Array.from(document.querySelectorAll('.tb-answer'));
    answers.forEach((ans) => setAnswerState(ans, show));
    if (toggleAllBtn) {
      toggleAllBtn.setAttribute('aria-pressed', String(show));
      toggleAllBtn.textContent = show ? 'Hide All Solutions' : 'Show All Solutions';
    }
  }

  function lockSolutions() {
    if (expectedPassword) {
      isUnlocked = false;
      window.clearTimeout(lockTimer);
      lockTimer = null;
      try { sessionStorage.removeItem(storageKey); } catch (_) {}
    }
    applySolutionsState(false);
  }

  function scheduleAutoLock(remainingMs) {
    window.clearTimeout(lockTimer);
    lockTimer = window.setTimeout(lockSolutions, Math.max(0, remainingMs));
  }

  function getRemainingUnlockMs() {
    if (!expectedPassword) return Infinity;
    try {
      const exp = Number(sessionStorage.getItem(storageKey) || 0);
      return exp - Date.now();
    } catch (_) {
      return isUnlocked ? UNLOCK_DURATION_MS : 0;
    }
  }

  function restoreUnlockSession() {
    if (!expectedPassword) return;
    const remaining = getRemainingUnlockMs();
    if (remaining > 0) {
      isUnlocked = true;
      scheduleAutoLock(remaining);
    } else {
      isUnlocked = false;
      try { sessionStorage.removeItem(storageKey); } catch (_) {}
    }
  }

  function initPasswordModal() {
    const modal = document.getElementById('passwordModal');
    const form = document.getElementById('passwordForm');
    const input = document.getElementById('solutionPasswordInput');
    const errorEl = document.getElementById('passwordError');
    const closeBtn = document.getElementById('closePasswordModal');
    const cancelBtn = document.getElementById('cancelPasswordBtn');

    const closeModal = () => {
      if (!modal) return;
      modal.hidden = true;
      pendingUnlockAction = null;
      if (input) input.value = '';
      if (errorEl) errorEl.hidden = true;
    };

    const openModal = (onSuccess) => {
      if (!modal || !input) return;
      pendingUnlockAction = onSuccess;
      input.value = '';
      if (errorEl) errorEl.hidden = true;
      modal.hidden = false;
      requestAnimationFrame(() => input.focus());
    };

    input?.addEventListener('input', () => {
      if (errorEl && !errorEl.hidden) errorEl.hidden = true;
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = (input?.value || '').trim();
      if (entered === expectedPassword) {
        isUnlocked = true;
        try { sessionStorage.setItem(storageKey, String(Date.now() + UNLOCK_DURATION_MS)); } catch (_) {}
        scheduleAutoLock(UNLOCK_DURATION_MS);
        const action = pendingUnlockAction;
        closeModal();
        if (typeof action === 'function') action();
      } else {
        if (errorEl) errorEl.hidden = false;
        input?.focus();
        input?.select();
      }
    });

    closeBtn?.addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isUnlocked && getRemainingUnlockMs() <= 0) {
        lockSolutions();
      }
    });

    return {
      requireUnlock(action) {
        if (isUnlocked && getRemainingUnlockMs() > 0) {
          action();
        } else {
          if (isUnlocked) lockSolutions();
          openModal(action);
        }
      }
    };
  }

  function initSolutionsToggle(auth) {
    if (!toggleAllBtn || !document.querySelector('.tb-answer')) return;
    toggleAllBtn.addEventListener('click', () => {
      const nextState = toggleAllBtn.getAttribute('aria-pressed') !== 'true';
      if (nextState) {
        auth.requireUnlock(() => applySolutionsState(true));
      } else {
        lockSolutions();
      }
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

  function initPrintMenu(auth) {
    const fabBtn = document.getElementById('floatingPrintBtn');
    const menu = document.getElementById('printMenuList');
    if (!fabBtn || !menu) return;

    const setMenuOpen = (open) => {
      menu.hidden = !open;
      fabBtn.setAttribute('aria-expanded', String(open));
    };

    const runPrint = (mode) => {
      document.body.classList.remove('print-worksheet', 'print-key');
      document.body.classList.add(mode === 'key' ? 'print-key' : 'print-worksheet');
      window.print();
    };

    fabBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(menu.hidden);
    });

    menu.querySelectorAll('[data-print-mode]').forEach((opt) => {
      opt.addEventListener('click', () => {
        const mode = opt.getAttribute('data-print-mode');
        setMenuOpen(false);
        if (mode === 'key') {
          auth.requireUnlock(() => runPrint('key'));
        } else {
          runPrint('worksheet');
        }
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
  restoreUnlockSession();
  const auth = initPasswordModal();
  initSolutionsToggle(auth);
  initBackToTop();
  initPrintMenu(auth);
});