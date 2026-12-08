/* Procedural SVG Scout Avatar Customizer (Hat, Neckerchief, Uniform Shirt, Skin & Hair) */
(function (TC) {
  TC.svg.AVATAR_OPTIONS = {
    hats: [
      { id: 'ranger', label: 'Ranger Hat' },
      { id: 'cap', label: 'Scout Cap' },
      { id: 'beanie', label: 'Camp Beanie' },
      { id: 'boonie', label: 'Trail Boonie' },
      { id: 'none', label: 'No Hat' }
    ],
    neckerchiefs: [
      { id: '#D46B23', label: 'Campfire Amber' },
      { id: '#1D566E', label: 'River Teal' },
      { id: '#8A3B28', label: 'Canyon Red' },
      { id: '#E0A419', label: 'Sun Gold' },
      { id: '#245338', label: 'Pine Green' },
      { id: '#233B5D', label: 'Sky Navy' }
    ],
    shirts: [
      { id: '#C9B38C', label: 'Classic Khaki' },
      { id: '#2F5D3A', label: 'Forest Pine' },
      { id: '#233B5D', label: 'Explorer Navy' },
      { id: '#4B5563', label: 'Granite Slate' }
    ],
    skins: [
      { id: '#F7D7B5', label: 'Light' },
      { id: '#E0AC69', label: 'Warm Tan' },
      { id: '#C68642', label: 'Bronze' },
      { id: '#8D5524', label: 'Deep Brown' },
      { id: '#5C3317', label: 'Rich Espresso' }
    ],
    hairs: [
      { id: '#2B1E17', label: 'Dark Brown' },
      { id: '#171717', label: 'Black' },
      { id: '#7A4B2A', label: 'Chestnut' },
      { id: '#C9974C', label: 'Sandy Blonde' },
      { id: '#9C4221', label: 'Auburn' }
    ]
  };

  function renderHat(hat, hair) {
    if (hat === 'ranger') {
      return `
        <ellipse cx="50" cy="30" rx="34" ry="6.5" fill="#6F5336" stroke="#47331E" stroke-width="2"/>
        <path d="M28 29 L35 12 Q50 17 65 12 L72 29 Z" fill="#826240" stroke="#47331E" stroke-width="2" stroke-linejoin="round"/>
        <rect x="29" y="25" width="42" height="4.5" fill="#245338"/>
      `;
    }
    if (hat === 'cap') {
      return `
        <path d="M26 32 C26 16 74 16 74 32 Z" fill="#245338" stroke="#163322" stroke-width="2"/>
        <path d="M25 32 Q52 26 82 33 Q64 36 25 32 Z" fill="#1B402A" stroke="#163322" stroke-width="1.5"/>
        <circle cx="50" cy="24" r="3.2" fill="#E0A419"/>
      `;
    }
    if (hat === 'beanie') {
      return `
        <path d="M26 34 C26 14 74 14 74 34 Z" fill="#B54A24" stroke="#7A2E14" stroke-width="2"/>
        <rect x="24" y="28" width="52" height="8" rx="4" fill="#D46B23" stroke="#7A2E14" stroke-width="1.8"/>
        <circle cx="50" cy="13" r="4.5" fill="#E0A419"/>
      `;
    }
    if (hat === 'boonie') {
      return `
        <path d="M18 33 Q50 24 82 33 Q50 38 18 33 Z" fill="#9E8B66" stroke="#5C4E35" stroke-width="2"/>
        <path d="M30 30 L33 17 H67 L70 30 Z" fill="#B4A17A" stroke="#5C4E35" stroke-width="2"/>
        <rect x="31" y="25" width="38" height="4" fill="#D46B23"/>
      `;
    }
    // No hat -> friendly tuft of hair
    return `<path d="M27 37 C27 18 73 18 73 37 C67 28 57 26 50 26 C42 26 33 29 27 37 Z" fill="${hair}"/>`;
  }

  TC.svg.renderAvatar = function (avatar, size) {
    const px = size || 72;
    const cfg = Object.assign(
      { hat: 'ranger', neckerchief: '#D46B23', shirt: '#C9B38C', skin: '#E0AC69', hair: '#2B1E17' },
      avatar || {}
    );

    return `
      <svg viewBox="0 0 100 100" width="${px}" height="${px}" role="img" aria-label="Scout Avatar">
        <circle cx="50" cy="50" r="48" fill="#E2EDE5"/>
        <!-- Uniform Shoulders -->
        <path d="M16 96 C18 74 32 67 50 67 C68 67 82 74 84 96 Z" fill="${cfg.shirt}" stroke="rgba(0,0,0,0.22)" stroke-width="2"/>
        <!-- Pocket patch detail -->
        <rect x="60" y="79" width="11" height="9" rx="2" fill="rgba(0,0,0,0.12)"/>
        <!-- Neckerchief -->
        <polygon points="36,68 64,68 50,86" fill="${cfg.neckerchief}" stroke="rgba(0,0,0,0.22)" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="50" cy="73" r="3.4" fill="#E0A419" stroke="#7A5200" stroke-width="1"/>
        <!-- Neck & Head -->
        <rect x="43" y="58" width="14" height="12" rx="5" fill="${cfg.skin}"/>
        <circle cx="28" cy="46" r="4.5" fill="${cfg.skin}"/>
        <circle cx="72" cy="46" r="4.5" fill="${cfg.skin}"/>
        <circle cx="50" cy="45" r="22" fill="${cfg.skin}" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
        <!-- Eyes & Friendly Smile -->
        <circle cx="42" cy="44" r="2.6" fill="#1F261E"/>
        <circle cx="58" cy="44" r="2.6" fill="#1F261E"/>
        <path d="M42 53 Q50 59 58 53" fill="none" stroke="#1F261E" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Hat or Hair -->
        ${renderHat(cfg.hat, cfg.hair)}
      </svg>
    `;
  };
})(window.TrailCraft);
