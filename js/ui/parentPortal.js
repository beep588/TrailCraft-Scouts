/* Parent Account Portal & Kid-Friendly Scout Switcher */
(function (TC) {
  // Kid-Friendly Scout Switcher (No PIN needed to switch between children)
  TC.ui.openScoutSwitcher = function () {
    const backdrop = document.getElementById('modal-backdrop');
    const container = document.getElementById('modal-container');
    const store = TC.engine.store;

    function close() {
      backdrop.classList.add('hidden');
      backdrop.setAttribute('aria-hidden', 'true');
    }

    const kids = store.family.children;

    container.innerHTML = `
      <button type="button" class="modal-close" id="sw-close" aria-label="Close switcher">&times;</button>
      <div style="text-align:center; margin-bottom:18px;">
        <span class="pill pill-core">Family Scouts</span>
        <h2 class="page-title" style="margin-top:6px; font-size:1.55rem;">Who's Exploring Today?</h2>
        <p class="page-subtitle">Tap your Scout avatar to open your own Basecamp, Virtual Sash, and Field Logbook.</p>
      </div>

      <div class="grid-2" style="margin-bottom:18px;">
        ${kids
          .map((child) => {
            const st = store.getChildStats(child);
            const isActive = child.id === store.family.activeChildId;
            const ageObj = TC.data.AGE_DIVISIONS.find((a) => a.id === child.scout.ageDivision) || TC.data.AGE_DIVISIONS[1];
            return `
              <button type="button" class="card" data-switch-child="${child.id}" style="text-align:center; cursor:pointer; border-width:2px; ${isActive ? 'border-color:var(--pine-primary); background:var(--pine-soft);' : ''}">
                <div style="margin-bottom:8px;">${TC.svg.renderAvatar(child.scout.avatar, 82)}</div>
                <div style="font-family:var(--font-display); font-size:1.15rem; font-weight:700;">
                  ${TC.utils.escapeHtml(child.scout.username || 'New Scout')}
                </div>
                <div style="font-size:0.8rem; color:var(--ink-secondary); margin-top:2px;">
                  ${ageObj.label} &middot; ${st.currentRank.name}
                </div>
                <div style="margin-top:8px; display:flex; justify-content:center; gap:6px; flex-wrap:wrap;">
                  <span class="pill">${st.totalPatches} ${st.totalPatches === 1 ? 'Patch' : 'Patches'}</span>
                  <span class="pill">${st.totalXp} XP</span>
                  ${isActive ? '<span class="pill pill-success">Active</span>' : ''}
                </div>
              </button>
            `;
          })
          .join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding-top:14px; border-top:1.5px dashed var(--border-stitch);">
        <span style="font-size:0.84rem; color:var(--ink-secondary);">Parents can add more children or approve badges in the Parent Portal.</span>
        <button type="button" class="btn btn-primary btn-sm" id="sw-open-parent">
          &#128274; Parent Portal
        </button>
      </div>
    `;

    container.querySelector('#sw-close').addEventListener('click', close);
    container.querySelectorAll('[data-switch-child]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.switchChild;
        store.switchChild(id);
        close();
        TC.app.toast(`Switched to ${store.state.scout.username || 'Scout'}'s handbook!`);
        TC.app.navigate('basecamp');
      });
    });

    container.querySelector('#sw-open-parent').addEventListener('click', () => {
      TC.ui.openParentPortal();
    });

    backdrop.onclick = (e) => {
      if (e.target === backdrop) close();
    };
    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
  };

  // Parent Account Portal (Setup -> 4-Digit PIN Login -> Family Dashboard)
  TC.ui.openParentPortal = function () {
    const backdrop = document.getElementById('modal-backdrop');
    const container = document.getElementById('modal-container');
    const store = TC.engine.store;

    let unlocked = !store.hasParentAccount() ? false : false;
    let showAddForm = false;

    const newChildDraft = {
      username: TC.utils.randomUsername(),
      ageDivision: 'trail',
      avatar: { hat: 'ranger', neckerchief: '#D46B23', shirt: '#C9B38C', skin: '#E0AC69', hair: '#2B1E17' }
    };

    function close() {
      backdrop.classList.add('hidden');
      backdrop.setAttribute('aria-hidden', 'true');
      TC.app.syncChrome();
      TC.app.renderCurrentView();
    }

    function renderSetup() {
      container.innerHTML = `
        <button type="button" class="modal-close" id="pp-close" aria-label="Close">&times;</button>
        <div style="max-width:460px; margin:0 auto; text-align:center;">
          <span class="pill pill-core">Parent / Den Leader Account</span>
          <h2 class="page-title" style="margin-top:8px; font-size:1.6rem;">Create Your Parent Account</h2>
          <p class="page-subtitle" style="margin-bottom:18px;">Set a 4-digit Parent PIN so you can add child accounts, approve badges, and back up your family's progress.</p>

          <form id="pp-setup-form" style="text-align:left; display:grid; gap:12px;">
            <div>
              <label class="field-label" for="pp-parent-name">Parent / Den Leader Name</label>
              <input id="pp-parent-name" type="text" class="text-input" maxlength="30" placeholder="e.g. Mom, Dad, or Coach Sam" value="Parent / Den Leader" required />
            </div>
            <div>
              <label class="field-label" for="pp-parent-pin">Choose a 4-Digit Parent PIN</label>
              <input id="pp-parent-pin" type="password" inputmode="numeric" maxlength="4" pattern="\\d{4}" class="text-input" placeholder="e.g. 1234" required />
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; padding:12px;">Create Parent Account &amp; Open Dashboard</button>
          </form>
        </div>
      `;

      container.querySelector('#pp-close').addEventListener('click', close);
      container.querySelector('#pp-setup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = container.querySelector('#pp-parent-name').value;
        const pin = container.querySelector('#pp-parent-pin').value;
        const res = store.setupParentAccount(name, pin);
        TC.app.toast(res.message);
        if (res.ok) {
          unlocked = true;
          renderDashboard();
        }
      });
    }

    function renderPinGate() {
      container.innerHTML = `
        <button type="button" class="modal-close" id="pp-close" aria-label="Close">&times;</button>
        <div style="max-width:420px; margin:0 auto; text-align:center;">
          <span class="pill pill-core">&#128274; Parent Portal</span>
          <h2 class="page-title" style="margin-top:8px; font-size:1.55rem;">Enter Parent 4-Digit PIN</h2>
          <p class="page-subtitle" style="margin-bottom:16px;">Signed in as <strong>${TC.utils.escapeHtml(store.family.parent.name)}</strong></p>

          <form id="pp-pin-form" style="display:grid; gap:12px;">
            <input id="pp-pin-try" type="password" inputmode="numeric" maxlength="4" class="text-input" style="text-align:center; font-size:1.4rem; letter-spacing:0.3em; font-family:var(--font-mono);" placeholder="••••" autofocus required />
            <div id="pp-pin-error" class="hidden" style="color:var(--danger); font-size:0.84rem; font-weight:700;"></div>
            <button type="submit" class="btn btn-primary" style="width:100%; padding:12px;">Unlock Parent Dashboard</button>
          </form>
        </div>
      `;

      container.querySelector('#pp-close').addEventListener('click', close);
      container.querySelector('#pp-pin-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const attempt = container.querySelector('#pp-pin-try').value;
        if (store.verifyParentPin(attempt)) {
          unlocked = true;
          renderDashboard();
        } else {
          const err = container.querySelector('#pp-pin-error');
          err.textContent = 'Incorrect 4-digit PIN. Please try again.';
          err.classList.remove('hidden');
        }
      });
    }

    function renderDashboard() {
      const opts = TC.svg.AVATAR_OPTIONS;
      const kids = store.family.children;

      // Gather badges where a child has finished tasks or started working and hasn't been parent-approved yet
      const pendingApprovals = [];
      kids.forEach((child) => {
        TC.data.BADGES.forEach((badge) => {
          const bp = (child.badgeProgress || {})[badge.id];
          if (!bp) return;
          const anyTaskDone = Object.values(bp.tasksDone || {}).some(Boolean);
          if (anyTaskDone && !bp.pinApproved && !bp.earnedTiers.gold) {
            pendingApprovals.push({ child, badge });
          }
        });
      });

      container.innerHTML = `
        <button type="button" class="modal-close" id="pp-close" aria-label="Close">&times;</button>

        <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:12px; flex-wrap:wrap; padding-right:34px; margin-bottom:16px;">
          <div>
            <span class="pill pill-core">Parent Account</span>
            <h2 class="page-title" style="margin-top:4px; font-size:1.55rem;">${TC.utils.escapeHtml(store.family.parent.name)} — Family Dashboard</h2>
            <p class="page-subtitle">Add your children's scout accounts below, then click "Let Scout Play" so they can earn badges and log adventures.</p>
          </div>
          <button type="button" class="btn btn-amber btn-sm" id="pp-toggle-add">
            ${showAddForm ? 'Cancel Adding Child' : '+ Add Child Account'}
          </button>
        </div>

        ${
          showAddForm
            ? `
          <section class="card card-stitched" style="margin-bottom:18px; background:var(--bg-canvas);">
            <h3 class="card-title" style="margin-bottom:12px;">Add a Child Scout Account</h3>
            <div class="grid-2" style="align-items:start;">
              <div style="text-align:center;">
                <div id="pp-new-avatar" style="margin-bottom:10px;">${TC.svg.renderAvatar(newChildDraft.avatar, 108)}</div>
                <div class="grid-2" style="gap:8px; text-align:left;">
                  <div>
                    <label class="field-label" for="pp-c-hat">Hat</label>
                    <select id="pp-c-hat" class="select-input">
                      ${opts.hats.map((h) => `<option value="${h.id}" ${newChildDraft.avatar.hat === h.id ? 'selected' : ''}>${h.label}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="field-label" for="pp-c-neck">Neckerchief</label>
                    <select id="pp-c-neck" class="select-input">
                      ${opts.neckerchiefs.map((n) => `<option value="${n.id}" ${newChildDraft.avatar.neckerchief === n.id ? 'selected' : ''}>${n.label}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="field-label" for="pp-c-shirt">Shirt</label>
                    <select id="pp-c-shirt" class="select-input">
                      ${opts.shirts.map((s) => `<option value="${s.id}" ${newChildDraft.avatar.shirt === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="field-label" for="pp-c-skin">Skin Tone</label>
                    <select id="pp-c-skin" class="select-input">
                      ${opts.skins.map((s) => `<option value="${s.id}" ${newChildDraft.avatar.skin === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
                    </select>
                  </div>
                </div>
              </div>

              <div style="display:grid; gap:10px;">
                <div>
                  <label class="field-label" for="pp-c-name">Child's Scout Username (Nickname)</label>
                  <div style="display:flex; gap:6px;">
                    <input id="pp-c-name" type="text" class="text-input" maxlength="24" value="${TC.utils.escapeHtml(newChildDraft.username)}" placeholder="e.g. TrailHawk10" />
                    <button type="button" class="btn btn-secondary btn-sm" id="pp-c-rand">Random</button>
                  </div>
                </div>
                <div>
                  <label class="field-label" for="pp-c-age">Age Division</label>
                  <select id="pp-c-age" class="select-input">
                    ${TC.data.AGE_DIVISIONS.map((d) => `<option value="${d.id}" ${newChildDraft.ageDivision === d.id ? 'selected' : ''}>${d.label} (${d.ages})</option>`).join('')}
                  </select>
                </div>
                <button type="button" class="btn btn-primary" id="pp-c-create" style="margin-top:6px;">Create Child Account</button>
              </div>
            </div>
          </section>
        `
            : ''
        }

        <!-- Children Roster -->
        <h3 style="margin:0 0 10px; font-size:1rem;">Children's Accounts (${kids.length})</h3>
        <div style="display:grid; gap:10px; margin-bottom:18px;">
          ${kids
            .map((child) => {
              const st = store.getChildStats(child);
              const isActive = child.id === store.family.activeChildId;
              const ageObj = TC.data.AGE_DIVISIONS.find((a) => a.id === child.scout.ageDivision) || TC.data.AGE_DIVISIONS[1];
              return `
                <div class="den-member-row" style="margin:0; ${isActive ? 'border-color:var(--pine-primary); background:var(--pine-soft);' : ''}">
                  <div style="display:flex; align-items:center; gap:12px;">
                    ${TC.svg.renderAvatar(child.scout.avatar, 54)}
                    <div>
                      <div style="font-weight:800; font-size:1rem;">
                        ${TC.utils.escapeHtml(child.scout.username || 'Unnamed Scout')}
                        ${isActive ? '<span class="pill pill-success" style="margin-left:4px;">Currently Active</span>' : ''}
                      </div>
                      <div style="font-size:0.8rem; color:var(--ink-secondary);">
                        ${ageObj.label} &middot; ${st.currentRank.name} &middot; ${st.totalPatches} ${st.totalPatches === 1 ? 'patch' : 'patches'} &middot; ${st.totalXp} XP
                      </div>
                    </div>
                  </div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm" data-play-child="${child.id}">
                      Let ${TC.utils.escapeHtml(child.scout.username || 'Scout')} Play &rarr;
                    </button>
                    ${
                      kids.length > 1
                        ? `<button type="button" class="btn btn-ghost btn-sm" data-remove-child="${child.id}" style="color:var(--danger);">Remove</button>`
                        : ''
                    }
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <!-- Quick Parent Badge Approvals -->
        ${
          pendingApprovals.length > 0
            ? `
          <div class="card" style="background:var(--bg-canvas); margin-bottom:16px;">
            <h3 class="card-title" style="margin-bottom:8px; font-size:1rem;">In-Progress Badges Ready for Parent Stamp</h3>
            <div style="display:grid; gap:8px;">
              ${pendingApprovals
                .slice(0, 6)
                .map(
                  (item) => `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 10px; border-radius:8px; background:var(--bg-surface); border:1px solid var(--border-color); flex-wrap:wrap;">
                  <span style="font-size:0.86rem;"><strong>${TC.utils.escapeHtml(item.child.scout.username)}</strong> &rarr; ${TC.utils.escapeHtml(item.badge.name)}</span>
                  <button type="button" class="btn btn-secondary btn-sm" data-approve-child="${item.child.id}" data-approve-badge="${item.badge.id}">&#10003; Stamp Approved</button>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }

        <!-- Parent Settings Footer -->
        <div class="card" style="background:var(--bg-canvas);">
          <h3 class="card-title" style="margin-bottom:10px; font-size:1rem;">Parent Account Settings</h3>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <input id="pp-edit-name" type="text" class="text-input" style="max-width:200px;" value="${TC.utils.escapeHtml(store.family.parent.name)}" placeholder="Parent Name" />
            <input id="pp-edit-pin" type="password" inputmode="numeric" maxlength="4" class="text-input" style="max-width:140px;" placeholder="New 4-digit PIN" />
            <button type="button" class="btn btn-secondary btn-sm" id="pp-save-settings">Update Parent Account</button>
          </div>
        </div>
      `;

      container.querySelector('#pp-close').addEventListener('click', close);
      container.querySelector('#pp-toggle-add').addEventListener('click', () => {
        showAddForm = !showAddForm;
        renderDashboard();
      });

      if (showAddForm) {
        container.querySelector('#pp-c-name').addEventListener('input', (e) => {
          newChildDraft.username = e.target.value;
        });
        container.querySelector('#pp-c-rand').addEventListener('click', () => {
          newChildDraft.username = TC.utils.randomUsername();
          container.querySelector('#pp-c-name').value = newChildDraft.username;
        });
        container.querySelector('#pp-c-age').addEventListener('change', (e) => {
          newChildDraft.ageDivision = e.target.value;
        });
        ['hat', 'neckerchief', 'shirt', 'skin'].forEach((prop) => {
          const map = { hat: 'pp-c-hat', neckerchief: 'pp-c-neck', shirt: 'pp-c-shirt', skin: 'pp-c-skin' };
          container.querySelector('#' + map[prop]).addEventListener('change', (e) => {
            newChildDraft.avatar[prop] = e.target.value;
            container.querySelector('#pp-new-avatar').innerHTML = TC.svg.renderAvatar(newChildDraft.avatar, 108);
          });
        });
        container.querySelector('#pp-c-create').addEventListener('click', () => {
          const created = store.addChildAccount({
            username: newChildDraft.username,
            ageDivision: newChildDraft.ageDivision,
            avatar: Object.assign({}, newChildDraft.avatar)
          });
          TC.app.toast(`Added child account "${created.scout.username}"!`);
          newChildDraft.username = TC.utils.randomUsername();
          showAddForm = false;
          renderDashboard();
        });
      }

      container.querySelectorAll('[data-play-child]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.switchChild(btn.dataset.playChild);
          close();
          TC.app.toast(`Now playing as ${store.state.scout.username}!`);
          TC.app.navigate('basecamp');
        });
      });

      container.querySelectorAll('[data-remove-child]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const res = store.removeChildAccount(btn.dataset.removeChild);
          TC.app.toast(res.message);
          renderDashboard();
        });
      });

      container.querySelectorAll('[data-approve-child]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.parentApproveBadgeForChild(btn.dataset.approveChild, btn.dataset.approveBadge);
          TC.app.toast('Parent Approval Stamp applied! Child can now click Earn Badge.');
          renderDashboard();
        });
      });

      container.querySelector('#pp-save-settings').addEventListener('click', () => {
        const name = container.querySelector('#pp-edit-name').value.trim();
        const newPin = container.querySelector('#pp-edit-pin').value.trim() || store.family.parent.pin;
        const res = store.setupParentAccount(name, newPin);
        TC.app.toast(res.message);
        if (res.ok) renderDashboard();
      });
    }

    backdrop.onclick = (e) => {
      if (e.target === backdrop) close();
    };

    if (!store.hasParentAccount()) {
      renderSetup();
    } else if (!unlocked) {
      renderPinGate();
    } else {
      renderDashboard();
    }

    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
  };
})(window.TrailCraft);
