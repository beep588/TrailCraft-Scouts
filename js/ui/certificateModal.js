/* Viewable & Printable Rank Certificate Modal */
(function (TC) {
  TC.ui.openCertificateModal = function (rank) {
    const backdrop = document.getElementById('certificate-backdrop');
    const container = document.getElementById('certificate-container');
    const store = TC.engine.store;
    const stats = store.getStats();

    function close() {
      backdrop.classList.add('hidden');
      backdrop.setAttribute('aria-hidden', 'true');
    }

    container.innerHTML = `
      <button type="button" class="modal-close no-print" id="cert-close" aria-label="Close certificate">&times;</button>

      <div class="certificate-frame">
        <div style="font-size:0.78rem; font-weight:800; letter-spacing:0.18em; text-transform:uppercase; color:#D46B23;">
          TrailCraft Scouts &middot; Official Advancement Record
        </div>
        <h2 class="certificate-title">Certificate of Rank</h2>
        <div style="margin:14px 0;">
          ${TC.svg.renderRankEmblem(rank, 96, true)}
        </div>
        <p style="margin:0; font-size:0.95rem; color:#4C5749;">This certifies that</p>
        <div style="font-family:var(--font-display); font-size:1.85rem; font-weight:700; margin:6px 0; color:#1F261E;">
          ${TC.utils.escapeHtml(store.state.scout.username || 'TrailCraft Scout')}
        </div>
        <p style="margin:0 0 12px; font-size:0.95rem; color:#4C5749;">has earned the honored TrailCraft Rank of</p>
        <div style="display:inline-block; padding:6px 22px; border-radius:999px; background:#245338; color:#F5F0E6; font-family:var(--font-display); font-size:1.3rem; font-weight:700;">
          ${TC.utils.escapeHtml(rank.name)}
        </div>
        <p style="margin:14px auto 22px; max-width:460px; font-style:italic; font-size:0.9rem; color:#4C5749;">
          "${TC.utils.escapeHtml(rank.motto)}"
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; max-width:480px; margin:0 auto; text-align:center; font-size:0.82rem;">
          <div>
            <div style="border-bottom:1.5px solid #245338; padding-bottom:4px; font-weight:700;">${TC.utils.formatDate(new Date().toISOString())}</div>
            <div style="color:#6C7768; margin-top:4px;">Date Awarded (${stats.totalPatches} Patches &middot; ${stats.totalXp} XP)</div>
          </div>
          <div>
            <div style="border-bottom:1.5px solid #245338; padding-bottom:4px; font-weight:700;">&nbsp;</div>
            <div style="color:#6C7768; margin-top:4px;">Parent / Den Leader Signature</div>
          </div>
        </div>
      </div>

      <div class="no-print" style="display:flex; justify-content:flex-end; gap:10px; margin-top:16px;">
        <button type="button" class="btn btn-secondary" id="cert-close-btn">Close</button>
        <button type="button" class="btn btn-primary" id="cert-print-btn">Print Certificate</button>
      </div>
    `;

    container.querySelector('#cert-close').addEventListener('click', close);
    container.querySelector('#cert-close-btn').addEventListener('click', close);
    container.querySelector('#cert-print-btn').addEventListener('click', () => window.print());
    backdrop.onclick = (e) => {
      if (e.target === backdrop) close();
    };

    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
  };
})(window.TrailCraft);
