/* Screen 4: Tag-Based Field Logbook (Auto-Progresses Multi-Day Badge Counters) */
(function (TC) {
  let selectedTags = [];
  let filterTag = 'all';
  let draftText = '';

  TC.ui.renderLogbook = function (root) {
    const store = TC.engine.store;
    const entries = store.state.logEntries.filter((e) => filterTag === 'all' || (e.tags && e.tags.includes(filterTag)));

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Field Logbook</h1>
          <p class="page-subtitle">Journal your real-world adventures with tags—matching badge tasks automatically advance (+15 XP per entry)!</p>
        </div>
        <span class="pill">${store.state.logEntries.length} Total Entries</span>
      </div>

      <div class="grid-2" style="align-items:start;">
        <!-- Log Composer -->
        <section class="card card-stitched">
          <h3 class="card-title" style="margin-bottom:10px;">Log a New Field Entry</h3>
          <form id="logbook-form" style="display:grid; gap:12px;">
            <div>
              <label class="field-label" for="log-text">What did you do or spot today?</label>
              <textarea id="log-text" class="textarea-input" rows="3" required placeholder="e.g. Rode bike 3 miles and spotted 2 hawks near the park">${TC.utils.escapeHtml(draftText)}</textarea>
            </div>

            <div>
              <span class="field-label">Tap Activity Tags (Auto-Progresses Badges)</span>
              <div class="filter-bar" style="margin-bottom:0;">
                ${TC.data.LOG_TAGS.map(
                  (t) => `<button type="button" class="chip ${selectedTags.includes(t.tag) ? 'active' : ''}" data-pick-tag="${t.tag}">${t.tag}</button>`
                ).join('')}
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
              <span style="font-size:0.8rem; color:var(--ink-muted);">Selected: <strong>${selectedTags.length ? selectedTags.join(', ') : 'None yet'}</strong></span>
              <button type="submit" class="btn btn-primary">Save Log Entry (+15 XP)</button>
            </div>
          </form>

          <div id="log-auto-banner" class="hidden" style="margin-top:14px; padding:12px; border-radius:10px; background:var(--success-soft); border:1.5px solid var(--success); color:var(--success); font-size:0.84rem;"></div>
        </section>

        <!-- Tag Counters Overview -->
        <section class="card">
          <h3 class="card-title" style="margin-bottom:10px;">Your Activity Tag Counters</h3>
          <p style="margin:0 0 12px; font-size:0.84rem; color:var(--ink-secondary);">Tags automatically tick off multi-day badge tasks like Trail Biker, Bird Spotter, Junior Coder, and Morning Athlete.</p>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(115px, 1fr)); gap:8px;">
            ${TC.data.LOG_TAGS.map((t) => {
              const count = store.getTagCount(t.tag);
              return `
                <div style="padding:8px 10px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:0.78rem; font-weight:700;">${t.tag}</span>
                  <span style="font-family:var(--font-mono); font-weight:800; color:var(--pine-primary);">${count}</span>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>

      <!-- Journal Feed -->
      <div class="section-heading">
        <span>Field Journal History</span>
        <select id="log-filter-tag" class="select-input" style="width:auto; padding:5px 10px; font-size:0.82rem;">
          <option value="all">Filter by Tag: All</option>
          ${TC.data.LOG_TAGS.map((t) => `<option value="${t.tag}" ${filterTag === t.tag ? 'selected' : ''}>${t.tag}</option>`).join('')}
        </select>
      </div>

      ${
        entries.length === 0
          ? `<div class="card" style="text-align:center; padding:30px; color:var(--ink-secondary);">No field entries yet. Log your first activity above to start earning auto-progress!</div>`
          : entries
              .map(
                (entry) => `
              <article class="log-entry">
                <div class="log-meta">
                  <strong>${TC.utils.formatDate(entry.date)}</strong>
                  <span>${(entry.tags || []).map((t) => `<span class="pill" style="margin-left:4px;">${TC.utils.escapeHtml(t)}</span>`).join('')}</span>
                </div>
                <p style="margin:0 0 6px; font-size:0.95rem;">${TC.utils.escapeHtml(entry.text)}</p>
                ${
                  entry.autoProgressed && entry.autoProgressed.length
                    ? `<div style="font-size:0.78rem; color:var(--success); font-weight:700;">&#10003; Auto-progressed: ${entry.autoProgressed.slice(0, 3).map(TC.utils.escapeHtml).join(' &middot; ')}</div>`
                    : ''
                }
              </article>
            `
              )
              .join('')
      }
    `;

    const logTextEl = root.querySelector('#log-text');
    logTextEl.addEventListener('input', (e) => {
      draftText = e.target.value;
    });

    root.querySelectorAll('[data-pick-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftText = logTextEl.value;
        const tag = btn.dataset.pickTag;
        if (selectedTags.includes(tag)) {
          selectedTags = selectedTags.filter((t) => t !== tag);
        } else {
          selectedTags.push(tag);
        }
        TC.ui.renderLogbook(root);
      });
    });

    root.querySelector('#log-filter-tag').addEventListener('change', (e) => {
      draftText = logTextEl.value;
      filterTag = e.target.value;
      TC.ui.renderLogbook(root);
    });

    root.querySelector('#logbook-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = logTextEl.value.trim();
      if (!text) return;

      // Also auto-detect any #hashtags typed directly in text
      const inlineMatches = text.match(/#[a-z]+/gi) || [];
      const combinedTags = Array.from(new Set([...selectedTags, ...inlineMatches.map((m) => m.toLowerCase())]));

      const { progressed } = store.addLogEntry(text, combinedTags);
      selectedTags = [];
      draftText = '';
      TC.ui.renderLogbook(root);

      const banner = root.querySelector('#log-auto-banner');
      if (banner && progressed.length) {
        banner.classList.remove('hidden');
        banner.innerHTML = `<strong>Badge Auto-Progress Triggered!</strong><br/>${progressed.slice(0, 4).map(TC.utils.escapeHtml).join('<br/>')}`;
      }
      TC.app.toast(progressed.length ? `Logged! ${progressed.length} badge task(s) updated.` : 'Field entry saved (+15 XP)!');
    });
  };
})(window.TrailCraft);
