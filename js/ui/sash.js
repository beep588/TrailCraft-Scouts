/* Screen 2: My Badges / Virtual Sash (Earned in Full Color, Unearned Clearly Grayed Out) */
(function (TC) {
  let sashFilter = 'overview'; // 'overview' (32 badges) | 'all' (96 slots) | 'earned' | 'bronze' | 'silver' | 'gold'
  let trackFilter = 'all';

  TC.ui.renderSash = function (root) {
    const store = TC.engine.store;
    const stats = store.getStats();

    const badgesEarnedCount = TC.data.BADGES.filter((b) => Boolean(store.getHighestEarnedTier(b.id))).length;

    const slots = [];
    if (sashFilter === 'overview') {
      TC.data.BADGES.forEach((badge) => {
        if (trackFilter !== 'all' && badge.trackId !== trackFilter) return;
        const highest = store.getHighestEarnedTier(badge.id);
        slots.push({
          badge,
          tierKey: highest || 'bronze',
          displayTier: highest || 'locked',
          earned: Boolean(highest),
          label: highest ? highest : 'Not Earned'
        });
      });
    } else {
      TC.data.BADGES.forEach((badge) => {
        if (trackFilter !== 'all' && badge.trackId !== trackFilter) return;
        const bp = store.getBadgeProgress(badge.id);
        ['bronze', 'silver', 'gold'].forEach((tierKey) => {
          const earned = Boolean(bp.earnedTiers[tierKey]);
          if (sashFilter === 'earned' && !earned) return;
          if (['bronze', 'silver', 'gold'].includes(sashFilter) && tierKey !== sashFilter) return;
          slots.push({
            badge,
            tierKey,
            displayTier: earned ? tierKey : 'locked',
            earned,
            label: earned ? tierKey : `${tierKey} (locked)`
          });
        });
      });
    }

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">My Badges (Virtual Sash)</h1>
          <p class="page-subtitle">Badges you've earned shine in full color; grayed-out badges are waiting for you to complete their activities! (${badgesEarnedCount}/32 badges &middot; ${stats.totalPatches}/96 tiered patches)</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="sash-to-catalog">Find a Badge to Earn</button>
      </div>

      <div class="filter-bar">
        ${[
          { id: 'overview', label: `All 32 Badges (${badgesEarnedCount}/32)` },
          { id: 'all', label: `All 96 Tier Patches (${stats.totalPatches}/96)` },
          { id: 'earned', label: `Earned Only (${stats.totalPatches})` },
          { id: 'bronze', label: 'Bronze' },
          { id: 'silver', label: 'Silver' },
          { id: 'gold', label: 'Gold' }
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
            <div style="font-family:var(--font-display); font-size:1.25rem; font-weight:700;">${TC.utils.escapeHtml(store.state.scout.username || 'Scout')}'s Badge Sash</div>
            <div style="font-size:0.82rem; opacity:0.85;">Rank: ${stats.currentRank.name} &middot; Tap any grayed-out badge to complete its activities and unlock it in full color!</div>
          </div>
          <span class="pill" style="background:rgba(255,255,255,0.16); color:#F5F0E6; border-color:rgba(255,255,255,0.3);">${slots.length} Shown</span>
        </div>

        ${
          slots.length === 0
            ? `<div style="text-align:center; padding:36px 12px; opacity:0.88;">No earned badges in this filter yet. Switch to "All 32 Badges" and tap any grayed-out badge to start earning it!</div>`
            : `<div class="sash-grid">
                ${slots
                  .map(
                    (s) => `
                  <button type="button" class="sash-slot" data-open-badge="${s.badge.id}" data-open-tier="${s.tierKey}" style="${s.earned ? 'background:rgba(240,180,41,0.16); border-color:rgba(240,180,41,0.55);' : ''}">
                    ${TC.svg.renderPatch(s.badge, s.displayTier, 80)}
                    <span class="sash-slot-name" style="${s.earned ? '' : 'opacity:0.65;'}">${TC.utils.escapeHtml(s.badge.name)}</span>
                    <span class="sash-slot-tier" style="${s.earned ? 'color:#F6D365; font-weight:800;' : 'opacity:0.55;'}">${s.label}${s.earned ? ' &#10003;' : ''}</span>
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
