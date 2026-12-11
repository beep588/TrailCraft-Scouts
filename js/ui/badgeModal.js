/* 3-Step Badge Modal: 1. Learn (Field Guide) -> 2. Do (Outdoor/Indoor Checklist) -> 3. Verify (3-Q Quiz + Parent PIN) */
(function (TC) {
  TC.ui.openBadgeModal = function (badgeId, initialTier) {
    const badge = TC.data.getBadgeById(badgeId);
    if (!badge) return;

    const backdrop = document.getElementById('modal-backdrop');
    const container = document.getElementById('modal-container');
    const store = TC.engine.store;
    const track = TC.data.getTrackById(badge.trackId);

    let activeStep = 'learn'; // 'learn' | 'do' | 'verify'
    let activeTier = initialTier || 'bronze';
    const quizAnswers = {};
    let quizFeedback = null;
    let promptVerifyBanner = false;

    function close() {
      backdrop.classList.add('hidden');
      backdrop.setAttribute('aria-hidden', 'true');
      TC.app.syncChrome();
      TC.app.renderCurrentView();
    }

    function render() {
      const bp = store.getBadgeProgress(badge.id);
      const ageDiv = store.state.scout.ageDivision || 'trail';
      const ageObj = TC.data.AGE_DIVISIONS.find((a) => a.id === ageDiv) || TC.data.AGE_DIVISIONS[1];
      const tierData = badge.tiers[activeTier];
      const adaptedTasks = TC.data.getAdaptedTasks ? TC.data.getAdaptedTasks(badge, activeTier, ageDiv) : tierData.tasks;
      const adaptedQuiz = TC.data.getAdaptedQuiz ? TC.data.getAdaptedQuiz(badge, ageDiv) : badge.quiz;
      const tierLabel = activeTier.charAt(0).toUpperCase() + activeTier.slice(1);
      const tierEarned = Boolean(bp.earnedTiers[activeTier]);
      const tasksDone = store.areTierTasksDone(badge, activeTier);
      const verified = bp.quizPassed || bp.pinApproved;
      const canClaim = store.canClaimTier(badge, activeTier);
      const prevTierMissing =
        (activeTier === 'silver' && !bp.earnedTiers.bronze) ||
        (activeTier === 'gold' && !bp.earnedTiers.silver);

      const previewTier = tierEarned ? activeTier : store.getHighestEarnedTier(badge.id) || activeTier;

      container.innerHTML = `
        <button type="button" class="modal-close" id="bm-close" aria-label="Close modal">&times;</button>

        <div style="display:flex; align-items:center; gap:16px; flex-wrap:wrap; padding-right:34px;">
          <div>${TC.svg.renderPatch(badge, previewTier, 86)}</div>
          <div style="flex:1; min-width:200px;">
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="pill">${track.name}</span>
              ${badge.isCore ? '<span class="pill pill-core">Core Rank Badge</span>' : ''}
              <span class="pill pill-success">${ageObj.label} (${ageObj.ages})</span>
            </div>
            <h2 style="margin:0; font-family:var(--font-display); font-size:1.5rem;">${TC.utils.escapeHtml(badge.name)}</h2>
            <div class="tier-pips">
              ${['bronze', 'silver', 'gold']
                .map(
                  (tk) =>
                    `<span class="tier-pip ${bp.earnedTiers[tk] ? 'earned-' + tk : ''}">${tk.charAt(0).toUpperCase() + tk.slice(1)}${bp.earnedTiers[tk] ? ' &#10003;' : ''}</span>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <!-- Always-visible Earn Badge banner when ready to claim! -->
        ${
          canClaim
            ? `<div style="margin-top:14px; padding:12px 14px; border-radius:12px; background:var(--amber-soft); border:2px solid var(--amber-accent); display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div style="font-weight:700; font-size:0.92rem; color:var(--ink-primary);">
                  &#9733; All ${tierLabel} tasks &amp; verification complete!
                </div>
                <button type="button" class="btn btn-amber" id="bm-claim-top">
                  &#9733; Earn ${tierLabel} Badge (+${tierData.xp} XP)
                </button>
              </div>`
            : ''
        }

        <!-- 3-Step Flow Navigation -->
        <div class="step-tabs" role="tablist">
          <button type="button" class="step-tab ${activeStep === 'learn' ? 'active' : ''}" data-step="learn">1. Learn</button>
          <button type="button" class="step-tab ${activeStep === 'do' ? 'active' : ''}" data-step="do">2. Do Tasks ${tasksDone ? '&#10003;' : ''}</button>
          <button type="button" class="step-tab ${activeStep === 'verify' ? 'active' : ''}" data-step="verify">3. Verify ${verified ? '&#10003;' : ''}</button>
        </div>

        <!-- Step Body -->
        <div id="bm-body">
          ${
            activeStep === 'learn'
              ? `
            <div class="card card-stitched" style="background:var(--bg-canvas);">
              <h3 class="card-title" style="margin-bottom:8px;">Field Guide Tip Card</h3>
              <p style="margin:0 0 12px; font-size:0.96rem;">${TC.utils.escapeHtml(badge.fieldGuide.summary)}</p>
              <ul style="margin:0 0 14px; padding-left:20px; display:grid; gap:6px; font-size:0.9rem; color:var(--ink-secondary);">
                ${badge.fieldGuide.tips.map((tip) => `<li>${TC.utils.escapeHtml(tip)}</li>`).join('')}
              </ul>
              <div style="padding:10px 12px; border-radius:10px; background:var(--pine-soft); border:1px solid var(--pine-primary); font-size:0.84rem;">
                <strong>Age Division Tip (${ageDiv.toUpperCase()}):</strong> ${TC.utils.escapeHtml(badge.fieldGuide.ageHint[ageDiv] || badge.fieldGuide.ageHint.trail)}
              </div>
              <div style="margin-top:14px; display:flex; justify-content:flex-end;">
                <button type="button" class="btn btn-primary" id="bm-go-do">Next: Do Tasks &rarr;</button>
              </div>
            </div>
          `
              : activeStep === 'do'
              ? `
            <div>
              <div class="filter-bar" style="margin-bottom:12px;">
                ${['bronze', 'silver', 'gold']
                  .map(
                    (tk) =>
                      `<button type="button" class="chip ${activeTier === tk ? 'active' : ''}" data-tier="${tk}" style="text-transform:capitalize;">${tk} (+${badge.tiers[tk].xp} XP)${bp.earnedTiers[tk] ? ' &#10003;' : ''}</button>`
                  )
                  .join('')}
              </div>

              ${
                prevTierMissing
                  ? `<div style="padding:10px 12px; border-radius:10px; background:var(--amber-soft); border:1px solid var(--amber-accent); font-size:0.84rem; margin-bottom:12px;">Earn the previous tier first to unlock claiming <strong>${tierLabel}</strong>, though you can start checking off tasks now!</div>`
                  : ''
              }

              ${adaptedTasks
                .map((task) => {
                  const done = store.isTaskCompleted(badge.id, task);
                  const proof = (bp.taskProofs && bp.taskProofs[task.id]) || null;
                  const logCount = task.logTag ? store.getTagCount(task.logTag) : 0;
                  return `
                    <div class="task-item ${done ? 'completed' : ''}">
                      <label class="task-header" style="cursor:pointer;">
                        <input type="checkbox" class="task-checkbox" data-task-id="${task.id}" ${done ? 'checked' : ''} />
                        <div style="flex:1;">
                          <div style="font-weight:700; font-size:0.95rem;">${TC.utils.escapeHtml(task.title)}</div>
                          ${
                            task.logTag
                              ? `<div style="font-size:0.75rem; color:var(--pine-primary); font-weight:700; margin-top:2px;">Field Logbook Auto-Progress: ${Math.min(logCount, task.logTarget || 1)}/${task.logTarget || 1} entries with ${task.logTag}</div>`
                              : ''
                          }
                          ${
                            task.seniorNote
                              ? `<div style="font-size:0.76rem; color:var(--amber-hover); font-weight:700; margin-top:3px;">&#9733; ${TC.utils.escapeHtml(task.seniorNote)}</div>`
                              : ''
                          }
                        </div>
                      </label>
                      <div class="task-paths">
                        <div class="path-box path-outdoor">
                          <span class="path-label">Outdoor Path</span>
                          ${TC.utils.escapeHtml(task.outdoor)}
                        </div>
                        <div class="path-box path-indoor">
                          <span class="path-label">Indoor / Urban Path</span>
                          ${TC.utils.escapeHtml(task.indoor)}
                        </div>
                      </div>
                      <div style="margin-top:8px; padding-left:30px; display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                        <input type="text" class="text-input" data-proof-input="${task.id}" value="${TC.utils.escapeHtml(proof ? proof.note : '')}" placeholder="Tell how you did it (e.g. tied 3 knots in 40 sec)..." style="flex:1; min-width:170px; padding:6px 10px; font-size:0.8rem;" />
                        <button type="button" class="btn btn-secondary btn-sm" data-proof-save="${task.id}" data-proof-path="outdoor">&#10003; Did Outdoor</button>
                        <button type="button" class="btn btn-secondary btn-sm" data-proof-save="${task.id}" data-proof-path="indoor">&#10003; Did Indoor</button>
                      </div>
                    </div>
                  `;
                })
                .join('')}

              <div style="margin-top:14px; padding:14px; border-radius:12px; background:var(--bg-canvas); border:1.5px solid var(--border-color); display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                <span style="font-size:0.86rem; color:var(--ink-secondary);">
                  ${
                    tierEarned
                      ? `<strong style="color:var(--success);">&#10003; You earned the ${tierLabel} Badge!</strong>`
                      : tasksDone
                      ? verified
                        ? `<strong>All ${tierLabel} tasks done!</strong> Click the button to earn your patch.`
                        : `<strong>All ${tierLabel} tasks done!</strong> Take the 3-question quiz (or get a Parent PIN) to earn your badge.`
                      : 'Check off each task above (Outdoor OR Indoor/Urban path counts!).'
                  }
                </span>

                ${
                  tierEarned
                    ? `<div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                        <span class="pill pill-success">&#10003; ${tierLabel} Earned!</span>
                        <button type="button" class="btn btn-primary btn-sm" id="bm-view-my-badges">See in My Badges &rarr;</button>
                      </div>`
                    : canClaim
                    ? `<button type="button" class="btn btn-amber" id="bm-claim-tier">&#9733; Earn ${tierLabel} Badge (+${tierData.xp} XP)!</button>`
                    : `<button type="button" class="btn btn-secondary btn-sm" id="bm-go-verify">Bonus Quiz (+50 XP) &rarr;</button>`
                }
              </div>
            </div>
          `
              : `
            <div style="display:grid; gap:16px;">
              ${
                promptVerifyBanner && !verified
                  ? `<div style="padding:10px 14px; border-radius:10px; background:var(--amber-soft); border:1.5px solid var(--amber-accent); font-size:0.88rem; font-weight:700;">
                      Almost there! Pass this quick 3-question quiz (2/3) OR have a parent enter their 4-digit PIN to unlock your ${tierLabel} Badge!
                    </div>`
                  : ''
              }

              <!-- 3-Question Field Quiz -->
              <div class="card" style="background:var(--bg-canvas);">
                <div class="card-header">
                  <h3 class="card-title">3-Question Field Quiz</h3>
                  ${bp.quizPassed ? '<span class="pill pill-success">&#10003; Quiz Passed</span>' : '<span class="pill">Score 2/3 or higher</span>'}
                </div>

                ${adaptedQuiz
                  .map(
                    (q, qIdx) => `
                  <div class="quiz-question">
                    <div style="font-weight:700; font-size:0.92rem; margin-bottom:6px;">${qIdx + 1}. ${TC.utils.escapeHtml(q.question)}</div>
                    ${q.options
                      .map(
                        (opt, oIdx) => `
                      <label class="quiz-option">
                        <input type="radio" name="bm-q-${qIdx}" value="${oIdx}" ${quizAnswers[qIdx] === oIdx ? 'checked' : ''} />
                        <span>${TC.utils.escapeHtml(opt)}</span>
                      </label>
                    `
                      )
                      .join('')}
                    ${
                      quizFeedback
                        ? `<div style="margin-top:6px; font-size:0.78rem; color:${quizAnswers[qIdx] === q.answerIndex ? 'var(--success)' : 'var(--danger)'}; font-weight:700;">
                            ${quizAnswers[qIdx] === q.answerIndex ? '&#10003; Correct! ' : '&#10007; Not quite — '}${TC.utils.escapeHtml(q.explanation)}
                          </div>`
                        : ''
                    }
                  </div>
                `
                  )
                  .join('')}

                <button type="button" class="btn btn-primary" id="bm-submit-quiz">Submit Field Quiz</button>
              </div>

              <!-- Optional Parent / Den Leader PIN Stamp -->
              <div class="card" style="background:var(--bg-canvas);">
                <div class="card-header">
                  <h3 class="card-title">Parent / Den Leader PIN Approval</h3>
                  ${bp.pinApproved ? '<span class="stamp-seal">&#10003; Parent Approved</span>' : ''}
                </div>
                <p style="margin:0 0 10px; font-size:0.84rem; color:var(--ink-secondary);">Optional: A parent or Den Leader can enter their 4-digit PIN to stamp this badge as verified.</p>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <input type="password" inputmode="numeric" maxlength="4" id="bm-pin-input" class="text-input" style="max-width:190px;" placeholder="4-digit PIN" />
                  <button type="button" class="btn btn-secondary btn-sm" id="bm-pin-btn">Apply Approval Stamp</button>
                </div>
              </div>

              ${
                canClaim
                  ? `<button type="button" class="btn btn-amber" id="bm-claim-tier-verify" style="width:100%; padding:14px; font-size:1.02rem;">
                      &#9733; Earn ${tierLabel} Badge (+${tierData.xp} XP)!
                    </button>`
                  : tierEarned
                  ? `<div style="text-align:center; padding:12px; border-radius:10px; background:var(--success-soft); color:var(--success); font-weight:700;">&#10003; ${tierLabel} Badge Earned &amp; Added to Your Virtual Sash!</div>`
                  : verified && !tasksDone
                  ? `<div style="text-align:center; font-size:0.86rem; color:var(--ink-secondary);">Verified! Now check off your <strong>${tierLabel}</strong> tasks on Step 2 to earn your badge.</div>`
                  : ''
              }
            </div>
          `
          }
        </div>
      `;

      container.querySelector('#bm-close').addEventListener('click', close);
      container.querySelectorAll('[data-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeStep = btn.dataset.step;
          render();
        });
      });

      const goDo = container.querySelector('#bm-go-do');
      if (goDo) goDo.addEventListener('click', () => { activeStep = 'do'; render(); });

      const goVerify = container.querySelector('#bm-go-verify');
      if (goVerify) goVerify.addEventListener('click', () => { activeStep = 'verify'; render(); });

      const earnNeedsVerify = container.querySelector('#bm-earn-needs-verify');
      if (earnNeedsVerify) {
        earnNeedsVerify.addEventListener('click', () => {
          promptVerifyBanner = true;
          activeStep = 'verify';
          render();
        });
      }

      container.querySelectorAll('[data-tier]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTier = btn.dataset.tier;
          render();
        });
      });

      const viewMyBadges = container.querySelector('#bm-view-my-badges');
      if (viewMyBadges) {
        viewMyBadges.addEventListener('click', () => {
          close();
          TC.app.navigate('sash');
        });
      }

      container.querySelectorAll('[data-task-id]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const awarded = store.toggleTask(badge.id, cb.dataset.taskId);
          if (awarded && TC.ui.celebrate) {
            TC.ui.celebrate(`Badge Earned! ${awarded.badge.name} (${awarded.tier.toUpperCase()}) unlocked in My Badges! (+${awarded.xp} XP)`);
          }
          render();
        });
      });

      container.querySelectorAll('[data-proof-save]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.dataset.proofSave;
          const pathChoice = btn.dataset.proofPath;
          const noteInput = container.querySelector(`[data-proof-input="${tid}"]`);
          const awarded = store.recordTaskProof(badge.id, tid, pathChoice, noteInput ? noteInput.value : '');
          if (awarded && TC.ui.celebrate) {
            TC.ui.celebrate(`Badge Earned! ${awarded.badge.name} (${awarded.tier.toUpperCase()}) unlocked in My Badges! (+${awarded.xp} XP)`);
          } else {
            TC.app.toast(`Task completed (${pathChoice === 'outdoor' ? 'Outdoor' : 'Indoor'} Path)!`);
          }
          render();
        });
      });

      adaptedQuiz.forEach((_, qIdx) => {
        container.querySelectorAll(`input[name="bm-q-${qIdx}"]`).forEach((radio) => {
          radio.addEventListener('change', (e) => {
            quizAnswers[qIdx] = Number(e.target.value);
          });
        });
      });

      const submitQuizBtn = container.querySelector('#bm-submit-quiz');
      if (submitQuizBtn) {
        submitQuizBtn.addEventListener('click', () => {
          let score = 0;
          adaptedQuiz.forEach((q, idx) => {
            if (quizAnswers[idx] === q.answerIndex) score += 1;
          });
          quizFeedback = { score };
          if (score >= 2) {
            store.markQuizPassed(badge.id);
            TC.app.toast(`Field Quiz Passed (${score}/3)! +50 Bonus XP!`);
          } else {
            TC.app.toast(`Scored ${score}/3 — review the explanations and try again!`);
          }
          render();
        });
      }

      const pinBtn = container.querySelector('#bm-pin-btn');
      if (pinBtn) {
        pinBtn.addEventListener('click', () => {
          const val = container.querySelector('#bm-pin-input').value.trim();
          const res = store.approveWithPin(badge.id, val);
          TC.app.toast(res.message);
          if (res.ok) render();
        });
      }

      function handleClaim() {
        if (store.claimTier(badge.id, activeTier)) {
          if (TC.ui.celebrate) {
            TC.ui.celebrate(`Badge Earned! ${badge.name} (${tierLabel}) added to your Virtual Sash!`);
          } else {
            TC.app.toast(`Badge Earned! ${badge.name} (${tierLabel}) added to your Virtual Sash!`);
          }
          TC.app.syncChrome();
          render();
        }
      }

      ['#bm-claim-top', '#bm-claim-tier', '#bm-claim-tier-verify'].forEach((sel) => {
        const el = container.querySelector(sel);
        if (el) el.addEventListener('click', handleClaim);
      });
    }

    backdrop.onclick = (e) => {
      if (e.target === backdrop) close();
    };

    render();
    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
  };
})(window.TrailCraft);
