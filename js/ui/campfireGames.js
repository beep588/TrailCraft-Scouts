/* Screen 6: Scout Training Grounds — 3 Hands-On Scouting Mini-Games */
(function (TC) {
  let activeGame = 'pack'; // 'pack' | 'morse' | 'compass'

  // ==================== GAME 1: Pack the Scout Essentials ====================
  const PACK_ITEMS = [
    { id: 'water', name: 'Water Bottle', icon: '💧', essential: true, tip: 'Always carry water to stay hydrated!' },
    { id: 'firstaid', name: 'Mini First-Aid Kit', icon: '🩹', essential: true, tip: 'Essential for scrapes and blisters.' },
    { id: 'flashlight', name: 'Flashlight', icon: '🔦', essential: true, tip: 'Lights your way if it gets dark.' },
    { id: 'whistle', name: 'Safety Whistle', icon: '📣', essential: true, tip: '3 short blasts = universal Scout help signal!' },
    { id: 'snack', name: 'Trail Mix Snack', icon: '🥜', essential: true, tip: 'Keeps your energy steady on the trail.' },
    { id: 'compass', name: 'Map & Compass', icon: '🧭', essential: true, tip: 'Helps you stay found anywhere.' },
    { id: 'rain', name: 'Rain Poncho', icon: '🧥', essential: true, tip: 'Weather can change fast—be prepared!' },
    { id: 'bowling', name: 'Bowling Ball', icon: '🎳', essential: false, tip: 'Way too heavy for a Scout daypack!' },
    { id: 'tv', name: 'Living Room TV', icon: '📺', essential: false, tip: 'Leave big screens at home!' },
    { id: 'icecream', name: 'Melting Ice Cream', icon: '🍦', essential: false, tip: 'Sticky mess in a backpack!' },
    { id: 'pillow', name: 'Giant Sofa Cushion', icon: '🛋️', essential: false, tip: 'Takes up the whole pack!' },
    { id: 'console', name: 'Plug-In Game Console', icon: '🎮', essential: false, tip: 'No wall outlets on the trail!' }
  ];

  // ==================== GAME 2: Morse Code Flashlight ====================
  const MORSE_MAP = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....',
    I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.',
    Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
    Y: '-.--', Z: '--..'
  };

  const MORSE_WORDS = [
    { word: 'SOS', hint: 'Universal Scout emergency signal (3 dots, 3 dashes, 3 dots)' },
    { word: 'CAMP', hint: 'Where scouts pitch tents and gather round the fire' },
    { word: 'HIKE', hint: 'A trail walk adventure' },
    { word: 'WOLF', hint: 'A classic Cub Scout den animal' },
    { word: 'PINE', hint: 'An evergreen forest tree' },
    { word: 'STAR', hint: 'Shines in the night sky above camp' }
  ];

  // ==================== GAME 3: Compass Trail Quest ====================
  const COMPASS_QUESTIONS = [
    { q: 'You are facing NORTH and make a 90° turn to your RIGHT. Which direction are you facing now?', options: ['East', 'West', 'South'], ans: 0, explain: 'Clockwise from North is East (Never Eat Soggy Waffles)!' },
    { q: 'It is early morning and the rising sun is straight in front of you. Which way are you facing?', options: ['West', 'East', 'North'], ans: 1, explain: 'The sun always rises in the East!' },
    { q: 'You walk 20 steps SOUTH, then turn completely around (180°) to head back to camp. Which way are you walking?', options: ['North', 'East', 'West'], ans: 0, explain: 'The opposite of South is North.' },
    { q: 'You are facing WEST and turn 90° to your LEFT. Which direction are you facing?', options: ['North', 'South', 'East'], ans: 1, explain: 'Counter-clockwise from West brings you to South.' },
    { q: 'Late afternoon: the setting sun is on your RIGHT shoulder. Which way are you walking?', options: ['South', 'North', 'East'], ans: 1, explain: 'If West (sunset) is to your right, you are facing South—wait: North has West on your LEFT, South has West on your RIGHT! Let’s check: facing South puts West on your right!' },
    { q: 'What direction is halfway between North and East?', options: ['Northeast (NE)', 'Northwest (NW)', 'Southeast (SE)'], ans: 0, explain: 'Northeast (45°) sits right between North and East.' }
  ];
  // Fix Q5 answer index accurately: facing South puts West (sunset) on your right!
  COMPASS_QUESTIONS[4].ans = 0;
  COMPASS_QUESTIONS[4].explain = 'When facing South, East is on your left and West (the setting sun) is on your right!';

  const MORSE_WORDS_JUNIOR = [
    { word: 'HI', hint: 'A friendly 2-letter greeting!' },
    { word: 'SOS', hint: '3 dots, 3 dashes, 3 dots — Scout help signal!' },
    { word: 'SUN', hint: 'Big bright daytime star in the sky' },
    { word: 'DOG', hint: 'A furry barking pet' },
    { word: 'BUG', hint: 'A tiny 6-legged creature in the grass' }
  ];

  const COMPASS_QUESTIONS_JUNIOR = [
    { q: 'Look at the compass picture! What letter is at the TOP?', options: ['N (North)', 'S (South)', 'E (East)'], ans: 0, explain: 'N stands for North—right at the top!' },
    { q: 'What letter is at the BOTTOM of the compass?', options: ['N (North)', 'S (South)', 'W (West)'], ans: 1, explain: 'S stands for South—at the bottom!' },
    { q: 'Where does the Sun come up every morning?', options: ['East (E)', 'Underground', 'North (N)'], ans: 0, explain: 'The Sun rises in the East every morning!' },
    { q: 'Which direction is the OPPOSITE of North?', options: ['South (S)', 'East (E)', 'Up'], ans: 0, explain: 'North and South are opposites!' },
    { q: 'What letter is on the RIGHT side of the compass?', options: ['E (East)', 'W (West)', 'S (South)'], ans: 0, explain: 'E (East) sits on the right side!' }
  ];

  let packSelected = new Set();
  let packResult = null;

  let morseIdx = 0;
  let morseFeedback = '';
  let morseFlashing = false;
  let customTapCode = '';

  let compassIdx = 0;
  let compassScore = 0;
  let compassFeedback = '';
  let compassFinished = false;

  TC.ui.renderCampfireGames = function (root) {
    const store = TC.engine.store;

    function wordToMorse(w) {
      return w.split('').map((ch) => MORSE_MAP[ch] || '').join(' / ');
    }

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Scout Training Grounds</h1>
          <p class="page-subtitle">Practice real scouting skills with hands-on games—pack your essentials, signal in Morse code, and navigate by compass for bonus XP!</p>
        </div>
        <button type="button" class="btn btn-amber btn-sm" id="sg-bored-btn">&#9889; Spin Random Real-World Challenge</button>
      </div>

      <div class="filter-bar">
        <button type="button" class="chip ${activeGame === 'pack' ? 'active' : ''}" data-game="pack">&#127890; Pack the Scout Essentials</button>
        <button type="button" class="chip ${activeGame === 'morse' ? 'active' : ''}" data-game="morse">&#128294; Morse Code Flashlight</button>
        <button type="button" class="chip ${activeGame === 'compass' ? 'active' : ''}" data-game="compass">&#129517; Compass Trail Quest</button>
      </div>

      <div id="sg-stage"></div>
    `;

    root.querySelector('#sg-bored-btn').addEventListener('click', () => TC.ui.openBoredModal());
    root.querySelectorAll('[data-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGame = btn.dataset.game;
        TC.ui.renderCampfireGames(root);
      });
    });

    const stage = root.querySelector('#sg-stage');

    if (activeGame === 'pack') {
      const essentialCount = PACK_ITEMS.filter((i) => i.essential).length;
      stage.innerHTML = `
        <section class="card">
          <div class="card-header" style="flex-wrap:wrap;">
            <div>
              <h2 class="card-title">Pack Your Scout Daypack!</h2>
              <p style="margin:4px 0 0; font-size:0.88rem; color:var(--ink-secondary);">Tap the <strong>${essentialCount} real Scout Essentials</strong> you need for an expedition—leave the silly junk behind!</p>
            </div>
            <span class="pill pill-core">Selected: ${packSelected.size} / ${essentialCount}</span>
          </div>

          <div class="grid-4" style="margin-bottom:16px;">
            ${PACK_ITEMS.map((item) => {
              const picked = packSelected.has(item.id);
              return `
                <button type="button" class="card" data-pack-id="${item.id}" style="padding:12px; text-align:center; cursor:pointer; border-width:2px; ${picked ? 'border-color:var(--pine-primary); background:var(--pine-soft);' : ''}">
                  <div style="font-size:1.8rem; margin-bottom:4px;">${item.icon}</div>
                  <div style="font-weight:700; font-size:0.86rem;">${item.name}</div>
                  <div style="font-size:0.72rem; color:var(--ink-muted); margin-top:2px;">${picked ? '&#10003; In Pack' : 'Tap to pack'}</div>
                </button>
              `;
            }).join('')}
          </div>

          ${
            packResult
              ? `<div style="padding:12px 14px; border-radius:10px; margin-bottom:14px; background:${packResult.won ? 'var(--success-soft)' : 'var(--amber-soft)'}; border:1.5px solid ${packResult.won ? 'var(--success)' : 'var(--amber-accent)'}; font-size:0.88rem;">
                  <strong>${packResult.title}</strong><br/>${packResult.detail}
                </div>`
              : ''
          }

          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="pack-check-btn">Inspect My Daypack!</button>
            <button type="button" class="btn btn-secondary" id="pack-reset-btn">Empty Pack</button>
          </div>
        </section>
      `;

      stage.querySelectorAll('[data-pack-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.packId;
          if (packSelected.has(id)) packSelected.delete(id);
          else packSelected.add(id);
          packResult = null;
          TC.ui.renderCampfireGames(root);
        });
      });

      stage.querySelector('#pack-reset-btn').addEventListener('click', () => {
        packSelected = new Set();
        packResult = null;
        TC.ui.renderCampfireGames(root);
      });

      stage.querySelector('#pack-check-btn').addEventListener('click', () => {
        const pickedItems = PACK_ITEMS.filter((i) => packSelected.has(i.id));
        const wrong = pickedItems.filter((i) => !i.essential);
        const missing = PACK_ITEMS.filter((i) => i.essential && !packSelected.has(i.id));

        if (wrong.length === 0 && missing.length === 0) {
          packResult = {
            won: true,
            title: '&#9733; Master Packer! +30 XP Earned!',
            detail: 'You packed all 7 Scout Essentials with zero junk—you are truly Be Prepared!'
          };
          store.awardGameXp('Pack the Scout Essentials', 30, '#camping');
          TC.ui.celebrate('Scout Pack Mastered! +30 XP');
        } else {
          const tips = [];
          if (wrong.length) tips.push(`Leave behind: ${wrong.map((w) => `${w.name} (${w.tip})`).join(', ')}`);
          if (missing.length) tips.push(`Still missing: ${missing.map((m) => m.name).join(', ')}`);
          packResult = {
            won: false,
            title: 'Almost ready for the trail!',
            detail: tips.join(' | ')
          };
        }
        TC.ui.renderCampfireGames(root);
      });
    } else if (activeGame === 'morse') {
      const isJunior = store.state.scout.ageDivision === 'junior';
      const wordPool = isJunior ? MORSE_WORDS_JUNIOR : MORSE_WORDS;
      const target = wordPool[morseIdx % wordPool.length];
      const morseString = wordToMorse(target.word);

      stage.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <section class="card">
            <div class="card-header">
              <h2 class="card-title">Decode the Campfire Signal</h2>
              <span class="pill pill-core">Word ${(morseIdx % wordPool.length) + 1} of ${wordPool.length}${isJunior ? ' (Junior)' : ''}</span>
            </div>

            <div style="text-align:center; padding:18px; border-radius:14px; background:#141D18; color:#F5F0E6; margin-bottom:14px;">
              <div id="morse-lamp" style="width:68px; height:68px; margin:0 auto 12px; border-radius:50%; background:#2C3A32; border:3px solid #4C5F53; transition:all 0.08s ease;"></div>
              <div style="font-family:var(--font-mono); font-size:1.45rem; letter-spacing:0.14em; color:#F0B429;">${morseString}</div>
              <div style="font-size:0.78rem; opacity:0.8; margin-top:6px;">Hint: ${target.hint}</div>
              <button type="button" class="btn btn-amber btn-sm" id="morse-flash-btn" style="margin-top:10px;">
                &#128294; Flash Signal on Flashlight
              </button>
            </div>

            <form id="morse-guess-form" style="display:flex; gap:8px;">
              <input id="morse-guess-input" type="text" class="text-input" placeholder="Type the decoded word..." style="text-transform:uppercase;" autocomplete="off" />
              <button type="submit" class="btn btn-primary">Decode (+30 XP)</button>
            </form>

            ${morseFeedback ? `<div style="margin-top:10px; font-weight:700; font-size:0.86rem; color:var(--pine-primary);">${morseFeedback}</div>` : ''}
          </section>

          <section class="card">
            <h3 class="card-title" style="margin-bottom:8px;">Interactive Flashlight Tapper &amp; Key</h3>
            <p style="margin:0 0 10px; font-size:0.84rem; color:var(--ink-secondary);">Tap DOT (.) or DASH (-) to practice your own secret Morse signals!</p>
            <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="morse-dot-btn">&bull; DOT (.)</button>
              <button type="button" class="btn btn-amber btn-sm" id="morse-dash-btn">&mdash; DASH (-)</button>
              <button type="button" class="btn btn-secondary btn-sm" id="morse-space-btn">Space</button>
              <button type="button" class="btn btn-ghost btn-sm" id="morse-clear-btn">Clear</button>
            </div>
            <div style="font-family:var(--font-mono); font-size:1.25rem; padding:10px 12px; border-radius:10px; background:var(--bg-canvas); border:1.5px solid var(--border-color); min-height:46px; margin-bottom:12px;">
              ${TC.utils.escapeHtml(customTapCode || '... --- ...')}
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(66px, 1fr)); gap:5px; font-family:var(--font-mono); font-size:0.74rem;">
              ${Object.entries(MORSE_MAP)
                .map(([k, v]) => `<div style="padding:4px 6px; border-radius:6px; background:var(--bg-canvas); border:1px solid var(--border-color);"><strong>${k}</strong> ${v}</div>`)
                .join('')}
            </div>
          </section>
        </div>
      `;

      stage.querySelector('#morse-flash-btn').addEventListener('click', () => {
        if (morseFlashing) return;
        morseFlashing = true;
        const lamp = stage.querySelector('#morse-lamp');
        const symbols = morseString.split('');
        let t = 0;
        symbols.forEach((sym) => {
          if (sym === '.' || sym === '-') {
            const onMs = sym === '.' ? 180 : 480;
            setTimeout(() => {
              if (lamp) {
                lamp.style.background = '#FFE680';
                lamp.style.boxShadow = '0 0 28px #F0B429';
              }
            }, t);
            t += onMs;
            setTimeout(() => {
              if (lamp) {
                lamp.style.background = '#2C3A32';
                lamp.style.boxShadow = 'none';
              }
            }, t);
            t += 160;
          } else {
            t += 260;
          }
        });
        setTimeout(() => { morseFlashing = false; }, t + 50);
      });

      stage.querySelector('#morse-guess-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const guess = stage.querySelector('#morse-guess-input').value.trim().toUpperCase();
        if (guess === target.word) {
          morseFeedback = `&#10003; Spot on! "${target.word}" decoded! +30 XP!`;
          store.awardGameXp(`Morse Code (${target.word})`, 30, '#coding');
          TC.ui.celebrate(`Morse Decoded: ${target.word}! +30 XP`);
          morseIdx += 1;
        } else {
          morseFeedback = `Not quite "${guess}"—check the Morse chart on the right and try again!`;
        }
        TC.ui.renderCampfireGames(root);
      });

      stage.querySelector('#morse-dot-btn').addEventListener('click', () => { customTapCode += '.'; TC.ui.renderCampfireGames(root); });
      stage.querySelector('#morse-dash-btn').addEventListener('click', () => { customTapCode += '-'; TC.ui.renderCampfireGames(root); });
      stage.querySelector('#morse-space-btn').addEventListener('click', () => { customTapCode += ' / '; TC.ui.renderCampfireGames(root); });
      stage.querySelector('#morse-clear-btn').addEventListener('click', () => { customTapCode = ''; TC.ui.renderCampfireGames(root); });
    } else {
      // GAME 3: Compass Trail Quest (Age-Adapted!)
      const isJunior = store.state.scout.ageDivision === 'junior';
      const qPool = isJunior ? COMPASS_QUESTIONS_JUNIOR : COMPASS_QUESTIONS;
      const cq = qPool[compassIdx % qPool.length];
      stage.innerHTML = `
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Compass Trail Quest ${isJunior ? '(Junior Mode)' : ''}</h2>
            <span class="pill pill-core">Score: ${compassScore} / ${qPool.length}</span>
          </div>

          <div class="grid-2" style="align-items:center;">
            <div style="text-align:center;">
              <svg viewBox="0 0 160 160" width="160" height="160" aria-label="Compass Rose">
                <circle cx="80" cy="80" r="72" fill="var(--bg-canvas)" stroke="var(--pine-primary)" stroke-width="4"/>
                <circle cx="80" cy="80" r="62" fill="none" stroke="var(--border-stitch)" stroke-width="1.5" stroke-dasharray="4 3"/>
                <text x="80" y="25" text-anchor="middle" font-weight="800" font-size="16" fill="var(--amber-accent)">N</text>
                <text x="140" y="85" text-anchor="middle" font-weight="800" font-size="15" fill="var(--ink-primary)">E</text>
                <text x="80" y="146" text-anchor="middle" font-weight="800" font-size="15" fill="var(--ink-primary)">S</text>
                <text x="20" y="85" text-anchor="middle" font-weight="800" font-size="15" fill="var(--ink-primary)">W</text>
                <polygon points="80,34 90,80 80,74 70,80" fill="#D46B23"/>
                <polygon points="80,126 90,80 80,86 70,80" fill="#245338"/>
                <circle cx="80" cy="80" r="5" fill="#F5F0E6" stroke="#1F261E" stroke-width="2"/>
              </svg>
              <div style="font-size:0.78rem; color:var(--ink-muted); margin-top:4px;">Tip: Clockwise = Never Eat Soggy Waffles (N &rarr; E &rarr; S &rarr; W)</div>
            </div>

            <div>
              ${
                compassFinished
                  ? `<div style="text-align:center; padding:18px;">
                      <h3 class="card-title">Trail Quest Complete!</h3>
                      <p style="font-size:1rem; margin:8px 0 14px;">You navigated <strong>${compassScore} / ${qPool.length}</strong> bearings!</p>
                      <button type="button" class="btn btn-primary" id="compass-restart">Play Trail Quest Again</button>
                    </div>`
                  : `
                <div style="font-size:0.78rem; font-weight:700; color:var(--amber-accent); margin-bottom:4px;">Trail Bearing ${compassIdx + 1} of ${qPool.length}</div>
                <h3 style="margin:0 0 12px; font-size:1.05rem;">${cq.q}</h3>
                <div style="display:grid; gap:8px; margin-bottom:12px;">
                  ${cq.options.map((opt, idx) => `<button type="button" class="btn btn-secondary" data-compass-opt="${idx}" style="justify-content:flex-start;">${opt}</button>`).join('')}
                </div>
                ${compassFeedback ? `<div style="font-size:0.84rem; font-weight:700; color:var(--pine-primary);">${compassFeedback}</div>` : ''}
              `
              }
            </div>
          </div>
        </section>
      `;

      const restartBtn = stage.querySelector('#compass-restart');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          compassIdx = 0;
          compassScore = 0;
          compassFeedback = '';
          compassFinished = false;
          TC.ui.renderCampfireGames(root);
        });
      }

      stage.querySelectorAll('[data-compass-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.dataset.compassOpt);
          if (picked === cq.ans) {
            compassScore += 1;
            compassFeedback = `&#10003; Right on bearing! ${cq.explain}`;
          } else {
            compassFeedback = `&#10007; Close! ${cq.explain}`;
          }
          if (compassIdx + 1 >= qPool.length) {
            compassFinished = true;
            if (compassScore >= 3) {
              store.awardGameXp('Compass Trail Quest', 30, '#camping');
              TC.ui.celebrate(`Navigator Pro (${compassScore}/${qPool.length})! +30 XP`);
            }
          } else {
            compassIdx += 1;
          }
          TC.ui.renderCampfireGames(root);
        });
      });
    }
  };
})(window.TrailCraft);
