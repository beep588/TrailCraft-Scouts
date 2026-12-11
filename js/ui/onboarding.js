/* First-Run Scout Onboarding Modal (Username, Avatar Customizer, Age Division) */
(function (TC) {
  TC.ui.showOnboarding = function () {
    const backdrop = document.getElementById('onboarding-backdrop');
    const container = document.getElementById('onboarding-container');
    const store = TC.engine.store;

    const draft = {
      username: store.state.scout.username || TC.utils.randomUsername(),
      ageDivision: store.state.scout.ageDivision || 'trail',
      avatar: Object.assign({}, store.state.scout.avatar)
    };

    function render() {
      const opts = TC.svg.AVATAR_OPTIONS;
      container.innerHTML = `
        <div style="text-align:center; margin-bottom:18px;">
          <span class="pill pill-core">Welcome to TrailCraft Scouts</span>
          <h1 class="page-title" style="margin-top:8px;">Build Your Scout Handbook</h1>
          <p class="page-subtitle">No real names or personal info needed—pick a Scout Username, customize your uniform, and choose your Age Division.</p>
          <div style="margin-top:10px;">
            <button type="button" id="ob-parent-setup-btn" class="btn btn-secondary btn-sm">&#128274; Are you a Parent? Create a Family Account &amp; Add Kids &rarr;</button>
          </div>
        </div>

        <div class="grid-2" style="align-items:start;">
          <div class="card" style="text-align:center;">
            <div id="ob-avatar-preview" style="display:inline-block; margin-bottom:12px;">
              ${TC.svg.renderAvatar(draft.avatar, 132)}
            </div>
            <div style="text-align:left; display:grid; gap:10px;">
              <div>
                <label class="field-label" for="ob-hat">Hat Style</label>
                <select id="ob-hat" class="select-input">
                  ${opts.hats.map((h) => `<option value="${h.id}" ${draft.avatar.hat === h.id ? 'selected' : ''}>${h.label}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="field-label" for="ob-neck">Neckerchief Color</label>
                <select id="ob-neck" class="select-input">
                  ${opts.neckerchiefs.map((n) => `<option value="${n.id}" ${draft.avatar.neckerchief === n.id ? 'selected' : ''}>${n.label}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="field-label" for="ob-shirt">Uniform Shirt</label>
                <select id="ob-shirt" class="select-input">
                  ${opts.shirts.map((s) => `<option value="${s.id}" ${draft.avatar.shirt === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
                </select>
              </div>
              <div class="grid-2" style="gap:8px;">
                <div>
                  <label class="field-label" for="ob-skin">Skin Tone</label>
                  <select id="ob-skin" class="select-input">
                    ${opts.skins.map((s) => `<option value="${s.id}" ${draft.avatar.skin === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="field-label" for="ob-hair">Hair Color</label>
                  <select id="ob-hair" class="select-input">
                    ${opts.hairs.map((h) => `<option value="${h.id}" ${draft.avatar.hair === h.id ? 'selected' : ''}>${h.label}</option>`).join('')}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="card" style="display:flex; flex-direction:column; gap:14px;">
            <div>
              <label class="field-label" for="ob-username">Scout Username (Nickname Only)</label>
              <div style="display:flex; gap:8px;">
                <input id="ob-username" type="text" class="text-input" maxlength="24" value="${TC.utils.escapeHtml(draft.username)}" placeholder="e.g. PineFox42" />
                <button type="button" id="ob-random-name" class="btn btn-secondary btn-sm">Random</button>
              </div>
            </div>

            <div>
              <span class="field-label">Choose Your Age Division</span>
              <div style="display:grid; gap:8px; margin-top:6px;">
                ${TC.data.AGE_DIVISIONS.map(
                  (div) => `
                  <label class="quiz-option" style="margin:0; border-width:1.5px; ${draft.ageDivision === div.id ? 'border-color:var(--pine-primary); background:var(--pine-soft);' : ''}">
                    <input type="radio" name="ob-age" value="${div.id}" ${draft.ageDivision === div.id ? 'checked' : ''} />
                    <div>
                      <strong>${div.label}</strong> <span class="pill" style="margin-left:4px;">${div.ages}</span>
                      <div style="font-size:0.78rem; color:var(--ink-muted);">${div.motto}</div>
                    </div>
                  </label>
                `
                ).join('')}
              </div>
            </div>

            <div style="font-size:0.8rem; color:var(--ink-secondary); background:var(--bg-canvas); padding:10px 12px; border-radius:10px; border:1px dashed var(--border-stitch);">
              <strong>Every badge works anywhere:</strong> City apartment, backyard, or wilderness—every task includes Outdoor and Indoor/Urban paths!
            </div>

            <button type="button" id="ob-start-btn" class="btn btn-primary" style="width:100%; padding:12px;">
              Launch My Basecamp &rarr;
            </button>
          </div>
        </div>
      `;

      container.querySelector('#ob-parent-setup-btn').addEventListener('click', () => {
        backdrop.classList.add('hidden');
        backdrop.setAttribute('aria-hidden', 'true');
        TC.ui.openParentPortal();
      });

      container.querySelector('#ob-username').addEventListener('input', (e) => {
        draft.username = e.target.value;
      });
      container.querySelector('#ob-random-name').addEventListener('click', () => {
        draft.username = TC.utils.randomUsername();
        container.querySelector('#ob-username').value = draft.username;
      });
      ['hat', 'neckerchief', 'shirt', 'skin', 'hair'].forEach((prop) => {
        const idMap = { hat: 'ob-hat', neckerchief: 'ob-neck', shirt: 'ob-shirt', skin: 'ob-skin', hair: 'ob-hair' };
        container.querySelector('#' + idMap[prop]).addEventListener('change', (e) => {
          draft.avatar[prop] = e.target.value;
          container.querySelector('#ob-avatar-preview').innerHTML = TC.svg.renderAvatar(draft.avatar, 132);
        });
      });
      container.querySelectorAll('input[name="ob-age"]').forEach((radio) => {
        radio.addEventListener('change', (e) => {
          draft.ageDivision = e.target.value;
          render();
        });
      });
      container.querySelector('#ob-start-btn').addEventListener('click', () => {
        const cleanName = (draft.username || '').trim() || TC.utils.randomUsername();
        store.state.scout.username = cleanName;
        store.state.scout.ageDivision = draft.ageDivision;
        store.state.scout.avatar = Object.assign({}, draft.avatar);
        store.state.onboarded = true;
        store.notify();
        backdrop.classList.add('hidden');
        backdrop.setAttribute('aria-hidden', 'true');
        TC.app.toast(`Welcome to Basecamp, ${cleanName}!`);
        TC.app.renderCurrentView();
      });
    }

    render();
    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
  };
})(window.TrailCraft);
