window.QUERY_CONFIG = {
  BRAND_NAME: 'www.SinghClasses.in',
  INSTRUCTOR_NAME: 'Rohit Singh',
  DEFAULT_PURPOSE: 'Free Demo Class',
  WHATSAPP_NUMBER: '918800873871',
  DISPLAY_PHONE: '+91 8800873871',
  HOME_PAGE_URL: 'https://www.SinghClasses.in',
  QUERY_ID_PREFIX: 'SC-QRY',
  SHEET_WEBHOOK_URL: '',
  GA4_MEASUREMENT_ID: '',
  META_PIXEL_ID: ''
};
(function () {
  const CFG = window.QUERY_CONFIG;
  const STEP_META = {
    1: {
      label: 'Query Topic',
      heading: `How can ${CFG.BRAND_NAME} help you today?`,
      sub: 'Select an option below to book a demo, check fees & batches, or ask a question.'
    },
    2: {
      label: 'Student & Class Details',
      heading: 'Student Details & Class / Course',
      sub: 'Enter student name, school/college name, and select your class or course.'
    },
    3: {
      label: 'Subject Selection',
      heading: 'Select your Subject',
      sub: 'Subjects automatically filter to match your selected class or degree track.'
    },
    4: {
      label: 'Class Mode & Location',
      heading: 'Preferred Learning Mode',
      sub: 'Choose Live Online, Sant Nagar or Hudson Lane Center, or Flexible options.'
    },
    5: {
      label: 'Final Step',
      heading: 'Preferred Batch Schedule & Additional Details',
      sub: 'Choose Weekday or Weekend classes and share any questions or special requests before submitting your enquiry.'
    }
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
    syllabus: 'Study Material & Projects',
    materials: 'Study Material & Projects',
    projects: 'Study Material & Projects',
    other: 'Other Query'
  };
  const MODE_PARAM_MAP = {
    online: 'Live Online (Zoom/Meet)',
    offline: 'Offline Classroom',
    flexible: 'Flexible (Online / Offline)'
  };
  let currentStep = 1;
  const totalSteps = 5;
  let queryId = generateQueryId();
  let lastFocusedBeforeModal = null;
  const campaign = { src: '', utm_source: '', utm_medium: '', utm_campaign: '', utm_content: '' };
  const form = document.getElementById('query-form');
  const stepPanels = document.querySelectorAll('.step-panel');
  const stepHeading = document.getElementById('step-heading');
  const stepSub = document.getElementById('step-sub');
  const stepCounterPill = document.getElementById('step-counter-pill');
  const stepHeaderLabel = document.getElementById('step-header-label');
  const progressTrack = document.getElementById('progress-track');
  const segBars = document.querySelectorAll('.seg-bar');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');
  const purposeGroup = document.getElementById('purpose-group');
  const purposeInput = document.getElementById('query-purpose');
  const purposeError = document.getElementById('purpose-error');
  const nameInput = document.getElementById('student-name');
  const mobileInput = document.getElementById('student-mobile');
  const mobileWrapper = document.getElementById('mobile-wrapper');
  const schoolInput = document.getElementById('student-school');
  const validNameIcon = document.getElementById('valid-name');
  const validMobileIcon = document.getElementById('valid-mobile');
  const validSchoolIcon = document.getElementById('valid-school');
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
    document.querySelectorAll('[data-phone-href]').forEach((el) => { el.href = `tel:+${CFG.WHATSAPP_NUMBER}`; });
    if (btnHomePage && CFG.HOME_PAGE_URL) btnHomePage.href = CFG.HOME_PAGE_URL;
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
  function getSubjectIconMarkup(sub) {
    const s = sub.toLowerCase();
    if (s.includes('computer science') || s.includes('c / c++')) {
      return '<span class="subject-icon" style="background:#e8f1ff;color:#146ef5;" aria-hidden="true"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg></span>';
    }
    if (s.includes('informatics') || s.includes('dbms') || s.includes('mysql')) {
      return '<span class="subject-icon" style="background:#ecfdf5;color:#059669;" aria-hidden="true"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path stroke-linecap="round" stroke-linejoin="round" d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg></span>';
    }
    if (s.includes('artificial intelligence')) {
      return '<span class="subject-icon" style="background:#fef3c7;color:#d97706;" aria-hidden="true"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path stroke-linecap="round" d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg></span>';
    }
    if (s.includes('python') || s.includes('sql')) {
      return '<span class="subject-icon" style="background:#e0f2fe;color:#0284c7;" aria-hidden="true"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></span>';
    }
    if (s.includes('information technology') || s.includes('web development') || s.includes('computer applications')) {
      return '<span class="subject-icon" style="background:#fce7f3;color:#db2777;" aria-hidden="true"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 20h8M12 16v4"/></svg></span>';
    }
    if (s.includes('cuet')) {
      return '<span class="subject-icon" style="background:#ede9fe;color:#7c3aed;" aria-hidden="true"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg></span>';
    }
    return '<span class="subject-icon" style="background:#f1f5f9;color:#475569;" aria-hidden="true"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.5c-1.8-1.3-4.8-1.3-7 0v11c2.2-1.3 5.2-1.3 7 0m0-11c1.8-1.3 4.8-1.3 7 0v11c-2.2-1.3-5.2-1.3-7 0m0-11v11"/></svg></span>';
  }
  function renderStepHeading(step) {
    if (step === 1) {
      const accent = document.createElement('span');
      accent.className = 'brand-accent';
      accent.textContent = CFG.BRAND_NAME;
      stepHeading.replaceChildren(document.createTextNode('How can '), accent, document.createTextNode(' help you today?'));
      return;
    }
    stepHeading.textContent = STEP_META[step].heading;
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
  function isSchoolValid() {
    const val = schoolInput.value.trim();
    if (val.length < 2 || val.length > 90) return false;
    if (!/[A-Za-z]{2,}/.test(val)) return false;
    if (/(.)\1{4}/i.test(val)) return false;
    return true;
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
      }
    });
  }
  function renderSubjectsForClass(selectedClass, preselectValue = '') {
    const list = SUBJECTS_BY_CLASS[selectedClass];
    subjectError.classList.add('is-hidden');
    if (!list) {
      subjectInput.value = '';
      subjectGroup.innerHTML = '<div class="subject-placeholder span-full">Select a Class / Course in Step 2 to view matching subjects.</div>';
      return;
    }
    const keepValue = list.includes(preselectValue)
      ? preselectValue
      : (list.includes(subjectInput.value) ? subjectInput.value : '');
    subjectGroup.innerHTML = list.map((sub, i) => {
      const spanClass = (list.length % 2 === 1 && i === list.length - 1) ? ' span-full' : '';
      const safe = escapeHtml(sub);
      const iconHtml = getSubjectIconMarkup(sub);
      return `<button type="button" role="radio" aria-checked="false" data-value="${safe}" class="subject-btn${spanClass}"><span class="subject-left">${iconHtml}<span class="choice-title">${safe}</span></span><span class="radio-ring"><span class="radio-dot"></span></span></button>`;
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
      school: schoolInput.value.trim(),
      studentClass: classInput.value,
      subject: subjectInput.value,
      mode,
      center,
      modeDisplay,
      timeSlot: selectedSlotInput.value || 'Flexible — Weekday / Weekend',
      note: noteInput.value.trim(),
      source: getCampaignSummary(),
      campaign: { ...campaign }
    };
  }
  function buildWhatsAppMessage(data) {
    const lines = [
      `Hello ${CFG.BRAND_NAME} (${CFG.INSTRUCTOR_NAME})! I have a query regarding *${data.purpose}*.`,
      ``,
      `*Query ID:* ${data.queryId}`,
      `*Student Name:* ${data.name || '—'}`
    ];
    if (data.mobile) lines.push(`*Parent / Alt. No.:* +91 ${data.mobile}`);
    if (data.school) lines.push(`*School / College:* ${data.school}`);
    lines.push(
      `*Class / Course:* ${data.studentClass || '—'}`,
      `*Subject:* ${data.subject || '—'}`,
      `*Mode of Class:* ${data.modeDisplay}`,
      `*Preferred Batch Schedule:* ${data.timeSlot}`
    );
    if (data.note) lines.push(`*Additional Questions / Note:* ${data.note}`);
    if (data.source) lines.push(`*Campaign / Source:* ${data.source}`);
    return lines.join('\n');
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
          school: data.school,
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
    if (step === 1) return Boolean(purposeInput.value);
    if (step === 2) return isValidName(nameInput.value) && isMobileValidOrEmpty() && isSchoolValid() && Boolean(classInput.value);
    if (step === 3) return Boolean(subjectInput.value);
    if (step === 4) {
      const m = selectedModeInput.value;
      return (Boolean(m) && m !== 'Offline Classroom') || (m === 'Offline Classroom' && Boolean(selectedCenterInput.value));
    }
    return true;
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
    } else if (step === 2) {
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
      if (!isSchoolValid()) {
        showError(schoolInput, schoolInput);
        firstInvalid = firstInvalid || schoolInput;
        valid = false;
      }
      if (!classInput.value) {
        classError.classList.remove('is-hidden');
        firstInvalid = firstInvalid || classGroup.querySelector('[role="radio"]');
        valid = false;
      }
    } else if (step === 3) {
      if (!subjectInput.value) {
        subjectError.classList.remove('is-hidden');
        firstInvalid = firstInvalid || subjectGroup.querySelector('[role="radio"]');
        valid = false;
      }
    } else if (step === 4) {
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
    const meta = STEP_META[currentStep];
    stepCounterPill.textContent = `Step ${currentStep} of ${totalSteps}`;
    stepHeaderLabel.textContent = meta.label;
    renderStepHeading(currentStep);
    stepSub.textContent = meta.sub;
    progressTrack.setAttribute('aria-valuenow', String(currentStep));
    progressTrack.setAttribute('aria-valuetext', `Step ${currentStep} of ${totalSteps}: ${meta.label}`);
    segBars.forEach((bar) => {
      const seg = Number(bar.dataset.seg);
      let state = 'idle';
      if (seg < currentStep && isStepComplete(seg)) state = 'done';
      else if (seg === currentStep) state = isStepComplete(seg) ? 'ready' : 'active';
      bar.dataset.state = state;
    });
    validNameIcon.classList.toggle('is-hidden', !isValidName(nameInput.value));
    validMobileIcon.classList.toggle('is-hidden', !/^[6-9]\d{9}$/.test(mobileInput.value.trim()));
    validSchoolIcon.classList.toggle('is-hidden', !isSchoolValid());
    noteCount.textContent = `${noteInput.value.length}/180`;
    btnPrev.classList.toggle('is-hidden', currentStep === 1);
    btnNext.classList.toggle('is-hidden', currentStep === totalSteps);
    btnSubmit.classList.toggle('is-hidden', currentStep !== totalSteps);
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
    });
    updateProgressUI();
    if (shouldFocus) stepHeading.focus({ preventScroll: true });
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
  function setSlot(val, toggle = true) {
    const nextVal = toggle && selectedSlotInput.value === val ? '' : val;
    selectedSlotInput.value = nextVal;
    const labelSpan = slotHint.querySelector('span:last-child') || slotHint;
    labelSpan.textContent = nextVal || 'Flexible — Weekday / Weekend';
    slotHint.classList.toggle('is-active', Boolean(nextVal));
    slotGroup.querySelectorAll('[data-value]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.value === nextVal));
    });
    updateProgressUI();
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
    });
  });
  noteInput.addEventListener('input', () => {
    syncNoteChips();
    updateProgressUI();
  });
  nameInput.addEventListener('input', () => {
    clearError(nameInput, nameInput);
    updateProgressUI();
  });
  mobileInput.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
    clearError(mobileWrapper, mobileInput);
    updateProgressUI();
  });
  schoolInput.addEventListener('input', () => {
    clearError(schoolInput, schoolInput);
    updateProgressUI();
  });
  btnPrev.addEventListener('click', () => goToStep(currentStep - 1));
  btnNext.addEventListener('click', () => { if (validateStep(currentStep)) goToStep(currentStep + 1); });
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
    for (let s = 1; s <= 4; s++) {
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
  btnHomePage.addEventListener('click', () => trackEvent('home_page_clicked'));
  confirmModal.addEventListener('click', (e) => { if (e.target === confirmModal) closeModal(); });
  function hydrateFromUrl() {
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
    if (!purposeInput.value && CFG.DEFAULT_PURPOSE) {
      setRadioValue(purposeGroup, purposeInput, CFG.DEFAULT_PURPOSE);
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
    updateProgressUI();
  }
  hydrateContactLinks();
  initAnalyticsPixels();
  hydrateFromUrl();
})();