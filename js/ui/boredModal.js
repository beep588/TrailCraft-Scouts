/* "I'm Bored!" Random Challenge Spinner Modal */
(function (TC) {
  let lastChallengeId = null;

  function pickRandomChallenge() {
    const list = TC.data.BORED_CHALLENGES || [];
    if (!list.length) return null;
    if (list.length === 1) return list[0];
    let choice = list[Math.floor(Math.random() * list.length)];
    let tries = 0;
    while (choice.id === lastChallengeId && tries < 6) {
      choice = list[Math.floor(Math.random() * list.length)];
      tries += 1;
    }
    lastChallengeId = choice.id;
    return choice;
  }

  TC.ui.openBoredModal = function () {
    const backdrop = document.getElementById('modal-backdrop');
    const container = document.getElementById('modal-container');
    const store = TC.engine.store;
    let current = pickRandomChallenge();
    let completed = false;

    function close() {
      backdrop.classList.add('hidden');
      backdrop.setAttribute('aria-hidden', 'true');
      TC.app.syncChrome();
      TC.app.renderCurrentView();
    }

    function render() {
      if (!current) return;
      const relatedBadge = current.badgeId ? TC.data.getBadgeById(current.badgeId) : null;

      container.innerHTML = `
        <button type="button" class="modal-close" id="bored-close" aria-label="Close modal">&times;</button>

        <div style="padding-right:34px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:8px;">
            <span class="pill pill-core">Random Adventure Spinner</span>
            <span class="pill">${TC.utils.escapeHtml(current.category)}</span>
            <span class="pill">${TC.utils.escapeHtml(current.time)}</span>
            <span class="pill pill-success">+${current.xp} XP</span>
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
            &#8635; Spin Another Challenge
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

      container.querySelector('#bored-spin-again').addEventListener('click', () => {
        current = pickRandomChallenge();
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
