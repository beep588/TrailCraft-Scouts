/* Campfire Confetti Burst & Synthesized Scout Fanfare (Zero External Audio/Images) */
(function (TC) {
  function playFanfare() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      // Cheerful 4-note Scout bugle arpeggio (C5 - E5 - G5 - C6)
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.3);
      });
    } catch (e) {
      // AudioContext blocked or unavailable—visual confetti still runs
    }
  }

  TC.ui.celebrate = function (headline) {
    playFanfare();
    const colors = ['#245338', '#D46B23', '#E0A419', '#4C9A6C', '#F5F0E6', '#1D566E'];
    const burst = document.createElement('div');
    burst.className = 'confetti-layer';
    burst.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < 42; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      const left = Math.random() * 100;
      const delay = Math.random() * 0.25;
      const dur = 1.1 + Math.random() * 0.9;
      const size = 7 + Math.random() * 6;
      p.style.left = left + '%';
      p.style.width = size + 'px';
      p.style.height = (size * 0.65) + 'px';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = delay + 's';
      p.style.animationDuration = dur + 's';
      burst.appendChild(p);
    }

    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 2400);

    if (headline && TC.app && TC.app.toast) {
      TC.app.toast(headline);
    }
  };
})(window.TrailCraft);
