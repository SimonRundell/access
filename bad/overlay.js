/**
 * overlay.js – Bad site audit panel
 * Lists accessibility issues and highlights the relevant page elements.
 */

const issues = [
  {
    num: 1,
    title: "Poor Colour Contrast",
    desc: "Body text is #aaaaaa on white (#ffffff). Contrast ratio ≈ 2.3:1 — WCAG AA requires a minimum of 4.5:1 for normal-sized text. Users with low vision or colour deficiencies cannot read this content.",
    wcag: "1.4.3 Contrast (Minimum)",
    category: "Visual Impairment",
    selectors: [".low-contrast", "body", ".site-title", ".section-heading", ".widget-title", ".activity-row", ".course-card"]
  },
  {
    num: 2,
    title: "Missing Form Labels",
    desc: "The login inputs use placeholder text instead of visible <label> elements. Placeholders disappear when the user starts typing, leaving them with no reminder of what the field is for. Screen readers cannot reliably announce placeholder text as a label.",
    wcag: "1.3.1 Info and Relationships / 3.3.2 Labels or Instructions",
    category: "Screen Reader / Visual",
    selectors: ["input[type='text']", "input[type='password']", ".placeholder-only"]
  },
  {
    num: 3,
    title: "Images Missing Alt Text",
    desc: "All images on the page use alt=\"\" (empty) or a non-descriptive value. Screen readers skip them or say 'image'. Users with visual impairments receive no information about what the images show.",
    wcag: "1.1.1 Non-text Content",
    category: "Visual Impairment",
    selectors: ["img"]
  },
  {
    num: 4,
    title: "No Keyboard Focus Indicator",
    desc: "The stylesheet sets outline: none !important globally. This removes all visible focus rings from every element. Keyboard-only users and switch-access users cannot tell which element is currently focused as they Tab through the page.",
    wcag: "2.4.7 Focus Visible / 2.4.11 Focus Appearance",
    category: "Motor Disability",
    selectors: [".navbar a", ".login-btn", ".forgot-link", ".quick-link", "a", "button"]
  },
  {
    num: 5,
    title: "Dyslexia-Unfriendly Typography",
    desc: "The site uses a decorative cursive font ('Brush Script MT'), a serif body font (Georgia), 11px base size, and 1.15 line-height. Decorative fonts, serifs, tiny sizes, and tight spacing all significantly increase reading difficulty for users with dyslexia.",
    wcag: "1.4.8 Visual Presentation / 1.4.12 Text Spacing",
    category: "Dyslexia",
    selectors: [".site-title", ".widget-title", ".section-heading", "body", ".login-wrapper h1"]
  },
  {
    num: 6,
    title: "Cognitive Overload – Dense Layout",
    desc: "The dashboard presents three columns of tightly packed content simultaneously, with no visual hierarchy, no breathing space, and auto-scrolling text. This overwhelms working memory and makes it very difficult for users with cognitive disabilities or ADHD to focus.",
    wcag: "1.4.8 Visual Presentation / 2.2.2 Pause Stop Hide",
    category: "Cognitive Load",
    selectors: [".dash-wrapper", ".marquee-bar"]
  },
  {
    num: 7,
    title: "Colour-Only Status Indicators",
    desc: "Course and assignment status is shown using coloured dots only (green, amber, red). Users with colour blindness (affects ~8% of males) cannot distinguish these. There is no accompanying text label or icon to convey the same information.",
    wcag: "1.4.1 Use of Colour",
    category: "Visual Impairment / Colour Blindness",
    selectors: [".dot", ".dot-green", ".dot-amber", ".dot-red"]
  },
  {
    num: 8,
    title: "No Semantic HTML Structure",
    desc: "The page uses <div> elements throughout instead of semantic landmarks (<nav>, <main>, <aside>, <article>, <section>). Screen reader users rely on landmarks to jump directly to content. Without them, they must Tab through every element from top to bottom.",
    wcag: "1.3.1 Info and Relationships / 2.4.1 Bypass Blocks",
    category: "Screen Reader",
    selectors: [".navbar", ".dash-wrapper", ".main-col", ".sidebar"]
  },
  {
    num: 9,
    title: "No Skip Navigation Link",
    desc: "There is no 'Skip to main content' link at the top of the page. Keyboard users must Tab through the entire navigation bar on every page before reaching the main content — potentially dozens of keystrokes.",
    wcag: "2.4.1 Bypass Blocks",
    category: "Motor Disability / Screen Reader",
    selectors: [".navbar"]
  },
  {
    num: 10,
    title: "Tiny Click Targets",
    desc: "Navigation links and quick-links use padding of 1–2px, producing click/tap targets well below the WCAG 2.5.8 minimum of 24×24 CSS pixels (recommended: 44×44px). Users with motor impairments or tremors cannot reliably activate these targets.",
    wcag: "2.5.8 Target Size (Minimum)",
    category: "Motor Disability",
    selectors: [".navbar a", ".quick-link", ".forgot-link"]
  }
];

// ---- Build the panel HTML ----

function buildPanel() {
  const panel = document.createElement('div');
  panel.className = 'audit-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Accessibility Issues Audit Panel');
  panel.id = 'auditPanel';

  panel.innerHTML = `
    <div class="audit-header">
      <div>
        <h2>⚠️ Accessibility Issues Found</h2>
        <p>${issues.length} issues identified on this page</p>
      </div>
      <button class="close-btn" id="closePanel" aria-label="Close audit panel">✕</button>
    </div>
    <div class="panel-body">
      <button class="clear-btn" id="clearHighlights">Clear all highlights</button>
      ${issues.map(i => `
        <div class="audit-item" data-num="${i.num}" tabindex="0" role="button"
             aria-label="Issue ${i.num}: ${i.title}">
          <div class="audit-item-top">
            <div class="badge">${i.num}</div>
            <div>
              <div class="item-title">${i.title}</div>
              <div class="item-desc">${i.desc}</div>
              <div class="item-meta">
                <span class="wcag-tag">WCAG ${i.wcag}</span>
                <span class="cat-tag">${i.category}</span>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  document.body.appendChild(panel);
}

function buildTriggerButton() {
  const btn = document.createElement('button');
  btn.className = 'audit-btn';
  btn.id = 'auditToggle';
  btn.textContent = '⚠️ Accessibility Audit';
  document.body.appendChild(btn);
}

function clearHighlights() {
  document.querySelectorAll('.a11y-highlight').forEach(el => {
    el.classList.remove('a11y-highlight');
  });
  document.querySelectorAll('.audit-item').forEach(el => {
    el.classList.remove('active');
  });
}

function highlightIssue(issueNum) {
  clearHighlights();
  const issue = issues.find(i => i.num === issueNum);
  if (!issue) return;

  let firstEl = null;
  issue.selectors.forEach(sel => {
    try {
      document.querySelectorAll(sel).forEach(el => {
        el.classList.add('a11y-highlight');
        if (!firstEl) firstEl = el;
      });
    } catch (e) { /* ignore invalid selectors */ }
  });

  if (firstEl) {
    firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const item = document.querySelector(`.audit-item[data-num="${issueNum}"]`);
  if (item) item.classList.add('active');
}

// ---- Wire up events ----

document.addEventListener('DOMContentLoaded', () => {
  buildPanel();
  buildTriggerButton();

  const panel  = document.getElementById('auditPanel');
  const toggle = document.getElementById('auditToggle');
  const close  = document.getElementById('closePanel');
  const clear  = document.getElementById('clearHighlights');

  toggle.addEventListener('click', () => {
    panel.classList.toggle('open');
    toggle.textContent = panel.classList.contains('open')
      ? '✕ Close Audit'
      : '⚠️ Accessibility Audit';
  });

  close.addEventListener('click', () => {
    panel.classList.remove('open');
    toggle.textContent = '⚠️ Accessibility Audit';
    toggle.focus();
  });

  clear.addEventListener('click', clearHighlights);

  document.querySelectorAll('.audit-item').forEach(item => {
    item.addEventListener('click', () => {
      const num = parseInt(item.dataset.num, 10);
      highlightIssue(num);
    });
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const num = parseInt(item.dataset.num, 10);
        highlightIssue(num);
      }
    });
  });
});
