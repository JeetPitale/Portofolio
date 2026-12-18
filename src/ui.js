import { CARDS_DATA } from './data.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPanelHtml(card) {
  const p = card.panel;

  if (card.id === 'home') {
    return `
      <h2>${escapeHtml(p.headline)}</h2>
      <div class="panel-subhead">${escapeHtml(p.subhead)}</div>
      <p class="panel-lead">${escapeHtml(p.lead)}</p>
      <div class="panel-terminal">
        ${p.terminal
          .map(
            (row) =>
              `<div><span class="cmd">${escapeHtml(row.cmd)}</span></div><div>${escapeHtml(row.out)}</div>`
          )
          .join('')}
      </div>
      <div class="panel-telemetry">
        ${p.telemetry
          .map(
            (item) =>
              `<div class="telemetry-box"><small>${escapeHtml(item.label)}</small><strong ${
                item.id ? `id="${escapeHtml(item.id)}"` : ''
              }>${escapeHtml(item.value)}</strong></div>`
          )
          .join('')}
      </div>
      <div class="action-row">
        ${p.quickJump
          .map(
            (btn, i) =>
              `<button class="action-btn ${i > 0 ? 'ghost' : ''}" data-jump-card="${escapeHtml(
                btn.targetId
              )}">${escapeHtml(btn.label)} →</button>`
          )
          .join('')}
      </div>
    `;
  }

  if (card.id === 'about') {
    return `
      <h2>${escapeHtml(p.headline)}</h2>
      <div class="panel-subhead">${escapeHtml(card.subtitle)}</div>
      ${p.paragraphs.map((para) => `<p class="panel-lead">${escapeHtml(para)}</p>`).join('')}
      ${
        p.interests
          ? `<div class="chips-wrap" style="margin-bottom:18px">${p.interests
              .map((item) => `<span class="chip">${escapeHtml(item)}</span>`)
              .join('')}</div>`
          : ''
      }
      ${
        p.highlights
          ? `<div class="skill-group" style="margin-bottom:18px">
              <div class="tag">Key Highlights</div>
              <ul class="highlights-list">
                ${p.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>`
          : ''
      }
      <div class="stats-grid">
        ${p.stats
          .map(
            (st) =>
              `<div class="stat-card"><b>${escapeHtml(st.value)}</b><span>${escapeHtml(st.label)}</span></div>`
          )
          .join('')}
      </div>
    `;
  }

  if (card.id === 'skills') {
    return `
      <h2>${escapeHtml(p.headline)}</h2>
      <div class="panel-subhead">${escapeHtml(card.subtitle)}</div>
      <div class="skills-columns">
        ${p.groups
          .map(
            (grp) => `
          <div class="skill-group">
            <div class="tag">${escapeHtml(grp.tag)}</div>
            <h3>${escapeHtml(grp.title)}</h3>
            ${grp.bars
              .map(
                (bar) => `
              <div class="skill-row">
                <div class="skill-meta"><span>${escapeHtml(bar.name)}</span><span>${bar.pct}%</span></div>
                <div class="skill-track"><div class="skill-fill" data-width="${bar.pct}"></div></div>
              </div>`
              )
              .join('')}
          </div>`
          )
          .join('')}
      </div>
      <div class="skill-group">
        <div class="tag">Toolkit</div>
        <h3>Tools &amp; Languages</h3>
        <div class="chips-wrap">
          ${p.toolkit.map((tool) => `<span class="chip">${escapeHtml(tool)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  if (card.id === 'projects') {
    return `
      <h2>${escapeHtml(p.headline)}</h2>
      <div class="panel-subhead">${escapeHtml(card.subtitle)}</div>
      <div class="cards-list">
        ${p.items
          .map(
            (proj) => `
          <article class="sub-card">
            <div class="tag">${escapeHtml(proj.tag)}</div>
            <h3>${escapeHtml(proj.title)}</h3>
            <p>${escapeHtml(proj.description)}</p>
            <div class="chips-wrap" style="margin-bottom:${proj.github || proj.demo ? '12px' : '0'}">
              ${proj.chips.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join('')}
            </div>
            ${
              proj.github || proj.demo
                ? `<div class="action-row">
                    ${
                      proj.demo
                        ? `<a class="action-btn" href="${escapeHtml(proj.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
                        : ''
                    }
                    ${
                      proj.github
                        ? `<a class="action-btn ghost" href="${escapeHtml(proj.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
                        : ''
                    }
                  </div>`
                : ''
            }
          </article>`
          )
          .join('')}
      </div>
      ${
        p.moreRepos
          ? `<div class="skill-group" style="margin-top:20px">
              <div class="tag">GitHub Archive</div>
              <h3>More Projects &amp; Deployments</h3>
              <div class="repo-grid">
                ${p.moreRepos
                  .map(
                    (r) => `
                  <article class="repo-item">
                    <div class="repo-top">
                      <strong>${escapeHtml(r.name)}</strong>
                      <span>${escapeHtml(r.lang)}</span>
                    </div>
                    <p>${escapeHtml(r.desc)}</p>
                    <div class="repo-links">
                      ${
                        r.demo
                          ? `<a href="${escapeHtml(r.demo)}" target="_blank" rel="noopener noreferrer">Live ↗</a>`
                          : ''
                      }
                      <a href="${escapeHtml(r.github)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
                    </div>
                  </article>`
                  )
                  .join('')}
              </div>
              ${
                p.githubAllUrl
                  ? `<div class="action-row" style="margin-top:16px">
                      <a class="action-btn" href="${escapeHtml(p.githubAllUrl)}" target="_blank" rel="noopener noreferrer">Browse All 58 Repositories on GitHub ↗</a>
                    </div>`
                  : ''
              }
            </div>`
          : ''
      }
    `;
  }

  if (card.id === 'certs') {
    return `
      <h2>${escapeHtml(p.headline)}</h2>
      <div class="panel-subhead">${escapeHtml(card.subtitle)}</div>
      <div class="cards-list" style="margin-bottom:${p.services ? '18px' : '0'}">
        ${p.certs
          .map(
            (cert) => `
          <article class="sub-card">
            <div class="tag">${escapeHtml(cert.code)}</div>
            <h3>${escapeHtml(cert.title)}</h3>
            <p>${escapeHtml(cert.detail)}</p>
          </article>`
          )
          .join('')}
      </div>
      ${
        p.services
          ? `<div class="skill-group">
              <div class="tag">Freelance Services</div>
              <h3>Available Offerings</h3>
              <div class="cards-list">
                ${p.services
                  .map(
                    (svc) => `
                  <article class="sub-card">
                    <div class="tag">${escapeHtml(svc.price)}</div>
                    <h3>${escapeHtml(svc.title)}</h3>
                    <p style="margin-bottom:0">${escapeHtml(svc.detail)}</p>
                  </article>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
    `;
  }

  if (card.id === 'experience') {
    return `
      <h2>${escapeHtml(p.headline)}</h2>
      <div class="panel-subhead">${escapeHtml(card.subtitle)}</div>
      <div class="timeline-list">
        ${p.timeline
          .map(
            (item) => `
          <div class="tl-entry">
            <small>${escapeHtml(item.period)}</small>
            <h3>${escapeHtml(item.role)}</h3>
            <p>${escapeHtml(item.summary)}</p>
          </div>`
          )
          .join('')}
      </div>
      ${
        p.education
          ? `<div class="skill-group" style="margin-top:22px">
              <div class="tag">Education</div>
              <h3>Academic Background</h3>
              <div class="timeline-list">
                ${p.education
                  .map(
                    (edu) => `
                  <div class="tl-entry">
                    <small>${escapeHtml(edu.period)}</small>
                    <h3>${escapeHtml(edu.degree)}</h3>
                    <p style="margin-bottom:4px;font-weight:600">${escapeHtml(edu.institute)}</p>
                    <p>${escapeHtml(edu.detail)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
    `;
  }

  if (card.id === 'contact') {
    return `
      <h2>${escapeHtml(p.headline)}</h2>
      <div class="panel-subhead">${escapeHtml(card.subtitle)}</div>
      <p class="panel-lead">${escapeHtml(p.lead)}</p>
      <form class="contact-form" id="contact-form">
        <input type="text" name="name" placeholder="Your name" required autocomplete="name">
        <input type="email" name="email" placeholder="Your email" required autocomplete="email">
        <textarea name="message" rows="4" placeholder="Your message" required></textarea>
        <div>
          <button class="action-btn" type="submit" id="contact-submit">Send Message</button>
        </div>
      </form>
      <div class="action-row">
        ${p.socials
          .map(
            (s) =>
              `<a class="action-btn ghost" href="${escapeHtml(s.href)}" ${
                s.external ? 'target="_blank" rel="noopener noreferrer"' : ''
              }>${escapeHtml(s.label)}</a>`
          )
          .join('')}
      </div>
    `;
  }

  return '';
}

export function createUIController({
  initialReducedMotion,
  onToggleMotion,
  onSelectCardId,
  onClosePanel,
  onHoverFromIndex,
  onToggle2DMode,
}) {
  const hoverTab = document.getElementById('hover-tab');
  const hoverCat = document.getElementById('hover-tab-cat');
  const hoverTitle = document.getElementById('hover-tab-title');
  const hoverDesc = document.getElementById('hover-tab-desc');
  const hoverHighlights = document.getElementById('hover-tab-highlights');
  const hoverCta = document.getElementById('hover-tab-cta');

  const backdrop = document.getElementById('panel-backdrop');
  const panel = document.getElementById('detail-panel');
  const panelEyebrow = document.getElementById('panel-eyebrow');
  const panelBody = document.getElementById('panel-body');
  const panelClose = document.getElementById('panel-close');

  const motionBtn = document.getElementById('motion-toggle');
  const motionLabel = document.getElementById('motion-label');
  const indexBtn = document.getElementById('index-toggle');
  const indexMenu = document.getElementById('index-menu');
  const modeBtn = document.getElementById('mode-toggle');
  const modeLabel = document.getElementById('mode-label');

  const fallbackStage = document.getElementById('fallback-stage');
  const fallbackCards = document.getElementById('fallback-cards');
  const fallbackNotice = document.getElementById('fallback-notice');
  const return3dBtn = document.getElementById('return-3d-btn');

  let activeHoverCardId = null;
  let isPanelOpen = false;

  // Populate year in footer
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Populate quick-jump index menu & 2D fallback cards
  indexMenu.innerHTML = CARDS_DATA.map(
    (c, idx) =>
      `<button class="index-item" data-index-id="${escapeHtml(c.id)}"><span>0${
        idx + 1
      } · ${escapeHtml(c.title)}</span><span>${escapeHtml(c.category.split('·')[0])}</span></button>`
  ).join('');

  fallbackCards.innerHTML = CARDS_DATA.map(
    (c, idx) =>
      `<button class="fallback-card" data-fallback-id="${escapeHtml(c.id)}">
        <small>0${idx + 1} // ${escapeHtml(c.category)}</small>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.shortDesc)}</p>
      </button>`
  ).join('');

  function syncMotionLabel(reduced) {
    document.documentElement.dataset.reducedMotion = reduced ? 'true' : 'false';
    motionLabel.textContent = reduced ? 'Motion: Calm' : 'Motion: Full';
  }
  syncMotionLabel(initialReducedMotion);

  motionBtn.addEventListener('click', () => {
    const nextReduced = onToggleMotion();
    syncMotionLabel(nextReduced);
  });

  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      const is2D = onToggle2DMode();
      modeLabel.textContent = is2D ? '3D View' : '2D View';
    });
  }

  if (return3dBtn) {
    return3dBtn.addEventListener('click', () => {
      const is2D = onToggle2DMode(false);
      if (modeLabel) modeLabel.textContent = is2D ? '3D View' : '2D View';
    });
  }

  indexBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = indexMenu.classList.toggle('open');
    indexBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!indexMenu.contains(e.target) && e.target !== indexBtn) {
      indexMenu.classList.remove('open');
      indexBtn.setAttribute('aria-expanded', 'false');
    }
  });

  indexMenu.querySelectorAll('[data-index-id]').forEach((btn) => {
    btn.addEventListener('mouseenter', () => onHoverFromIndex?.(btn.dataset.indexId));
    btn.addEventListener('mouseleave', () => onHoverFromIndex?.(null));
    btn.addEventListener('click', () => {
      indexMenu.classList.remove('open');
      indexBtn.setAttribute('aria-expanded', 'false');
      onSelectCardId(btn.dataset.indexId);
    });
  });

  fallbackCards.querySelectorAll('[data-fallback-id]').forEach((btn) => {
    btn.addEventListener('click', () => openPanel(CARDS_DATA.find((c) => c.id === btn.dataset.fallbackId)));
  });

  hoverTab.addEventListener('click', () => {
    if (activeHoverCardId) {
      const targetId = activeHoverCardId;
      hoverTab.classList.add('plucking');
      setTimeout(() => {
        hoverTab.classList.remove('plucking');
      }, 240);
      onSelectCardId(targetId);
    }
  });

  function updateHoverTab(hoverInfo) {
    if (!hoverInfo || isPanelOpen) {
      activeHoverCardId = null;
      hoverTab.classList.remove('visible');
      return;
    }

    const { card, pos, isTouch } = hoverInfo;
    if (activeHoverCardId !== card.id) {
      activeHoverCardId = card.id;
      hoverCat.textContent = card.category;
      hoverTitle.textContent = card.title;
      hoverDesc.textContent = card.shortDesc;
      if (hoverHighlights) {
        hoverHighlights.innerHTML = card.previewLines
          .map((line) => `<li>${escapeHtml(line)}</li>`)
          .join('');
      }
      hoverCta.textContent = isTouch ? `Tap to Pluck · ${card.actionLabel} →` : `${card.actionLabel} →`;
    }

    const w = Math.max(216, Math.round((pos.width || 240) + 14));
    const h = Math.max(264, Math.round((pos.height || 295) + 14));
    const pad = 12;
    const clampedX = Math.max(w / 2 + pad, Math.min(window.innerWidth - w / 2 - pad, pos.x));
    const clampedY = Math.max(h / 2 + 64, Math.min(window.innerHeight - h / 2 - 44, pos.y));
    const tilt = pos.tiltDeg ? pos.tiltDeg.toFixed(2) : '0';

    hoverTab.style.width = `${w}px`;
    hoverTab.style.minHeight = `${h}px`;
    hoverTab.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
    hoverTab.classList.add('visible');
  }

  function openPanel(card) {
    if (!card) return;
    isPanelOpen = true;
    hoverTab.classList.remove('visible');

    panelEyebrow.textContent = card.panel.eyebrow;
    panelBody.innerHTML = buildPanelHtml(card);

    backdrop.classList.add('open');
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    panelClose.focus();

    // Animate skill bars on open
    requestAnimationFrame(() => {
      panelBody.querySelectorAll('.skill-fill[data-width]').forEach((el) => {
        el.style.width = `${el.dataset.width}%`;
      });
    });

    // Quick-jump buttons inside Home terminal panel
    panelBody.querySelectorAll('[data-jump-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.jumpCard;
        closePanel(false);
        setTimeout(() => onSelectCardId(targetId), 180);
      });
    });

    // Contact form submission preservation
    const form = panelBody.querySelector('#contact-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('#contact-submit');
        submitBtn.textContent = 'Message sent ✓';
        submitBtn.disabled = true;
        setTimeout(() => {
          form.reset();
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
        }, 2600);
      });
    }
  }

  function closePanel(notifyScene = true) {
    if (!isPanelOpen) return;
    isPanelOpen = false;
    backdrop.classList.remove('open');
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    if (notifyScene) onClosePanel();
  }

  panelClose.addEventListener('click', () => closePanel(true));
  backdrop.addEventListener('click', () => closePanel(true));

  // Keyboard navigation: Escape closes, Tab cycles when stage is active
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isPanelOpen) {
      closePanel(true);
    }
  });

  function showFallback(reason, canReturnTo3D = true) {
    fallbackStage.classList.add('active');
    if (fallbackNotice && reason) {
      fallbackNotice.textContent = reason;
    }
    if (return3dBtn) {
      return3dBtn.style.display = canReturnTo3D ? 'inline-flex' : 'none';
    }
    if (modeLabel) {
      modeLabel.textContent = '3D View';
    }
  }

  function hideFallback() {
    fallbackStage.classList.remove('active');
    if (modeLabel) {
      modeLabel.textContent = '2D View';
    }
  }

  return {
    updateHoverTab,
    openPanel,
    closePanel,
    showFallback,
    hideFallback,
    syncMotionLabel,
  };
}
