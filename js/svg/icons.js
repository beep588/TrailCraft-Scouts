/* 32 Crisp Vector Icons for Merit Badges + 6 Rank Emblems (24x24 viewBox) */
(function (TC) {
  TC.svg.ICONS = {
    // 1. Camp & Trail
    knot: '<path d="M4 12c2-4 6-4 8 0s6 4 8 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4 12c2 4 6 4 8 0s6-4 8 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>',
    tent: '<path d="M3 19h18L12 5 3 19z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 12l3 7H9l3-7z" fill="currentColor"/>',
    compass: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="12,5.5 14.5,12 12,18.5 9.5,12" fill="currentColor"/>',
    leaf: '<path d="M5 19c1-8 6-13 14-14-1 8-6 13-14 14z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M5 19l9-9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',

    // 2. Fishing & Water
    fish: '<path d="M4 12c3-4.5 9-5 13-1l3-3v8l-3-3c-4 4-10 3.5-13-1z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="8.5" cy="11.5" r="1.2" fill="currentColor"/>',
    hook: '<path d="M13 4v10a4 4 0 0 1-8 0c0-1.5 1-2.5 2-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="13" cy="4" r="1.6" fill="currentColor"/><path d="M5 13l2.5-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    wave: '<path d="M3 10c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M3 16c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>',
    lifering: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4v4.5M12 15.5V20M4 12h4.5M15.5 12H20" stroke="currentColor" stroke-width="2.2"/>',

    // 3. Wildlife & Nature
    bird: '<path d="M4 16c3-1 5-4 7-7 2-2.5 5-2.5 7 0l2 1-2.5 1.5c-.5 4-4 7.5-9.5 7.5-1.5 0-3-.5-4-3z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><circle cx="15" cy="9.5" r="1.1" fill="currentColor"/>',
    paw: '<ellipse cx="12" cy="15" rx="4" ry="3.2" fill="currentColor"/><circle cx="7.5" cy="10" r="1.6" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1.6" fill="currentColor"/><circle cx="13.5" cy="7.5" r="1.6" fill="currentColor"/><circle cx="16.5" cy="10" r="1.6" fill="currentColor"/>',
    stars: '<polygon points="12,3.5 14,9 19.5,9.5 15.2,13 16.5,18.5 12,15.5 7.5,18.5 8.8,13 4.5,9.5 10,9" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="18.5" cy="5.5" r="1.2" fill="currentColor"/>',
    tree: '<polygon points="12,3.5 18.5,12 15.5,12 19.5,17.5 4.5,17.5 8.5,12 5.5,12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="10.8" y="17.5" width="2.4" height="3.5" fill="currentColor"/>',

    // 4. Aviation & Space
    plane: '<path d="M12 3l2.2 6.5 6.8 3v2l-6.8-1.5L13.5 18l2.5 1.5v1.5L12 19.8 8 21v-1.5l2.5-1.5-.7-5L3 14.5v-2l6.8-3L12 3z" fill="currentColor"/>',
    glider: '<polygon points="3,11 21,5 14,19 11.5,13.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><line x1="21" y1="5" x2="11.5" y2="13.5" stroke="currentColor" stroke-width="1.8"/>',
    rocket: '<path d="M12 3c3.5 2.5 4.5 7 4.5 11.5l-4.5 2.5-4.5-2.5C7.5 10 8.5 5.5 12 3z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><circle cx="12" cy="10" r="1.8" fill="currentColor"/><path d="M7.5 13l-2.5 3.5h3M16.5 13l2.5 3.5h-3M10.5 18l1.5 3 1.5-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    wind: '<path d="M4 9h11a2.5 2.5 0 1 0-2.5-2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 13h14a2.5 2.5 0 1 1-2.5 2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M5 17h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',

    // 5. STEM & Maker
    code: '<polyline points="8 7 3.5 12 8 17" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><polyline points="16 7 20.5 12 16 17" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><line x1="14" y1="5.5" x2="10" y2="18.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    circuit: '<rect x="7" y="7" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="10" y="10" width="4" height="4" fill="currentColor"/><path d="M9.5 4v3M14.5 4v3M9.5 17v3M14.5 17v3M4 9.5h3M4 14.5h3M17 9.5h3M17 14.5h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    maker: '<polygon points="12,3.5 20,8 20,16 12,20.5 4,16 4,8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M4 8l8 4.5L20 8M12 12.5v8" fill="none" stroke="currentColor" stroke-width="2"/>',
    radio: '<rect x="5" y="9" width="14" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M8 9V5M12 6.5a4 4 0 0 1 4 0M10.5 4a7 7 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="2" fill="currentColor"/><line x1="14" y1="13" x2="16.5" y2="13" stroke="currentColor" stroke-width="2"/><line x1="14" y1="16" x2="16.5" y2="16" stroke="currentColor" stroke-width="2"/>',

    // 6. Fitness & Grit
    bike: '<circle cx="6.5" cy="16" r="3.5" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="17.5" cy="16" r="3.5" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M6.5 16l4-7h4.5l2.5 7M10.5 9l1.5 7M9.5 7h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    fitness: '<path d="M13 4l-2 5.5 4 2-2 6.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14.5" cy="4.5" r="1.5" fill="currentColor"/><path d="M6 12h4l2-2.5M14 14.5l4 2.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
    firstaid: '<rect x="4" y="6" width="16" height="13" rx="2.2" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9.5v6M9 12.5h6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
    board: '<rect x="3.5" y="10" width="17" height="3.2" rx="1.6" fill="currentColor"/><circle cx="7.5" cy="16" r="1.8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16.5" cy="16" r="1.8" fill="none" stroke="currentColor" stroke-width="2"/>',

    // 7. Camp Kitchen
    snack: '<path d="M12 6c-4 0-6.5 3-6.5 7s2.5 7 6.5 7 6.5-3 6.5-7-2.5-7-6.5-7z" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M12 6c0-2 1.5-3 3-3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="currentColor"/>',
    skillet: '<circle cx="10.5" cy="12" r="5.8" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="15.8" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="10.5" cy="12" r="2.2" fill="currentColor"/>',
    flame: '<path d="M12 3.5c3.5 3.5 6 6.8 6 10.5a6 6 0 1 1-12 0c0-2.5 1.3-4.8 3-6.8 0 2 1 3 2 3.3C11 7.5 11.2 5.3 12 3.5z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>',
    water: '<path d="M12 3.5C9 8 6.5 11.2 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 11.2 15 8 12 3.5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',

    // 8. Life Skills & Service
    flag: '<line x1="6" y1="4" x2="6" y2="20" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M6 5h12l-2.5 4L18 13H6z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>',
    wrench: '<path d="M14.5 5.5a4 4 0 0 0-4.8 5.2l-5 5a1.6 1.6 0 0 0 2.3 2.3l5-5a4 4 0 0 0 5.2-4.8l-2.2 2.2-2.7-2.7 2.2-2.2z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>',
    coin: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v10M14.5 9.5c0-1.1-1.1-1.8-2.5-1.8s-2.5.7-2.5 1.8c0 2.2 5 1.5 5 4 0 1.2-1.1 2-2.5 2s-2.5-.8-2.5-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    hands: '<path d="M4 13.5l4-3.5 4 2.5 4-2.5 4 3.5-4.5 5.5h-7L4 13.5z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><circle cx="12" cy="6.5" r="2.2" fill="currentColor"/>',

    // Rank Emblems
    pinecone: '<path d="M12 3.5c3.8 2 6 5.5 6 9.5 0 3.5-2.7 6.5-6 7.5-3.3-1-6-4-6-7.5 0-4 2.2-7.5 6-9.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 10l9 4M16.5 10l-9 4" stroke="currentColor" stroke-width="1.8"/>',
    mountain: '<path d="M3 19l6-11 4 6 3-4.5L21 19H3z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>',
    twinpines: '<polygon points="8.5,5 13,13 10.5,13 14,18 3,18 6.5,13 4,13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><polygon points="16,7 20,14 18,14 21,18 12,18 14.5,14 12.5,14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
    eagle: '<path d="M3 9c4 0 6.5 1.5 9 4 2.5-2.5 5-4 9-4-1 4-3.5 6.5-7 7.5L12 20l-2-3.5C6.5 15.5 4 13 3 9z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><circle cx="12" cy="8" r="2" fill="currentColor"/>'
  };
})(window.TrailCraft);
