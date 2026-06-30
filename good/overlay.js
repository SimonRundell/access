/**
 * overlay.js – Good site fixes panel
 * Lists accessibility improvements and highlights the relevant page elements.
 */

const fixes = [
  {
    num: 1,
    title: "High Colour Contrast",
    desc: "Body text is now #1a1a1a on white — a contrast ratio of ~18.5:1, far exceeding the WCAG AA minimum of 4.5:1. All UI text and interactive elements have been checked and meet the standard.",
    wcag: "1.4.3 Contrast (Minimum) ✓",
    category: "Visual Impairment",
    selectors: ["body", ".site-title", "h1", ".section-title", ".login-wrapper h1", ".form-group label"]
  },
  {
    num: 2,
    title: "Visible Form Labels",
    desc: "Every input now has a visible <label> element positioned above the field. The label is always visible — it does not disappear when the user starts typing. Labels are programmatically linked to inputs via for/id attributes.",
    wcag: "1.3.1 Info and Relationships / 3.3.2 Labels or Instructions ✓",
    category: "Screen Reader / Visual",
    selectors: [".form-group label", ".form-group input", ".form-group"]
  },
  {
    num: 3,
    title: "Descriptive Alt Text on Images",
    desc: "All images now carry meaningful alt text that describes what the image shows. Screen readers will read this aloud, giving users with visual impairments equivalent information to sighted users.",
    wcag: "1.1.1 Non-text Content ✓",
    category: "Visual Impairment",
    selectors: ["img"]
  },
  {
    num: 4,
    title: "Visible Keyboard Focus Indicators",
    desc: "A bold 3px amber outline (outline: 3px solid #fbbf24) appears on every focused element. The global outline: none override has been removed. Keyboard and switch-access users can always see which element is active.",
    wcag: "2.4.7 Focus Visible / 2.4.11 Focus Appearance ✓",
    category: "Motor Disability",
    selectors: [".navbar a", ".login-btn", ".sidebar-link", ".skip-link", "a", "button"]
  },
  {
    num: 5,
    title: "Dyslexia-Friendly Typography",
    desc: "The site now uses Trebuchet MS (a clean sans-serif), 16px base font size, and 1.6 line-height. Decorative cursive fonts have been removed. Generous spacing between lines reduces the visual crowding that makes reading difficult for dyslexic users.",
    wcag: "1.4.8 Visual Presentation / 1.4.12 Text Spacing ✓",
    category: "Dyslexia",
    selectors: ["body", "h1", ".section-title", ".course-card-body h3"]
  },
  {
    num: 6,
    title: "Reduced Cognitive Load",
    desc: "The three-column dense layout has been replaced with a two-column structure (main content + focused sidebar). The auto-scrolling marquee has been replaced with a static, readable announcement bar. Content is grouped into clearly labelled sections.",
    wcag: "1.4.8 Visual Presentation / 2.2.2 Pause Stop Hide ✓",
    category: "Cognitive Load",
    selectors: [".dash-wrapper", ".announce-bar", ".section-title"]
  },
  {
    num: 7,
    title: "Colour + Icon + Text Status Indicators",
    desc: "Status is now conveyed using three channels simultaneously: colour (background tint), an icon (✓ ⚠ ✕), and a text label ('On Track', 'Needs Attention', 'Behind'). Users with colour blindness receive the same information as those who can see colour.",
    wcag: "1.4.1 Use of Colour ✓",
    category: "Visual Impairment / Colour Blindness",
    selectors: [".status-badge", ".urgency", ".dot"]
  },
  {
    num: 8,
    title: "Semantic HTML Structure",
    desc: "The page now uses proper semantic elements: <nav> for navigation, <main> for primary content, <aside> for supplementary content, <article>/<section> for content blocks, and real <h1>–<h3> heading elements. Screen reader users can jump directly to any landmark.",
    wcag: "1.3.1 Info and Relationships / 2.4.1 Bypass Blocks ✓",
    category: "Screen Reader",
    selectors: ["nav", "main", "aside", ".section-title"]
  },
  {
    num: 9,
    title: "Skip Navigation Link",
    desc: "A 'Skip to main content' link is the first focusable element on every page. It is visually hidden until focused (press Tab to reveal it). This lets keyboard users bypass the navigation bar and jump straight to the page content in one keystroke.",
    wcag: "2.4.1 Bypass Blocks ✓",
    category: "Motor Disability / Screen Reader",
    selectors: [".skip-link"]
  },
  {
    num: 10,
    title: "Adequate Click/Touch Targets",
    desc: "All interactive elements now meet the WCAG 2.5.8 minimum of 24×24 CSS pixels, with most reaching the recommended 44×44px. Navigation links, sidebar links, form buttons, and wellbeing buttons all have sufficient padding so that users with motor impairments can activate them reliably.",
    wcag: "2.5.8 Target Size (Minimum) ✓",
    category: "Motor Disability",
    selectors: [".navbar a", ".sidebar-link", ".login-btn", ".wb-btn", ".forgot-link"]
  }
];

function buildPanel() {
  const panel = document.createElement('div');
  panel.className = 'audit-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Accessibility Fixes Audit Panel');
  panel.id = 'auditPanel';

  panel.innerHTML = `
    <div class="audit-header">
      <div>
        <h2>✅ Accessibility Improvements</h2>
        <p>${fixes.length} fixes applied to this page</p>
      </div>
      <button class="close-btn" id="closePanel" aria-label="Close audit panel">✕</button>
    </div>
    <div class="panel-body">
      <button class="clear-btn" id="clearHighlights">Clear all highlights</button>
      ${fixes.map(f => `
        <div class="audit-item" data-num="${f.num}" tabindex="0" role="button"
             aria-label="Fix ${f.num}: ${f.title}">
          <div class="audit-item-top">
            <div class="badge">${f.num}</div>
            <div>
              <div class="item-title">${f.title}</div>
              <div class="item-desc">${f.desc}</div>
              <div class="item-meta">
                <span class="wcag-tag">WCAG ${f.wcag}</span>
                <span class="cat-tag">${f.category}</span>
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
  btn.textContent = '✅ Accessibility Audit';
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

function highlightFix(fixNum) {
  clearHighlights();
  const fix = fixes.find(f => f.num === fixNum);
  if (!fix) return;

  let firstEl = null;
  fix.selectors.forEach(sel => {
    try {
      document.querySelectorAll(sel).forEach(el => {
        /* Don't highlight the audit panel itself */
        if (el.closest('#auditPanel') || el.closest('.audit-btn')) return;
        el.classList.add('a11y-highlight');
        if (!firstEl) firstEl = el;
      });
    } catch (e) { /* ignore invalid selectors */ }
  });

  if (firstEl) {
    firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const item = document.querySelector(`.audit-item[data-num="${fixNum}"]`);
  if (item) item.classList.add('active');
}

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
      : '✅ Accessibility Audit';
  });

  close.addEventListener('click', () => {
    panel.classList.remove('open');
    toggle.textContent = '✅ Accessibility Audit';
    toggle.focus();
  });

  clear.addEventListener('click', clearHighlights);

  document.querySelectorAll('.audit-item').forEach(item => {
    item.addEventListener('click', () => {
      highlightFix(parseInt(item.dataset.num, 10));
    });
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        highlightFix(parseInt(item.dataset.num, 10));
      }
    });
  });
});
