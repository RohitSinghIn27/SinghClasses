window.QUERY_CONFIG = {
  BRAND_NAME: 'www.SinghClasses.in',
  WHATSAPP_NUMBER: '918800873871',
  DISPLAY_PHONE: '+91 8800873871',
  SHORT_PHONE: '8800873871',
  HOME_PAGE_URL: 'https://www.SinghClasses.in',
  QUERY_ID_PREFIX: 'SC-QRY',
  STORAGE_KEY: 'singhclasses_query_draft_v3',
  SHEET_WEBHOOK_URL: '',
  GA4_MEASUREMENT_ID: '',
  META_PIXEL_ID: ''
};
(function () {
  const CFG = window.QUERY_CONFIG;
  const STEP_LABELS = {
    1: 'Query Topic & Details',
    2: 'Class & Subject Selection',
    3: 'Class Mode & Location',
    4: 'Slot, Note & Submit'
  };
  const MODE_SHORT_LABELS = {
    'Live Online (Zoom/Meet)': 'Online',
    'Offline Classroom': 'Offline',
    'Flexible (Online / Offline)': 'Flexible'
  };
  const SUBJECTS_BY_CLASS = {
    'Class 9': [
      'Artificial Intelligence (417)',
      'Information Technology (402)',
      'Computer Applications (165)',
      'Python / SQL Coding (Foundation & College)',
      'Other / Custom Subject'
    ],
    'Class 10': [
      'Artificial Intelligence (417)',
      'Information Technology (402)',
      'Computer Applications (165)',
      'Python / SQL Coding (Foundation & College)',
      'Other / Custom Subject'
    ],
    'Class 11': [
      'Computer Science (083)',
      'Informatics Practices (065)',
      'Artificial Intelligence (843)',
      'Python / SQL Coding (Foundation & College)',
      'Other / Custom Subject'
    ],
    'Class 12': [
      'Computer Science (083)',
      'Informatics Practices (065)',
      'Artificial Intelligence (843)',
      'Python / SQL Coding (Foundation & College)',
      'Other / Custom Subject'
    ],
    'CUET': [
      'Computer Science (083)',
      'Informatics Practices (065)',
      'CUET CS / IP Domain Prep',
      'Other / Custom Subject'
    ],
    'BCA / MCA / B.Tech': [
      'Python / SQL Coding (Foundation & College)',
      'DBMS & MySQL',
      'C / C++ & Data Structures',
      'Web Development (HTML / CSS / JS)',
      'Other / Degree Subject'
    ],
    'Other / Degree': [
      'Python / SQL Coding (Foundation & College)',
      'DBMS & MySQL',
      'Web Development (HTML / CSS / JS)',
      'Other / Degree Subject'
    ]
  };
  const TOPIC_PARAM_MAP = {
    demo: 'Free Demo Class',
    fees: 'Fees & Timings',
    syllabus: 'Syllabus / Projects',
    projects: 'Syllabus / Projects',
    other: 'Other Query'
  };
  const MODE_PARAM_MAP = {
    online: 'Live Online (Zoom/Meet)',
    offline: 'Offline Classroom',
    flexible: 'Flexible (Online / Offline)'
  };
  let currentStep = 1;
  const totalSteps = 4;
  let queryId = generateQueryId();
  let pendingDraft = null;
  let lastFocusedBeforeModal = null;
  const campaign = { src: '', utm_source: '', utm_medium: '', utm_campaign: '', utm_content: '' };
  const form = document.getElementById('query-form');
  const stepPanels = document.querySelectorAll('.step-panel');
  const progressCards = document.querySelectorAll('[data-step-nav]');
  const stepCounterPill = document.getElementById('step-counter-pill');
  const stepHeaderLabel = document.getElementById('step-header-label');
  const progressPercent = document.getElementById('progress-percent');
  const progressTrack = document.getElementById('progress-track');
  const progressBar = document.getElementById('progress-bar');
  const draftBanner = document.getElementById('draft-banner');
  const btnResumeDraft = document.getElementById('btn-resume-draft');
  const btnDiscardDraft = document.getElementById('btn-discard-draft');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');
  const btnDirectChat = document.getElementById('btn-direct-chat');
  const purposeGroup = document.getElementById('purpose-group');
  const purposeInput = document.getElementById('query-purpose');
  const purposeError = document.getElementById('purpose-error');
  const nameInput = document.getElementById('student-name');
  const mobileInput = document.getElementById('student-mobile');
  const mobileWrapper = document.getElementById('mobile-wrapper');
  const validNameIcon = document.getElementById('valid-name');
  const validMobileIcon = document.getElementById('valid-mobile');
  const classGroup = document.getElementById('class-group');
  const classInput = document.getElementById('student-class');
  const classError = document.getElementById('class-error');
  const subjectGroup = document.getElementById('subject-group');
  const subjectInput = document.getElementById('student-subject');
  const subjectError = document.getElementById('subject-error');
  const modeGroup = document.getElementById('mode-group');
  const selectedModeInput = document.getElementById('selected-mode');
  const modeError = document.getElementById('mode-error');
  const centerPanel = document.getElementById('center-panel');
  const centerGroup = document.getElementById('center-group');
  const selectedCenterInput = document.getElementById('selected-center');
  const centerError = document.getElementById('center-error');
  const slotGroup = document.getElementById('slot-group');
  const selectedSlotInput = document.getElementById('selected-slot');
  const slotHint = document.getElementById('slot-hint');
  const noteChips = document.querySelectorAll('.note-chip');
  const noteInput = document.getElementById('student-note');
  const noteCount = document.getElementById('note-count');
  const waPreviewBody = document.getElementById('wa-preview-body');
  const confirmModal = document.getElementById('confirm-modal');
  const modalTitle = document.getElementById('modal-title');
  const btnCopyId = document.getElementById('btn-copy-id');
  const copyLabel = document.getElementById('copy-label');
  const modalQueryId = document.getElementById('modal-query-id');
  const btnHomePage = document.getElementById('btn-home-page');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer = null;
  function hydrateContactLinks() {
    document.querySelectorAll('[data-phone-display]').forEach((el) => { el.textContent = CFG.DISPLAY_PHONE; });
    document.querySelectorAll('[data-phone-short]').forEach((el) => { el.textContent = CFG.SHORT_PHONE; });
    document.querySelectorAll('[data-phone-href]').forEach((el) => { el.href = `tel:+${CFG.WHATSAPP_NUMBER}`; });
    if (btnHomePage && CFG.HOME_PAGE_URL) btnHomePage.href = CFG.HOME_PAGE_URL;
    if (btnDirectChat) {
      const directMsg = `Hello ${CFG.BRAND_NAME}! I have a quick query about classes / demo sessions.`;
      btnDirectChat.href = `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(directMsg)}`;
    }
  }
  function initAnalyticsPixels() {
    if (CFG.GA4_MEASUREMENT_ID) {
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(CFG.GA4_MEASUREMENT_ID)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', CFG.GA4_MEASUREMENT_ID);
    }
    if (CFG.META_PIXEL_ID && !window.fbq) {
      const n = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      n.queue = [];
      n.loaded = true;
      n.version = '2.0';
      window.fbq = n;
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(s);
      window.fbq('init', CFG.META_PIXEL_ID);
      window.fbq('track', 'PageView');
    }
  }
  function trackEvent(eventName, params = {}) {
    const payload = { ...params, page: 'query_collector' };
    if (typeof window.gtag === 'function') window.gtag('event', eventName, payload);
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, payload);
      if (eventName === 'send_clicked') window.fbq('track', 'Lead', payload);
    }
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: eventName, ...payload });
  }
  function generateQueryId() {
    const ts = Date.now().toString(36).toUpperCase().slice(-5);
    let rand = '';
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint16Array(2);
      window.crypto.getRandomValues(arr);
      rand = ((arr[0] << 16) | arr[1]).toString(36).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4).padEnd(4, 'X');
    } else {
      rand = Math.random().toString(36).toUpperCase().slice(2, 6).padEnd(4, 'X');
    }
    return `${CFG.QUERY_ID_PREFIX}-${ts}-${rand}`;
  }
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function isValidName(raw) {
    const val = raw.trim();
    if (val.length < 2 || val.length > 60) return false;
    if (!/^[A-Za-z][A-Za-z .']{1,59}$/.test(val)) return false;
    const letters = val.replace(/[^A-Za-z]/g, '');
    if (letters.length < 2) return false;
    if (!/[aeiouy]/i.test(letters)) return false;
    if (/(.)\1{3}/i.test(letters)) return false;
    return true;
  }
  function isMobileValidOrEmpty() {
    const val = mobileInput.value.trim();
    return val === '' || /^[6-9]\d{9}$/.test(val);
  }
  function showToast(msg) {
    toastMessage.textContent = msg;
    toast.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-open'), 2200);
  }
  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }
  function showError(targetEl, inputEl) {
    if (targetEl) targetEl.classList.add('field-error');
    if (inputEl) inputEl.setAttribute('aria-invalid', 'true');
    const group = (targetEl || inputEl)?.closest('[data-field]');
    const msg = group?.querySelector('.error-msg');
    if (msg) msg.classList.remove('is-hidden');
  }
  function clearError(targetEl, inputEl) {
    if (targetEl) targetEl.classList.remove('field-error');
    if (inputEl) inputEl.setAttribute('aria-invalid', 'false');
    const group = (targetEl || inputEl)?.closest('[data-field]');
    const msg = group?.querySelector('.error-msg');
    if (msg) msg.classList.add('is-hidden');
  }
  function setRadioValue(groupEl, hiddenInput, value, onSelect) {
    hiddenInput.value = value || '';
    const radios = Array.from(groupEl.querySelectorAll('[role="radio"]'));
    let hasChecked = false;
    radios.forEach((btn) => {
      const active = btn.dataset.value === value;
      if (active) hasChecked = true;
      btn.setAttribute('aria-checked', String(active));
      btn.tabIndex = active ? 0 : -1;
    });
    if (!hasChecked && radios.length > 0) radios[0].tabIndex = 0;
    if (typeof onSelect === 'function') onSelect(value || '');
  }
  function bindRadioGroup(groupEl, hiddenInput, errorEl, onSelect) {
    const radiosInit = Array.from(groupEl.querySelectorAll('[role="radio"]'));
    if (radiosInit.length) {
      const activeIdx = Math.max(0, radiosInit.findIndex((b) => b.getAttribute('aria-checked') === 'true'));
      radiosInit.forEach((b, i) => { b.tabIndex = i === activeIdx ? 0 : -1; });
    }
    groupEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[role="radio"]');
      if (!btn || !groupEl.contains(btn)) return;
      if (errorEl) errorEl.classList.add('is-hidden');
      setRadioValue(groupEl, hiddenInput, btn.dataset.value, onSelect);
      saveDraft();
    });
    groupEl.addEventListener('keydown', (e) => {
      const radios = Array.from(groupEl.querySelectorAll('[role="radio"]'));
      const idx = radios.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % radios.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + radios.length) % radios.length;
      else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        radios[idx].click();
        return;
      }
      if (nextIdx >= 0) {
        e.preventDefault();
        if (errorEl) errorEl.classList.add('is-hidden');
        setRadioValue(groupEl, hiddenInput, radios[nextIdx].dataset.value, onSelect);
        radios[nextIdx].focus();
        saveDraft();
      }
    });
  }
  function renderSubjectsForClass(selectedClass, preselectValue = '') {
    const list = SUBJECTS_BY_CLASS[selectedClass];
    subjectError.classList.add('is-hidden');
    if (!list) {
      subjectInput.value = '';
      subjectGroup.innerHTML = '<div class="subject-placeholder span-full">Select a Class / Course above to view matching subjects.</div>';
      return;
    }
    const keepValue = list.includes(preselectValue)
      ? preselectValue
      : (list.includes(subjectInput.value) ? subjectInput.value : '');
    subjectGroup.innerHTML = list.map((sub, i) => {
      const spanClass = (list.length % 2 === 1 && i === list.length - 1) ? ' span-full' : '';
      const safe = escapeHtml(sub);
      return `<button type="button" role="radio" aria-checked="false" data-value="${safe}" class="choice-btn${spanClass}"><span class="choice-title">${safe}</span><span class="radio-ring"><span class="radio-dot"></span></span></button>`;
    }).join('');
    setRadioValue(subjectGroup, subjectInput, keepValue, () => updateProgressUI());
  }
  function getCampaignSummary() {
    const parts = [];
    const src = campaign.utm_source || campaign.src;
    if (src) parts.push(src);
    if (campaign.utm_medium) parts.push(campaign.utm_medium);
    if (campaign.utm_campaign) parts.push(campaign.utm_campaign);
    return parts.join(' / ');
  }
  function getFormData() {
    const mode = selectedModeInput.value;
    const center = selectedCenterInput.value;
    const modeDisplay = mode === 'Offline Classroom' && center ? `${mode} (${center})` : (mode || 'Not selected');
    return {
      queryId,
      purpose: purposeInput.value || 'General Query',
      name: nameInput.value.trim(),
      mobile: mobileInput.value.trim(),
      studentClass: classInput.value,
      subject: subjectInput.value,
      mode,
      center,
      modeDisplay,
      timeSlot: selectedSlotInput.value || 'Flexible / Any Slot',
      note: noteInput.value.trim(),
      source: getCampaignSummary(),
      campaign: { ...campaign }
    };
  }
  function buildWhatsAppMessage(data) {
    const lines = [
      `Hello ${CFG.BRAND_NAME}! I have a query regarding *${data.purpose}*.`,
      ``,
      `*Query ID:* ${data.queryId}`,
      `*Student Name:* ${data.name || '—'}`
    ];
    if (data.mobile) lines.push(`*Parent / Alt. No.:* +91 ${data.mobile}`);
    lines.push(
      `*Class / Course:* ${data.studentClass || '—'}`,
      `*Subject:* ${data.subject || '—'}`,
      `*Mode of Class:* ${data.modeDisplay}`,
      `*Preferred Time Slot:* ${data.timeSlot}`
    );
    if (data.note) lines.push(`*Quick Question / Note:* ${data.note}`);
    if (data.source) lines.push(`*Campaign / Source:* ${data.source}`);
    return lines.join('\n');
  }
  function syncCompiledMessage() {
    const raw = buildWhatsAppMessage(getFormData());
    if (waPreviewBody) {
      waPreviewBody.innerHTML = escapeHtml(raw).replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
    }
  }
  function saveDraft() {
    try {
      const payload = {
        queryId,
        purpose: purposeInput.value,
        name: nameInput.value,
        mobile: mobileInput.value,
        studentClass: classInput.value,
        subject: subjectInput.value,
        mode: selectedModeInput.value,
        center: selectedCenterInput.value,
        timeSlot: selectedSlotInput.value,
        note: noteInput.value
      };
      const hasAny = Boolean(payload.purpose || payload.name || payload.studentClass || payload.subject || payload.mode || payload.note);
      if (hasAny) localStorage.setItem(CFG.STORAGE_KEY, JSON.stringify(payload));
      else localStorage.removeItem(CFG.STORAGE_KEY);
    } catch (err) {}
  }
  function logToSheetSilently(data) {
    if (!CFG.SHEET_WEBHOOK_URL || !/^https:\/\//i.test(CFG.SHEET_WEBHOOK_URL)) return;
    try {
      fetch(CFG.SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          queryId: data.queryId,
          purpose: data.purpose,
          name: data.name,
          parentAltNo: data.mobile ? `+91 ${data.mobile}` : '',
          studentClass: data.studentClass,
          subject: data.subject,
          mode: data.modeDisplay,
          timeSlot: data.timeSlot,
          note: data.note,
          src: data.campaign.src,
          utm_source: data.campaign.utm_source,
          utm_medium: data.campaign.utm_medium,
          utm_campaign: data.campaign.utm_campaign,
          utm_content: data.campaign.utm_content
        })
      });
    } catch (err) {}
  }
  function isStepComplete(step) {
    if (step === 1) return Boolean(purposeInput.value) && isValidName(nameInput.value) && isMobileValidOrEmpty();
    if (step === 2) return Boolean(classInput.value) && Boolean(subjectInput.value);
    if (step === 3) {
      const m = selectedModeInput.value;
      return (Boolean(m) && m !== 'Offline Classroom') || (m === 'Offline Classroom' && Boolean(selectedCenterInput.value));
    }
    return true;
  }
  function calculateCompletionPercent() {
    const checks = [
      Boolean(purposeInput.value),
      isValidName(nameInput.value) && isMobileValidOrEmpty(),
      Boolean(classInput.value),
      Boolean(subjectInput.value),
      isStepComplete(3)
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }
  function validateStep(step) {
    let valid = true;
    let firstInvalid = null;
    if (step === 1) {
      if (!purposeInput.value) {
        purposeError.classList.remove('is-hidden');
        firstInvalid = firstInvalid || purposeGroup.querySelector('[role="radio"]');
        valid = false;
      }
      if (!isValidName(nameInput.value)) {
        showError(nameInput, nameInput);
        firstInvalid = firstInvalid || nameInput;
        valid = false;
      }
      if (!isMobileValidOrEmpty()) {
        showError(mobileWrapper, mobileInput);
        firstInvalid = firstInvalid || mobileInput;
        valid = false;
      }
    } else if (step === 2) {
      if (!classInput.value) {
        classError.classList.remove('is-hidden');
        firstInvalid = firstInvalid || classGroup.querySelector('[role="radio"]');
        valid = false;
      }
      if (!subjectInput.value) {
        subjectError.classList.remove('is-hidden');
        firstInvalid = firstInvalid || subjectGroup.querySelector('[role="radio"]') || classGroup.querySelector('[role="radio"]');
        valid = false;
      }
    } else if (step === 3) {
      if (!selectedModeInput.value) {
        modeError.classList.remove('is-hidden');
        firstInvalid = firstInvalid || modeGroup.querySelector('[role="radio"]');
        valid = false;
      } else if (selectedModeInput.value === 'Offline Classroom' && !selectedCenterInput.value) {
        centerError.classList.remove('is-hidden');
        firstInvalid = firstInvalid || centerGroup.querySelector('[role="radio"]');
        valid = false;
      }
    }
    if (!valid && firstInvalid) firstInvalid.focus();
    return valid;
  }
  function updateProgressUI() {
    const pct = calculateCompletionPercent();
    stepCounterPill.textContent = `Step ${currentStep} of ${totalSteps}`;
    stepHeaderLabel.textContent = STEP_LABELS[currentStep];
    progressPercent.textContent = pct === 100 ? '100% Ready' : `${pct}% Complete`;
    progressPercent.classList.toggle('is-ready', pct === 100);
    progressBar.style.width = `${pct}%`;
    progressTrack.setAttribute('aria-valuenow', String(pct));
    validNameIcon.classList.toggle('is-hidden', !isValidName(nameInput.value));
    validMobileIcon.classList.toggle('is-hidden', !/^[6-9]\d{9}$/.test(mobileInput.value.trim()));
    noteCount.textContent = `${noteInput.value.length}/180`;
    const previews = {
      1: purposeInput.value || 'Topic',
      2: isStepComplete(2) ? classInput.value : 'Course',
      3: isStepComplete(3)
        ? (selectedModeInput.value === 'Offline Classroom' ? selectedCenterInput.value : (MODE_SHORT_LABELS[selectedModeInput.value] || 'Mode'))
        : 'Mode',
      4: selectedSlotInput.value || 'Submit'
    };
    progressCards.forEach((card) => {
      const stepNum = Number(card.dataset.stepNav);
      card.querySelector('.step-preview').textContent = previews[stepNum];
      const isCurrent = stepNum === currentStep;
      const isDone = stepNum < currentStep && isStepComplete(stepNum);
      card.dataset.state = isCurrent ? 'current' : (isDone ? 'done' : 'locked');
      if (isCurrent) card.setAttribute('aria-current', 'step');
      else card.removeAttribute('aria-current');
    });
    btnPrev.classList.toggle('is-invisible', currentStep === 1);
    btnNext.classList.toggle('is-hidden', currentStep === totalSteps);
    btnSubmit.classList.toggle('is-hidden', currentStep !== totalSteps);
    if (currentStep === 4) syncCompiledMessage();
  }
  function goToStep(targetStep, shouldFocus = true) {
    if (targetStep < 1 || targetStep > totalSteps || targetStep === currentStep) return;
    const movingBack = targetStep < currentStep;
    if (!movingBack) {
      for (let s = currentStep; s < targetStep; s++) {
        if (!validateStep(s)) {
          goToStep(s, false);
          return;
        }
        trackEvent('step_completed', { step: s });
      }
    }
    currentStep = targetStep;
    stepPanels.forEach((panel) => {
      const isTarget = Number(panel.dataset.step) === currentStep;
      panel.classList.toggle('is-active', isTarget);
      panel.classList.toggle('slide-back', isTarget && movingBack);
      if (isTarget && shouldFocus) {
        const h = panel.querySelector('.step-heading');
        if (h) h.focus({ preventScroll: true });
      }
    });
    updateProgressUI();
  }
  bindRadioGroup(purposeGroup, purposeInput, purposeError, () => updateProgressUI());
  bindRadioGroup(classGroup, classInput, classError, (val) => {
    renderSubjectsForClass(val);
    updateProgressUI();
  });
  bindRadioGroup(subjectGroup, subjectInput, subjectError, () => updateProgressUI());
  bindRadioGroup(modeGroup, selectedModeInput, modeError, (val) => {
    if (val === 'Offline Classroom') {
      centerPanel.classList.add('open');
    } else {
      centerPanel.classList.remove('open');
      centerError.classList.add('is-hidden');
      setRadioValue(centerGroup, selectedCenterInput, '');
    }
    updateProgressUI();
  });
  bindRadioGroup(centerGroup, selectedCenterInput, centerError, () => updateProgressUI());
  function setSlot(val, toggle = true, persist = true) {
    const nextVal = toggle && selectedSlotInput.value === val ? '' : val;
    selectedSlotInput.value = nextVal;
    slotHint.textContent = nextVal || 'Flexible / Any Slot';
    slotHint.classList.toggle('is-active', Boolean(nextVal));
    slotGroup.querySelectorAll('[data-value]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.value === nextVal));
    });
    updateProgressUI();
    if (persist) saveDraft();
  }
  slotGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-value]');
    if (btn) setSlot(btn.dataset.value);
  });
  function syncNoteChips() {
    const current = noteInput.value.toLowerCase();
    noteChips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(current.includes(chip.dataset.note.toLowerCase())));
    });
  }
  noteChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const phrase = chip.dataset.note;
      const parts = noteInput.value.split(/[•\n]/).map((p) => p.trim()).filter(Boolean);
      const idx = parts.findIndex((p) => p.toLowerCase() === phrase.toLowerCase());
      if (idx >= 0) parts.splice(idx, 1);
      else parts.push(phrase);
      noteInput.value = parts.join(' • ').slice(0, 180);
      syncNoteChips();
      updateProgressUI();
      saveDraft();
    });
  });
  noteInput.addEventListener('input', () => {
    syncNoteChips();
    updateProgressUI();
    saveDraft();
  });
  nameInput.addEventListener('input', () => {
    clearError(nameInput, nameInput);
    updateProgressUI();
    saveDraft();
  });
  mobileInput.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
    clearError(mobileWrapper, mobileInput);
    updateProgressUI();
    saveDraft();
  });
  progressCards.forEach((card) => card.addEventListener('click', () => goToStep(Number(card.dataset.stepNav))));
  btnPrev.addEventListener('click', () => goToStep(currentStep - 1));
  btnNext.addEventListener('click', () => { if (validateStep(currentStep)) goToStep(currentStep + 1); });
  if (btnDirectChat) btnDirectChat.addEventListener('click', () => trackEvent('direct_chat_clicked'));
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && currentStep < totalSteps && e.target.tagName === 'INPUT') {
      e.preventDefault();
      if (validateStep(currentStep)) goToStep(currentStep + 1);
    }
  });
  function openModal() {
    lastFocusedBeforeModal = document.activeElement;
    confirmModal.classList.remove('is-hidden');
    modalTitle.focus();
  }
  function closeModal() {
    confirmModal.classList.add('is-hidden');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    } else {
      btnSubmit.focus();
    }
  }
  confirmModal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = Array.from(confirmModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    for (let s = 1; s <= 3; s++) {
      if (!validateStep(s)) {
        goToStep(s, false);
        return;
      }
    }
    const data = getFormData();
    const waMessage = buildWhatsAppMessage(data);
    const waUrl = `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;
    logToSheetSilently(data);
    trackEvent('send_clicked', { purpose: data.purpose, student_class: data.studentClass, mode: data.mode });
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (opened) trackEvent('whatsapp_opened', { trigger: 'auto_submit' });
    modalQueryId.textContent = data.queryId;
    copyLabel.textContent = 'Query ID • Copy';
    document.getElementById('modal-purpose').textContent = data.purpose;
    document.getElementById('modal-name').textContent = data.name;
    document.getElementById('modal-course').textContent = `${data.studentClass} • ${data.subject}`;
    document.getElementById('modal-mode').textContent = data.modeDisplay;
    openModal();
  });
  btnCopyId.addEventListener('click', () => {
    const idText = modalQueryId.textContent;
    copyToClipboard(idText, `Query ID ${idText} copied`);
    trackEvent('copy_id_clicked');
    copyLabel.textContent = 'Copied!';
    setTimeout(() => { copyLabel.textContent = 'Query ID • Copy'; }, 1600);
  });
  btnHomePage.addEventListener('click', () => {
    try { localStorage.removeItem(CFG.STORAGE_KEY); } catch (err) {}
    trackEvent('home_page_clicked');
  });
  confirmModal.addEventListener('click', (e) => { if (e.target === confirmModal) closeModal(); });
  function applyDraftData(saved) {
    if (!saved) return;
    if (saved.queryId) queryId = saved.queryId;
    if (saved.purpose) setRadioValue(purposeGroup, purposeInput, saved.purpose);
    if (saved.name) nameInput.value = saved.name;
    if (saved.mobile) mobileInput.value = saved.mobile;
    if (saved.studentClass) {
      setRadioValue(classGroup, classInput, saved.studentClass);
      renderSubjectsForClass(saved.studentClass, saved.subject || '');
    }
    if (saved.mode) {
      setRadioValue(modeGroup, selectedModeInput, saved.mode);
      if (saved.mode === 'Offline Classroom') {
        centerPanel.classList.add('open');
        if (saved.center) setRadioValue(centerGroup, selectedCenterInput, saved.center);
      }
    }
    if (saved.timeSlot) setSlot(saved.timeSlot, false, false);
    if (saved.note) {
      noteInput.value = saved.note;
      syncNoteChips();
    }
    updateProgressUI();
  }
  btnResumeDraft.addEventListener('click', () => {
    applyDraftData(pendingDraft);
    pendingDraft = null;
    draftBanner.classList.add('is-hidden');
    trackEvent('draft_resumed');
    showToast('Previous draft restored');
  });
  btnDiscardDraft.addEventListener('click', () => {
    pendingDraft = null;
    draftBanner.classList.add('is-hidden');
    try { localStorage.removeItem(CFG.STORAGE_KEY); } catch (err) {}
    trackEvent('draft_discarded');
  });
  function hydrateFromUrlAndCheckDraft() {
    const params = new URLSearchParams(window.location.search);
    campaign.src = (params.get('src') || '').trim();
    campaign.utm_source = (params.get('utm_source') || '').trim();
    campaign.utm_medium = (params.get('utm_medium') || '').trim();
    campaign.utm_campaign = (params.get('utm_campaign') || '').trim();
    campaign.utm_content = (params.get('utm_content') || '').trim();
    const topicParam = (params.get('topic') || '').trim().toLowerCase();
    if (topicParam) {
      const mapped = TOPIC_PARAM_MAP[topicParam] || params.get('topic').trim();
      const match = Array.from(purposeGroup.querySelectorAll('[role="radio"]')).find((b) => b.dataset.value.toLowerCase() === mapped.toLowerCase());
      if (match) setRadioValue(purposeGroup, purposeInput, match.dataset.value);
    }
    const classParam = (params.get('class') || '').trim();
    const subjectParam = (params.get('subject') || '').trim();
    if (classParam) {
      const matchClass = Array.from(classGroup.querySelectorAll('[role="radio"]')).find((b) => b.dataset.value.toLowerCase() === classParam.toLowerCase());
      if (matchClass) {
        setRadioValue(classGroup, classInput, matchClass.dataset.value);
        const allowed = SUBJECTS_BY_CLASS[matchClass.dataset.value] || [];
        const matchSub = subjectParam ? allowed.find((s) => s.toLowerCase().includes(subjectParam.toLowerCase())) : '';
        renderSubjectsForClass(matchClass.dataset.value, matchSub || '');
      }
    }
    const modeParam = (params.get('mode') || '').trim().toLowerCase();
    if (modeParam) {
      const mapped = MODE_PARAM_MAP[modeParam] || params.get('mode').trim();
      const matchMode = Array.from(modeGroup.querySelectorAll('[role="radio"]')).find((b) => b.dataset.value.toLowerCase() === mapped.toLowerCase());
      if (matchMode) {
        setRadioValue(modeGroup, selectedModeInput, matchMode.dataset.value);
        if (matchMode.dataset.value === 'Offline Classroom') centerPanel.classList.add('open');
      }
    }
    const centerParam = (params.get('center') || '').trim();
    if (centerParam) {
      const matchCenter = Array.from(centerGroup.querySelectorAll('[role="radio"]')).find((b) => b.dataset.value.toLowerCase() === centerParam.toLowerCase());
      if (matchCenter) {
        setRadioValue(modeGroup, selectedModeInput, 'Offline Classroom');
        centerPanel.classList.add('open');
        setRadioValue(centerGroup, selectedCenterInput, matchCenter.dataset.value);
      }
    }
    try {
      const raw = localStorage.getItem(CFG.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.purpose || parsed.name || parsed.studentClass || parsed.mode || parsed.note)) {
          pendingDraft = parsed;
          draftBanner.classList.remove('is-hidden');
        }
      }
    } catch (err) {}
    updateProgressUI();
  }
  hydrateContactLinks();
  initAnalyticsPixels();
  hydrateFromUrlAndCheckDraft();
})();