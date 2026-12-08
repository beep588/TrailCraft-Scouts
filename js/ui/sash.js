/* Screen 2: Virtual Sash / Vest Trophy Case (All 96 Earnable Patches) */
(function (TC) {
  let sashFilter = 'all'; // 'all' | 'earned' | 'bronze' | 'silver' | 'gold'
  let trackFilter = 'all';

  TC.ui.renderSash = function (root) {
    const store = TC.engine.store;
    const stats = store.getStats();

    // Build all 96 patch slots (32 badges × 3 tiers)
    const slots = [];
    TC.data.BADGES.forEach((badge) => {
      if (trackFilter !== 'all' && badge.trackId !== trackFilter) return;
      const bp = store.getBadgeProgress(badge.id);
      ['bronze', 'silver', 'gold'].forEach((tierKey) => {
        const earned = Boolean(bp.earnedTiers[tierKey]);
        if (sashFilter === 'earned' && !earned) return;
        if (['bronze', 'silver', 'gold'].includes(sashFilter) && tierKey !== sashFilter) return;
        slots.push({ badge, tierKey, earned });
      });
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Virtual Sash &amp; Vest</h1>
          <p class="page-subtitle">Earned patches shine in full stitched color; locked patches appear as stitched dashed outlines. (${stats.totalPatches} of ${stats.maxPatches} earned)</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="sash-to-catalog">Earn More Patches</button>
      </div>

      <div class="filter-bar">
        ${[
          { id: 'all', label: 'All 96 Slots' },
          { id: 'earned', label: `Earned Only (${stats.totalPatches})` },
          { id: 'bronze', label: 'Bronze Tier' },
          { id: 'silver', label: 'Silver Tier' },
          { id: 'gold', label: 'Gold Tier' }
        ]
          .map((f) => `<button type="button" class="chip ${sashFilter === f.id ? 'active' : ''}" data-sash-filter="${f.id}">${f.label}</button>`)
          .join('')}

        <select id="sash-track-select" class="select-input" style="width:auto; padding:6px 12px; font-size:0.84rem;">
          <option value="all">All 8 Tracks</option>
          ${TC.data.TRACKS.map((t) => `<option value="${t.id}" ${trackFilter === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}
        </select>
      </div>

      <section class="sash-board">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px; padding-bottom:12px; border-bottom:1.5px dashed rgba(245,240,230,0.35);">
          <div>
            <div style="font-family:var(--font-display); font-size:1.2rem; font-weight:700;">${TC.utils.escapeHtml(store.state.scout.username || 'Scout')}'s Merit Sash</div>
            <div style="font-size:0.8rem; opacity:0.82;">Rank: ${stats.currentRank.name} &middot; Click any patch slot to open its Field Guide &amp; Tasks</div>
          </div>
          <span class="pill" style="background:rgba(255,255,255,0.14); color:#F5F0E6; border-color:rgba(255,255,255,0.28);">${slots.length} Slots Shown</span>
        </div>

        ${
          slots.length === 0
            ? `<div style="text-align:center; padding:36px 12px; opacity:0.85;">No patches match this filter yet. Switch to "All 96 Slots" or earn your first patch in the Badge Catalog!</div>`
            : `<div class="sash-grid">
                ${slots
                  .map(
                    (s) => `
                  <button type="button" class="sash-slot" data-open-badge="${s.badge.id}" data-open-tier="${s.tierKey}">
                    ${TC.svg.renderPatch(s.badge, s.earned ? s.tierKey : 'locked', 76)}
                    <span class="sash-slot-name">${TC.utils.escapeHtml(s.badge.name)}</span>
                    <span class="sash-slot-tier">${s.tierKey}${s.earned ? ' &#10003;' : ''}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>`
        }
      </section>
    `;

    root.querySelector('#sash-to-catalog').addEventListener('click', () => TC.app.navigate('catalog'));

    root.querySelectorAll('[data-sash-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sashFilter = btn.dataset.sashFilter;
        TC.ui.renderSash(root);
      });
    });

    root.querySelector('#sash-track-select').addEventListener('change', (e) => {
      trackFilter = e.target.value;
      TC.ui.renderSash(root);
    });

    root.querySelectorAll('[data-open-badge]').forEach((el) => {
      el.addEventListener('click', () => {
        TC.ui.openBadgeModal(el.dataset.openBadge, el.dataset.openTier);
      });
    });
  };
})(window.TrailCraft);
