/* "I'm Bored!" Random Challenge Spinner Modal (40 Challenges + Quick Filter) */
(function (TC) {
  let lastChallengeId = null;

  const FILTER_MODES = [
    { id: 'all', label: 'Any Challenge' },
    { id: 'quick', label: '5-Min Quick' },
    { id: 'stem', label: 'STEM & Aviation' },
    { id: 'camp', label: 'Camp & Nature' },
    { id: 'active', label: 'Active & Kitchen' }
  ];

  function getFilteredPool(mode) {
    const list = TC.data.BORED_CHALLENGES || [];
    if (mode === 'quick') return list.filter((c) => c.time === '5 min');
    if (mode === 'stem') return list.filter((c) => c.category === 'STEM & Maker' || c.category === 'Aviation & Space');
    if (mode === 'camp') return list.filter((c) => c.category === 'Camp & Trail' || c.category === 'Wildlife & Nature' || c.category === 'Fishing & Water');
    if (mode === 'active') return list.filter((c) => c.category === 'Fitness & Grit' || c.category === 'Camp Kitchen' || c.category === 'Life Skills & Service');
    return list;
  }

  function pickRandomChallenge(mode) {
    const pool = getFilteredPool(mode);
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    let choice = pool[Math.floor(Math.random() * pool.length)];
    let tries = 0;
    while (choice.id === lastChallengeId && tries < 8) {
      choice = pool[Math.floor(Math.random() * pool.length)];
      tries += 1;
    }
    lastChallengeId = choice.id;
    return choice;
  }

  TC.ui.openBoredModal = function () {
    const backdrop = document.getElementById('modal-backdrop');
    const container = document.getElementById('modal-container');
    const store = TC.engine.store;
    let activeMode = 'all';
    let current = pickRandomChallenge(activeMode);
    let completed = false;

    function close() {
      backdrop.classList.add('hidden');
      backdrop.setAttribute('aria-hidden', 'true');
      TC.app.syncChrome();
      TC.app.renderCurrentView();
    }

    function render() {
      if (!current) return;
      const totalCount = (TC.data.BORED_CHALLENGES || []).length;
      const poolCount = getFilteredPool(activeMode).length;
      const relatedBadge = current.badgeId ? TC.data.getBadgeById(current.badgeId) : null;

      container.innerHTML = `
        <button type="button" class="modal-close" id="bored-close" aria-label="Close modal">&times;</button>

        <div style="padding-right:34px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <span class="pill pill-core">&#9889; I'm Bored! Spinner (${totalCount} Challenges)</span>
            <span class="pill">${TC.utils.escapeHtml(current.category)}</span>
            <span class="pill">${TC.utils.escapeHtml(current.time)}</span>
            <span class="pill pill-success">+${current.xp} XP</span>
          </div>

          <div class="filter-bar" style="margin-bottom:14px;">
            ${FILTER_MODES.map(
              (m) => `<button type="button" class="chip ${activeMode === m.id ? 'active' : ''}" data-bored-mode="${m.id}">${m.label}</button>`
            ).join('')}
          </div>

          <h2 style="margin:0 0 6px; font-family:var(--font-display); font-size:1.55rem;">
            ${TC.utils.escapeHtml(current.title)}
          </h2>
          <p style="margin:0 0 14px; font-size:0.88rem; color:var(--ink-secondary);">
            Pick either path below—works outdoors or indoors! Completing it logs <strong>${TC.utils.escapeHtml(current.tag)}</strong> in your Field Logbook automatically.
          </p>
        </div>

        <div class="task-paths" style="padding-left:0; margin-bottom:16px;">
          <div class="path-box path-outdoor" style="padding:12px;">
            <span class="path-label">Outdoor Path</span>
            <div style="font-size:0.88rem; margin-top:4px;">${TC.utils.escapeHtml(current.outdoor)}</div>
          </div>
          <div class="path-box path-indoor" style="padding:12px;">
            <span class="path-label">Indoor / Urban Path</span>
            <div style="font-size:0.88rem; margin-top:4px;">${TC.utils.escapeHtml(current.indoor)}</div>
          </div>
        </div>

        ${
          relatedBadge
            ? `<div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:12px; background:var(--bg-canvas); border:1px dashed var(--border-stitch); margin-bottom:16px; flex-wrap:wrap;">
                <div style="display:flex; align-items:center; gap:10px;">
                  ${TC.svg.renderPatch(relatedBadge, store.getHighestEarnedTier(relatedBadge.id) || 'bronze', 44)}
                  <div>
                    <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700; text-transform:uppercase;">Related Merit Badge</div>
                    <div style="font-weight:700; font-size:0.92rem;">${TC.utils.escapeHtml(relatedBadge.name)}</div>
                  </div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" id="bored-open-badge">Open Badge &rarr;</button>
              </div>`
            : ''
        }

        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary" id="bored-spin-again">
            &#8635; Spin Another (${poolCount} in pool)
          </button>

          ${
            completed
              ? `<span class="pill pill-success" style="padding:8px 14px; font-size:0.86rem;">&#10003; Challenge Complete! (+${current.xp} XP Logged)</span>`
              : `<button type="button" class="btn btn-amber" id="bored-complete-btn">
                  &#10003; I Did It! (+${current.xp} XP)
                </button>`
          }
        </div>
      `;

      container.querySelector('#bored-close').addEventListener('click', close);

      container.querySelectorAll('[data-bored-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeMode = btn.dataset.boredMode;
          current = pickRandomChallenge(activeMode);
          completed = false;
          render();
        });
      });

      container.querySelector('#bored-spin-again').addEventListener('click', () => {
        current = pickRandomChallenge(activeMode);
        completed = false;
        render();
      });

      const completeBtn = container.querySelector('#bored-complete-btn');
      if (completeBtn) {
        completeBtn.addEventListener('click', () => {
          store.completeBoredChallenge(current);
          completed = true;
          TC.app.toast(`Nice job! +${current.xp} XP & logged ${current.tag}`);
          TC.app.syncChrome();
          render();
        });
      }

      const openBadgeBtn = container.querySelector('#bored-open-badge');
      if (openBadgeBtn && relatedBadge) {
        openBadgeBtn.addEventListener('click', () => {
          TC.ui.openBadgeModal(relatedBadge.id);
        });
      }
    }

    backdrop.onclick = (e) => {
      if (e.target === backdrop) close();
    };

    render();
    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
  };
})(window.TrailCraft);
