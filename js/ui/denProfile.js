/* Screen 5: My Den & Profile (Avatar Customizer, Top 5 Featured Badges, Virtual Den, Parent PIN, Export/Import JSON) */
(function (TC) {
  TC.ui.renderDenProfile = function (root) {
    const store = TC.engine.store;
    const state = store.state;
    const stats = store.getStats();
    const opts = TC.svg.AVATAR_OPTIONS;
    const den = state.den;

    const questCurrent = Math.min(den.weeklyQuest.target, (den.weeklyQuest.baseProgress || 0) + stats.totalPatches);
    const questPct = Math.round((questCurrent / den.weeklyQuest.target) * 100);

    // Combine current scout into live Den leaderboard
    const leaderboard = [
      ...den.members,
      {
        id: 'self',
        isSelf: true,
        username: state.scout.username || 'You',
        rank: stats.currentRank.name,
        patches: stats.totalPatches,
        xp: stats.totalXp,
        recentPatch: stats.totalPatches > 0 ? `${stats.totalPatches} earned ${stats.totalPatches === 1 ? 'patch' : 'patches'}` : 'Just joined the Den!',
        avatar: state.scout.avatar,
        reactions: {}
      }
    ].sort((a, b) => b.xp - a.xp);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">My Den &amp; Scout Profile</h1>
          <p class="page-subtitle">Customize your uniform, showcase your Top 5 patches, team up in a kid-safe Virtual Den, and back up your handbook.</p>
        </div>
      </div>

      <!-- Virtual Den Squad Section -->
      <section class="card" style="margin-bottom:20px;">
        <div class="card-header" style="flex-wrap:wrap;">
          <div>
            <span class="pill pill-core">Kid-Safe Virtual Den (Preset Cheers Only)</span>
            <h2 class="card-title" style="margin-top:6px; font-size:1.35rem;">${TC.utils.escapeHtml(den.name)}</h2>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <div>
              <div style="font-size:0.7rem; font-weight:700; text-transform:uppercase; color:var(--ink-muted);">6-Letter Den Invite Code</div>
              <div class="den-code-box" id="den-code-display">${TC.utils.escapeHtml(den.inviteCode)}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="den-copy-code">Copy Code</button>
          </div>
        </div>

        <!-- Weekly Den Group Quest -->
        <div style="padding:14px; border-radius:12px; background:var(--bg-canvas); border:1.5px solid var(--border-color); margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; font-size:0.86rem; font-weight:700; margin-bottom:6px;">
            <span>Weekly Den Group Quest: ${TC.utils.escapeHtml(den.weeklyQuest.title)}</span>
            <span>${questCurrent} / ${den.weeklyQuest.target}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${questPct}%"></div>
          </div>
        </div>

        <!-- Join or Start Another Den -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
          <input type="text" id="den-join-input" class="text-input" maxlength="6" placeholder="Enter 6-letter Den code..." style="max-width:210px; text-transform:uppercase;" />
          <button type="button" class="btn btn-secondary btn-sm" id="den-join-btn">Join Den</button>
          <button type="button" class="btn btn-ghost btn-sm" id="den-new-code-btn">Generate New Code</button>
        </div>

        <!-- Den Leaderboard & Kid-Safe Reactions -->
        <h3 style="margin:0 0 10px; font-size:0.98rem;">Den Leaderboard</h3>
        <div>
          ${leaderboard
            .map(
              (m, idx) => `
            <div class="den-member-row" style="${m.isSelf ? 'border-color:var(--pine-primary); background:var(--pine-soft);' : ''}">
              <div style="display:flex; align-items:center; gap:12px;">
                <span style="font-family:var(--font-mono); font-weight:800; width:24px;">#${idx + 1}</span>
                ${TC.svg.renderAvatar(m.avatar, 48)}
                <div>
                  <div style="font-weight:800;">${TC.utils.escapeHtml(m.username)} ${m.isSelf ? '<span class="pill pill-core">You</span>' : ''}</div>
                  <div style="font-size:0.8rem; color:var(--ink-secondary);">${TC.utils.escapeHtml(m.rank)} &middot; ${m.patches} ${m.patches === 1 ? 'patch' : 'patches'} &middot; ${m.xp} XP</div>
                  <div style="font-size:0.76rem; color:var(--ink-muted);">Latest: ${TC.utils.escapeHtml(m.recentPatch)}</div>
                  ${
                    !m.isSelf
                      ? `<div class="reaction-bar">
                          ${TC.data.PRESET_REACTIONS.map((r) => {
                            const reacted = Boolean(state.userReactions[`${m.id}:${r.id}`]);
                            const count = (m.reactions && m.reactions[r.id]) || 0;
                            return `<button type="button" class="reaction-btn ${reacted ? 'reacted' : ''}" data-react-member="${m.id}" data-react-id="${r.id}">${r.label} (${count})</button>`;
                          }).join('')}
                        </div>`
                      : ''
                  }
                </div>
              </div>
            </div>
          `
            )
            .join('')}
          ${
            den.members.length === 0
              ? `<div style="padding:12px 14px; border-radius:10px; background:var(--bg-canvas); border:1.5px dashed var(--border-stitch); font-size:0.84rem; color:var(--ink-secondary);">
                  No other scouts in your Den yet. Share your 6-letter Invite Code (<strong>${TC.utils.escapeHtml(den.inviteCode)}</strong>) with real friends or siblings to team up once multi-device sync is connected!
                </div>`
              : ''
          }
        </div>
      </section>

      <!-- Profile, Avatar & Top 5 Featured Badges -->
      <div class="grid-2" style="margin-bottom:20px; align-items:start;">
        <section class="card">
          <h3 class="card-title" style="margin-bottom:12px;">Scout Uniform &amp; Division</h3>
          <div style="display:flex; align-items:center; gap:16px; margin-bottom:14px; flex-wrap:wrap;">
            <div id="prof-avatar-preview">${TC.svg.renderAvatar(state.scout.avatar, 96)}</div>
            <div style="flex:1; min-width:180px;">
              <label class="field-label" for="prof-username">Scout Username</label>
              <input id="prof-username" type="text" class="text-input" maxlength="24" value="${TC.utils.escapeHtml(state.scout.username)}" />
            </div>
          </div>

          <div class="grid-2" style="gap:10px;">
            <div>
              <label class="field-label" for="prof-age">Age Division</label>
              <select id="prof-age" class="select-input">
                ${TC.data.AGE_DIVISIONS.map((d) => `<option value="${d.id}" ${state.scout.ageDivision === d.id ? 'selected' : ''}>${d.label} (${d.ages})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label" for="prof-hat">Hat</label>
              <select id="prof-hat" class="select-input">
                ${opts.hats.map((h) => `<option value="${h.id}" ${state.scout.avatar.hat === h.id ? 'selected' : ''}>${h.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label" for="prof-neck">Neckerchief</label>
              <select id="prof-neck" class="select-input">
                ${opts.neckerchiefs.map((n) => `<option value="${n.id}" ${state.scout.avatar.neckerchief === n.id ? 'selected' : ''}>${n.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label" for="prof-shirt">Uniform Shirt</label>
              <select id="prof-shirt" class="select-input">
                ${opts.shirts.map((s) => `<option value="${s.id}" ${state.scout.avatar.shirt === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label" for="prof-skin">Skin Tone</label>
              <select id="prof-skin" class="select-input">
                ${opts.skins.map((s) => `<option value="${s.id}" ${state.scout.avatar.skin === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label" for="prof-hair">Hair Color</label>
              <select id="prof-hair" class="select-input">
                ${opts.hairs.map((h) => `<option value="${h.id}" ${state.scout.avatar.hair === h.id ? 'selected' : ''}>${h.label}</option>`).join('')}
              </select>
            </div>
          </div>

          <button type="button" class="btn btn-primary" id="prof-save-btn" style="margin-top:14px;">Save Profile Changes</button>
        </section>

        <!-- Top 5 Featured Badges + Parent PIN + Save Code -->
        <div style="display:grid; gap:18px;">
          <section class="card">
            <h3 class="card-title" style="margin-bottom:8px;">Top 5 Featured Patches</h3>
            <p style="margin:0 0 12px; font-size:0.82rem; color:var(--ink-secondary);">Showcase your favorite badges on your scout card (click any to open).</p>
            <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
              ${(state.scout.featuredBadges || []).slice(0, 5).map((bid) => {
                const badge = TC.data.getBadgeById(bid);
                if (!badge) return '';
                const tier = store.getHighestEarnedTier(bid) || 'locked';
                return `
                  <button type="button" data-open-badge="${badge.id}" style="background:none; border:none; text-align:center; width:74px; padding:4px;">
                    ${TC.svg.renderPatch(badge, tier, 62)}
                    <div style="font-size:0.7rem; font-weight:700; margin-top:3px; line-height:1.15;">${TC.utils.escapeHtml(badge.name)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </section>

          <section class="card">
            <h3 class="card-title" style="margin-bottom:8px;">Parent Account &amp; Family Kids</h3>
            <p style="margin:0 0 10px; font-size:0.82rem; color:var(--ink-secondary);">Create a Parent Account to add multiple children, let kids switch accounts, and approve badges with your 4-digit PIN.</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <button type="button" class="btn btn-primary btn-sm" id="prof-open-parent">&#128274; Open Parent Portal</button>
              <button type="button" class="btn btn-secondary btn-sm" id="prof-open-switch">Switch Kid Account</button>
            </div>
            <div style="display:flex; gap:8px;">
              <input id="prof-pin-input" type="password" inputmode="numeric" maxlength="4" class="text-input" placeholder="${state.scout.parentPin ? 'PIN Set (••••)' : 'Quick-set 4-digit PIN (e.g. 1234)'}" style="max-width:220px;" />
              <button type="button" class="btn btn-secondary btn-sm" id="prof-save-pin">Save PIN</button>
            </div>
          </section>

          <section class="card">
            <h3 class="card-title" style="margin-bottom:8px;">Backup &amp; Transfer (JSON Save Code)</h3>
            <p style="margin:0 0 10px; font-size:0.82rem; color:var(--ink-secondary);">Progress saves automatically in this browser. Export your JSON save code to move devices or back up your sash.</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <button type="button" class="btn btn-secondary btn-sm" id="prof-export-btn">Export Save JSON</button>
              <button type="button" class="btn btn-secondary btn-sm" id="prof-import-toggle">Import Save JSON</button>
            </div>
            <div id="prof-json-area" class="hidden" style="display:grid; gap:8px;">
              <textarea id="prof-json-text" class="textarea-input" rows="4" style="font-family:var(--font-mono); font-size:0.76rem;" placeholder="Paste TrailCraft JSON save code here..."></textarea>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn btn-primary btn-sm" id="prof-apply-import">Restore Save Code</button>
                <button type="button" class="btn btn-ghost btn-sm" id="prof-copy-json">Copy JSON</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;

    // Den Invite & Reactions
    root.querySelector('#den-copy-code').addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(den.inviteCode).catch(() => {});
      TC.app.toast(`Copied Den Invite Code: ${den.inviteCode}`);
    });

    root.querySelector('#den-join-btn').addEventListener('click', () => {
      const val = root.querySelector('#den-join-input').value.trim();
      if (val.length < 4) {
        TC.app.toast('Enter a 6-letter Den invite code to join.');
        return;
      }
      store.joinOrCreateDen(val, `Den Squad ${val.toUpperCase()}`);
      TC.app.toast(`Joined Den ${store.state.den.inviteCode}!`);
      TC.app.renderCurrentView();
    });

    root.querySelector('#den-new-code-btn').addEventListener('click', () => {
      const code = TC.utils.generateDenCode();
      store.joinOrCreateDen(code, den.name);
      TC.app.toast(`Generated new Den Invite Code: ${code}`);
      TC.app.renderCurrentView();
    });

    root.querySelectorAll('[data-react-member]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.toggleReaction(btn.dataset.reactMember, btn.dataset.reactId);
        TC.ui.renderDenProfile(root);
      });
    });

    // Live Avatar preview updates
    ['hat', 'neckerchief', 'shirt', 'skin', 'hair'].forEach((prop) => {
      const idMap = { hat: 'prof-hat', neckerchief: 'prof-neck', shirt: 'prof-shirt', skin: 'prof-skin', hair: 'prof-hair' };
      root.querySelector('#' + idMap[prop]).addEventListener('change', (e) => {
        state.scout.avatar[prop] = e.target.value;
        root.querySelector('#prof-avatar-preview').innerHTML = TC.svg.renderAvatar(state.scout.avatar, 96);
      });
    });

    root.querySelector('#prof-save-btn').addEventListener('click', () => {
      const newName = root.querySelector('#prof-username').value.trim();
      if (newName) state.scout.username = newName;
      state.scout.ageDivision = root.querySelector('#prof-age').value;
      store.notify();
      TC.app.toast('Scout profile updated!');
      TC.app.syncChrome();
    });

    root.querySelector('#prof-open-parent').addEventListener('click', () => TC.ui.openParentPortal());
    root.querySelector('#prof-open-switch').addEventListener('click', () => TC.ui.openScoutSwitcher());

    root.querySelector('#prof-save-pin').addEventListener('click', () => {
      const pin = root.querySelector('#prof-pin-input').value.trim();
      const res = store.setupParentAccount(
        (store.family.parent && store.family.parent.name) || 'Parent / Den Leader',
        pin
      );
      TC.app.toast(res.message);
      if (res.ok) {
        root.querySelector('#prof-pin-input').value = '';
        TC.ui.renderDenProfile(root);
      }
    });

    const jsonArea = root.querySelector('#prof-json-area');
    const jsonText = root.querySelector('#prof-json-text');

    root.querySelector('#prof-export-btn').addEventListener('click', async () => {
      const code = await TC.storage.activeAdapter.exportSaveCode(store.family);
      jsonArea.classList.remove('hidden');
      jsonText.value = code;
      TC.app.toast('Family save code generated! Copy and keep it safe.');
    });

    root.querySelector('#prof-import-toggle').addEventListener('click', () => {
      jsonArea.classList.remove('hidden');
      jsonText.value = '';
      jsonText.focus();
    });

    root.querySelector('#prof-copy-json').addEventListener('click', () => {
      if (navigator.clipboard && jsonText.value) navigator.clipboard.writeText(jsonText.value).catch(() => {});
      TC.app.toast('JSON save code copied!');
    });

    root.querySelector('#prof-apply-import').addEventListener('click', async () => {
      try {
        const res = await TC.storage.activeAdapter.importSaveCode(jsonText.value);
        if (res.kind === 'family') {
          store.family = res.data;
        } else {
          store.state = res.data;
        }
        store.notify();
        TC.app.toast('Handbook progress restored!');
        TC.app.syncChrome();
        TC.app.renderCurrentView();
      } catch (err) {
        TC.app.toast(err.message || 'Could not import save JSON.');
      }
    });

    root.querySelectorAll('[data-open-badge]').forEach((btn) => {
      btn.addEventListener('click', () => TC.ui.openBadgeModal(btn.dataset.openBadge));
    });
  };
})(window.TrailCraft);
