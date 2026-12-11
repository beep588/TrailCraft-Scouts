/* Screen 1: Basecamp (Home Dashboard) */
(function (TC) {
  TC.ui.renderBasecamp = function (root) {
    const store = TC.engine.store;
    const state = store.state;
    const stats = store.getStats();
    const almostEarned = store.getAlmostEarned();

    const dayIndex = Math.floor(Date.now() / 86400000) % TC.data.DAILY_CHALLENGES.length;
    const daily = TC.data.DAILY_CHALLENGES[dayIndex];
    const todayKey = new Date().toISOString().slice(0, 10);
    const dailyDone = Boolean(state.dailyChallengesDone[todayKey]);
    const goodTurns = state.goodTurns || {};
    const goodTurnDone = Boolean(goodTurns[todayKey]);
    const goodTurnTotal = Object.keys(goodTurns).length;

    const xpPct = stats.nextRank
      ? Math.min(100, Math.round((stats.totalXp / stats.nextRank.minXp) * 100))
      : 100;

    const ageObj = TC.data.AGE_DIVISIONS.find((a) => a.id === state.scout.ageDivision) || TC.data.AGE_DIVISIONS[1];

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Welcome back, ${TC.utils.escapeHtml(state.scout.username || 'Scout')}!</h1>
          <p class="page-subtitle">${ageObj.label} (${ageObj.ages}) &middot; ${stats.currentRank.motto}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-amber btn-sm" id="bc-bored-btn">&#9889; I'm Bored!</button>
          <button type="button" class="btn btn-secondary btn-sm" id="bc-view-cert">View Rank Certificate</button>
          <button type="button" class="btn btn-primary btn-sm" id="bc-log-now">+ Log Field Activity</button>
        </div>
      </div>

      <!-- Hero Rank & XP Card -->
      <section class="hero-rank-card">
        <div>${TC.svg.renderRankEmblem(stats.currentRank, 82, true)}</div>
        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="pill pill-core">Rank ${stats.currentRankIdx + 1} of 6</span>
            <h2 style="margin:0; font-family:var(--font-display); font-size:1.5rem;">${stats.currentRank.name}</h2>
          </div>
          <div style="margin:10px 0 6px; display:flex; justify-content:space-between; font-size:0.84rem; font-weight:700;">
            <span>${stats.totalXp} XP Earned</span>
            <span>${stats.nextRank ? `Next: ${stats.nextRank.name} (${stats.nextRank.minXp} XP, ${stats.nextRank.coreRequired} Core, ${stats.nextRank.totalPatches} Patches)` : 'Top Rank Achieved!'}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${xpPct}%"></div>
          </div>
        </div>
        <div style="text-align:center;">
          <div class="stat-value">${stats.totalPatches}/${stats.maxPatches}</div>
          <div class="stat-label">Patches Earned</div>
        </div>
      </section>

      <!-- Quick Stats Row -->
      <div class="grid-4" style="margin-bottom:20px;">
        <div class="stat-card">
          <span class="stat-value">${stats.totalPatches}</span>
          <span class="stat-label">Tiered Patches</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">${stats.coreBadgesEarned}/9</span>
          <span class="stat-label">Core Badges</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">${stats.logCount}</span>
          <span class="stat-label">Logbook Entries</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">${state.den.inviteCode}</span>
          <span class="stat-label">Den Invite Code</span>
        </div>
      </div>

      <!-- 6-Rank Progression Trail -->
      <section class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title">Rank Progression Trail</h3>
          <span style="font-size:0.8rem; color:var(--ink-muted);">Click any earned rank to view your printable certificate</span>
        </div>
        <div class="rank-trail">
          ${TC.data.RANKS.map((rank, idx) => {
            const isEarned = idx <= stats.currentRankIdx;
            const isCurrent = idx === stats.currentRankIdx;
            return `
              <button type="button" class="rank-node ${isEarned ? 'earned' : ''} ${isCurrent ? 'current' : ''}" data-rank-cert="${rank.id}" ${!isEarned ? 'disabled' : ''}>
                ${TC.svg.renderRankEmblem(rank, 46, isEarned)}
                <span class="rank-node-name">${rank.name}</span>
                <span class="rank-node-req">${rank.coreRequired} Core &middot; ${rank.totalPatches} Patches</span>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <!-- I'm Bored Random Challenge Banner -->
      <section class="card card-stitched" style="margin-bottom:20px; background:linear-gradient(135deg, var(--bg-surface) 0%, var(--amber-soft) 100%); border-color:var(--amber-accent); display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
        <div>
          <span class="pill pill-core">${(TC.data.BORED_CHALLENGES || []).length} Instant Adventures</span>
          <h3 class="card-title" style="margin-top:6px; font-size:1.3rem;">Feeling Bored? Spin a Random Challenge!</h3>
          <p style="margin:4px 0 0; font-size:0.9rem; color:var(--ink-secondary);">Pull a surprise 5–15 minute Outdoor or Indoor/Urban mission, earn +25 XP, and auto-log it to your Field Logbook.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-amber" id="bc-bored-card-btn" style="padding:11px 18px; font-size:0.95rem;">
            &#9889; I'm Bored! Spin Now
          </button>
          <button type="button" class="btn btn-primary" id="bc-games-btn" style="padding:11px 16px; font-size:0.95rem;">
            &#127918; Scout Games
          </button>
        </div>
      </section>

      <!-- Real Scouting: Daily Good Turn + Scout Oath -->
      <div class="grid-2" style="margin-bottom:20px;">
        <section class="card">
          <div class="card-header">
            <h3 class="card-title">&#128293; Do a Good Turn Daily</h3>
            <span class="pill pill-success">${goodTurnTotal} Good ${goodTurnTotal === 1 ? 'Turn' : 'Turns'}</span>
          </div>
          ${
            goodTurnDone
              ? `<div style="padding:10px 12px; border-radius:10px; background:var(--success-soft); border:1.5px solid var(--success); color:var(--success); font-size:0.88rem; font-weight:700;">
                  &#10003; Today's Good Turn Complete: "${TC.utils.escapeHtml(goodTurns[todayKey])}" (+20 XP)
                </div>`
              : `<p style="margin:0 0 10px; font-size:0.86rem; color:var(--ink-secondary);">Real scouts look for one helpful thing to do every day without being asked. What was your Good Turn today?</p>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
                  ${['Helped with chores', 'Picked up litter', 'Helped a sibling/friend', 'Tidied shared space']
                    .map((gt) => `<button type="button" class="chip" data-quick-gt="${gt}">${gt}</button>`)
                    .join('')}
                </div>
                <form id="bc-gt-form" style="display:flex; gap:8px;">
                  <input id="bc-gt-input" type="text" class="text-input" placeholder="Or type your Good Turn..." required />
                  <button type="submit" class="btn btn-primary btn-sm">Log (+20 XP)</button>
                </form>`
          }
        </section>

        <section class="card" style="background:var(--bg-surface);">
          <div class="card-header">
            <h3 class="card-title">&#9978; TrailCraft Scout Promise</h3>
            ${state.scoutOathSigned ? '<span class="pill pill-success">&#10003; Oath Taken</span>' : '<span class="pill pill-core">+25 XP</span>'}
          </div>
          <p style="margin:0 0 8px; font-style:italic; font-size:0.9rem; color:var(--ink-primary);">
            "On my honor, I will do my best to explore with curiosity, help others at all times, stay prepared in mind and body, and leave every place better than I found it."
          </p>
          <div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:10px;">
            <strong>Scout Law:</strong> Trustworthy &middot; Loyal &middot; Helpful &middot; Friendly &middot; Courteous &middot; Kind &middot; Brave &middot; Prepared
          </div>
          ${
            state.scoutOathSigned
              ? '<div style="font-size:0.82rem; font-weight:700; color:var(--pine-primary);">&#128293; Campfire lit! Live the Scout Law every day.</div>'
              : '<button type="button" class="btn btn-amber btn-sm" id="bc-sign-oath">&#9995; Take the Scout Promise (+25 XP)</button>'
          }
        </section>
      </div>

      <!-- Daily Trail Challenge + Almost Earned -->
      <div class="grid-2">
        <section class="card card-stitched">
          <div class="card-header">
            <h3 class="card-title">Daily Trail Challenge</h3>
            <span class="pill pill-core">+${daily.xp} XP</span>
          </div>
          <h4 style="margin:0 0 6px; font-size:1.05rem;">${TC.utils.escapeHtml(daily.title)}</h4>
          <p style="margin:0 0 14px; color:var(--ink-secondary); font-size:0.92rem;">${TC.utils.escapeHtml(daily.description)}</p>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <span class="pill">Auto-logs ${daily.tag}</span>
            ${
              dailyDone
                ? '<span class="pill pill-success">&#10003; Completed Today!</span>'
                : '<button type="button" class="btn btn-amber btn-sm" id="bc-complete-daily">Complete Challenge</button>'
            }
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h3 class="card-title">Almost Earned (1 Task Left!)</h3>
            <button type="button" class="btn btn-ghost btn-sm" id="bc-browse-catalog">All 32 Badges &rarr;</button>
          </div>
          ${
            almostEarned.length === 0
              ? `<p style="color:var(--ink-secondary); font-size:0.9rem; margin:0;">Check off a task on any badge or log a tagged activity in your Field Logbook—badges close to unlocking will appear right here!</p>`
              : `<div style="display:grid; gap:10px;">
                  ${almostEarned
                    .map(
                      (item) => `
                    <div class="den-member-row" style="margin:0; cursor:pointer;" data-open-badge="${item.badge.id}">
                      <div style="display:flex; align-items:center; gap:10px;">
                        ${TC.svg.renderPatch(item.badge, item.tier, 48)}
                        <div>
                          <div style="font-weight:700; font-size:0.92rem;">${TC.utils.escapeHtml(item.badge.name)} <span class="pill" style="text-transform:capitalize;">${item.tier}</span></div>
                          <div style="font-size:0.78rem; color:var(--ink-muted);">
                            ${item.readyToClaim ? 'Ready to claim patch!' : item.needsVerifyOnly ? 'Tasks done! Take quiz or apply Parent PIN' : `${item.doneCount}/${item.total} tasks complete`}
                          </div>
                        </div>
                      </div>
                      <span class="btn btn-secondary btn-sm">Open</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>`
          }
        </section>
      </div>
    `;

    root.querySelector('#bc-bored-btn').addEventListener('click', () => {
      TC.ui.openBoredModal();
    });
    root.querySelector('#bc-bored-card-btn').addEventListener('click', () => {
      TC.ui.openBoredModal();
    });
    root.querySelector('#bc-games-btn').addEventListener('click', () => {
      TC.app.navigate('games');
    });

    const signOathBtn = root.querySelector('#bc-sign-oath');
    if (signOathBtn) {
      signOathBtn.addEventListener('click', () => {
        if (store.signScoutOath()) {
          TC.ui.celebrate('Scout Promise Taken! +25 XP');
          TC.app.renderCurrentView();
        }
      });
    }

    root.querySelectorAll('[data-quick-gt]').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (store.completeGoodTurn(chip.dataset.quickGt)) {
          TC.ui.celebrate('Daily Good Turn Logged! +20 XP');
          TC.app.renderCurrentView();
        }
      });
    });

    const gtForm = root.querySelector('#bc-gt-form');
    if (gtForm) {
      gtForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = root.querySelector('#bc-gt-input').value.trim();
        if (val && store.completeGoodTurn(val)) {
          TC.ui.celebrate('Daily Good Turn Logged! +20 XP');
          TC.app.renderCurrentView();
        }
      });
    }
    root.querySelector('#bc-view-cert').addEventListener('click', () => {
      TC.ui.openCertificateModal(stats.currentRank);
    });
    root.querySelector('#bc-log-now').addEventListener('click', () => TC.app.navigate('logbook'));
    root.querySelector('#bc-browse-catalog').addEventListener('click', () => TC.app.navigate('catalog'));

    const dailyBtn = root.querySelector('#bc-complete-daily');
    if (dailyBtn) {
      dailyBtn.addEventListener('click', () => {
        if (store.completeDailyChallenge(daily)) {
          TC.app.toast(`Daily Challenge complete! +${daily.xp} XP & logged ${daily.tag}`);
          TC.app.renderCurrentView();
        }
      });
    }

    root.querySelectorAll('[data-rank-cert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rank = TC.data.RANKS.find((r) => r.id === btn.dataset.rankCert);
        if (rank) TC.ui.openCertificateModal(rank);
      });
    });

    root.querySelectorAll('[data-open-badge]').forEach((el) => {
      el.addEventListener('click', () => TC.ui.openBadgeModal(el.dataset.openBadge));
    });
  };
})(window.TrailCraft);
