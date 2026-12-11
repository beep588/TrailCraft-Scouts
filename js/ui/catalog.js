/* Screen 3: Badge Catalog (Instant Search + Track, Tier & Difficulty Filters) */
(function (TC) {
  const filters = {
    track: 'all',
    tier: 'all', // 'all' | 'unearned' | 'bronze' | 'silver' | 'gold' | 'core'
    difficulty: 'all' // 'all' | 'quick' | 'weekend'
  };

  TC.ui.renderCatalog = function (root) {
    const store = TC.engine.store;
    const query = (TC.app.searchQuery || '').trim().toLowerCase();

    const filtered = TC.data.BADGES.filter((badge) => {
      const track = TC.data.getTrackById(badge.trackId);
      const bp = store.getBadgeProgress(badge.id);

      if (filters.track !== 'all' && badge.trackId !== filters.track) return false;
      if (filters.difficulty !== 'all' && badge.difficulty !== filters.difficulty) return false;

      if (filters.tier === 'unearned' && (bp.earnedTiers.bronze || bp.earnedTiers.silver || bp.earnedTiers.gold)) return false;
      if (filters.tier === 'bronze' && !bp.earnedTiers.bronze) return false;
      if (filters.tier === 'silver' && !bp.earnedTiers.silver) return false;
      if (filters.tier === 'gold' && !bp.earnedTiers.gold) return false;
      if (filters.tier === 'core' && !badge.isCore) return false;

      if (query) {
        const hay = `${badge.name} ${track.name} ${badge.tags.join(' ')} ${badge.fieldGuide.summary}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Merit Badge Catalog</h1>
          <p class="page-subtitle">32 adventure badges across 8 tracks &middot; 96 earnable Bronze, Silver &amp; Gold patches. Every task has Outdoor &amp; Indoor/Urban paths.</p>
        </div>
        <span class="pill">${filtered.length} of ${TC.data.BADGES.length} badges shown</span>
      </div>

      <!-- Track Filter Chips -->
      <div class="filter-bar">
        <button type="button" class="chip ${filters.track === 'all' ? 'active' : ''}" data-track="all">All Tracks</button>
        ${TC.data.TRACKS.map(
          (t) => `<button type="button" class="chip ${filters.track === t.id ? 'active' : ''}" data-track="${t.id}">${t.shortName}</button>`
        ).join('')}
      </div>

      <!-- Secondary Filters: Tier & Difficulty -->
      <div class="filter-bar" style="margin-top:-6px;">
        <select id="cat-tier-filter" class="select-input" style="width:auto; padding:6px 12px; font-size:0.84rem;">
          <option value="all" ${filters.tier === 'all' ? 'selected' : ''}>Any Tier Status</option>
          <option value="core" ${filters.tier === 'core' ? 'selected' : ''}>Core Rank Badges Only</option>
          <option value="unearned" ${filters.tier === 'unearned' ? 'selected' : ''}>Not Yet Earned</option>
          <option value="bronze" ${filters.tier === 'bronze' ? 'selected' : ''}>Bronze Earned</option>
          <option value="silver" ${filters.tier === 'silver' ? 'selected' : ''}>Silver Earned</option>
          <option value="gold" ${filters.tier === 'gold' ? 'selected' : ''}>Gold Earned</option>
        </select>

        <select id="cat-diff-filter" class="select-input" style="width:auto; padding:6px 12px; font-size:0.84rem;">
          <option value="all" ${filters.difficulty === 'all' ? 'selected' : ''}>Quick &amp; Weekend</option>
          <option value="quick" ${filters.difficulty === 'quick' ? 'selected' : ''}>Quick Adventure</option>
          <option value="weekend" ${filters.difficulty === 'weekend' ? 'selected' : ''}>Weekend Project</option>
        </select>

        ${
          query || filters.track !== 'all' || filters.tier !== 'all' || filters.difficulty !== 'all'
            ? '<button type="button" class="btn btn-ghost btn-sm" id="cat-reset-filters">Reset Filters</button>'
            : ''
        }
      </div>

      ${
        filtered.length === 0
          ? `<div class="card" style="text-align:center; padding:34px;">
              <h3 class="card-title">No badges match that search</h3>
              <p style="color:var(--ink-secondary);">Try clearing your search or switching tracks.</p>
            </div>`
          : `<div class="catalog-grid">
              ${filtered
                .map((badge) => {
                  const track = TC.data.getTrackById(badge.trackId);
                  const bp = store.getBadgeProgress(badge.id);
                  const highest = store.getHighestEarnedTier(badge.id);
                  return `
                    <article class="badge-card" data-open-badge="${badge.id}" tabindex="0" role="button">
                      <div class="badge-card-top">
                        <div class="badge-card-patch">
                          ${TC.svg.renderPatch(badge, highest || 'locked', 72)}
                        </div>
                        <div style="min-width:0;">
                          <h3 class="badge-card-title">${TC.utils.escapeHtml(badge.name)}</h3>
                          <div class="badge-card-track">${track.name}</div>
                          <div class="tier-pips">
                            <span class="tier-pip ${bp.earnedTiers.bronze ? 'earned-bronze' : ''}">Bronze</span>
                            <span class="tier-pip ${bp.earnedTiers.silver ? 'earned-silver' : ''}">Silver</span>
                            <span class="tier-pip ${bp.earnedTiers.gold ? 'earned-gold' : ''}">Gold</span>
                          </div>
                        </div>
                      </div>
                      <p style="margin:0; font-size:0.83rem; color:var(--ink-secondary);">${TC.utils.escapeHtml(badge.fieldGuide.summary)}</p>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-top:auto; flex-wrap:wrap;">
                        <div style="display:flex; gap:5px; flex-wrap:wrap;">
                          ${badge.isCore ? '<span class="pill pill-core">Core</span>' : ''}
                          <span class="pill">${badge.difficulty === 'quick' ? 'Quick' : 'Weekend'}</span>
                        </div>
                        <span style="font-size:0.75rem; color:var(--ink-muted); font-family:var(--font-mono);">${badge.tags.slice(0, 2).join(' ')}</span>
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </div>`
      }
    `;

    root.querySelectorAll('[data-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.track = btn.dataset.track;
        TC.ui.renderCatalog(root);
      });
    });

    root.querySelector('#cat-tier-filter').addEventListener('change', (e) => {
      filters.tier = e.target.value;
      TC.ui.renderCatalog(root);
    });

    root.querySelector('#cat-diff-filter').addEventListener('change', (e) => {
      filters.difficulty = e.target.value;
      TC.ui.renderCatalog(root);
    });

    const resetBtn = root.querySelector('#cat-reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        filters.track = 'all';
        filters.tier = 'all';
        filters.difficulty = 'all';
        TC.app.clearSearch();
        TC.ui.renderCatalog(root);
      });
    }

    root.querySelectorAll('[data-open-badge]').forEach((card) => {
      card.addEventListener('click', () => TC.ui.openBadgeModal(card.dataset.openBadge));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          TC.ui.openBadgeModal(card.dataset.openBadge);
        }
      });
    });
  };
})(window.TrailCraft);
