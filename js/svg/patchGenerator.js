/* Procedural Embroidered SVG Patch Generator
 * Combines: 5 patch shapes × 8 track color palettes × 32 crisp icons × 3 stitched tiers (Bronze/Silver/Gold) + Locked
 */
(function (TC) {
  let uidCounter = 0;

  const TIER_STYLES = {
    bronze: { rim: '#CD7F32', rimDark: '#824A14', stitch: '#F6DFC2', stars: 1, label: 'BRONZE' },
    silver: { rim: '#C2CCD6', rimDark: '#697585', stitch: '#F2F6FA', stars: 2, label: 'SILVER' },
    gold:   { rim: '#F0B429', rimDark: '#9A6900', stitch: '#FFF5CC', stars: 3, label: 'GOLD' },
    locked: { rim: '#9C9688', rimDark: '#6C665A', stitch: '#B9B1A0', stars: 0, label: 'LOCKED' }
  };

  function getShapeGeometry(shape) {
    switch (shape) {
      case 'shield':
        return {
          outer: 'M50 6 L88 18 V50 C88 73 70 88 50 95 C30 88 12 73 12 50 V18 Z',
          inner: 'M50 12 L82 22 V49 C82 69 67 82 50 88 C33 82 18 69 18 49 V22 Z',
          field: 'M50 18 L76 26 V48 C76 64 63 76 50 81 C37 76 24 64 24 48 V26 Z'
        };
      case 'hexagon':
        return {
          outer: 'M50 5 L89 27.5 V72.5 L50 95 L11 72.5 V27.5 Z',
          inner: 'M50 11 L83 30 V70 L50 89 L17 70 V30 Z',
          field: 'M50 17 L77 33 V67 L50 83 L23 67 V33 Z'
        };
      case 'diamond':
        return {
          outer: 'M50 4 L95 50 L50 96 L5 50 Z',
          inner: 'M50 11 L88 50 L50 89 L12 50 Z',
          field: 'M50 19 L80 50 L50 81 L20 50 Z'
        };
      case 'banner':
        return {
          outer: 'M16 8 H84 V66 L50 94 L16 66 Z',
          inner: 'M22 14 H78 V63 L50 86 L22 63 Z',
          field: 'M27 20 H73 V60 L50 79 L27 60 Z'
        };
      case 'circle':
      default:
        return {
          isCircle: true
        };
    }
  }

  function renderStars(count, color) {
    if (!count) return '';
    const positions =
      count === 1 ? [50] :
      count === 2 ? [42, 58] :
      [36, 50, 64];
    return positions
      .map(
        (x) =>
          `<polygon points="${x},73 ${x + 1.8},76.8 ${x + 5.8},77.2 ${x + 2.8},79.9 ${x + 3.6},83.8 ${x},81.8 ${x - 3.6},83.8 ${x - 2.8},79.9 ${x - 5.8},77.2 ${x - 1.8},76.8" fill="${color}" stroke="rgba(0,0,0,0.28)" stroke-width="0.6"/>`
      )
      .join('');
  }

  TC.svg.renderPatch = function (badge, tier, size) {
    const px = size || 92;
    const tKey = tier && TIER_STYLES[tier] ? tier : 'locked';
    const tierStyle = TIER_STYLES[tKey];
    const isLocked = tKey === 'locked';
    const track = TC.data.getTrackById(badge.trackId);
    const pal = track.palette;
    const geom = getShapeGeometry(badge.shape);
    const iconSvg = TC.svg.ICONS[badge.iconId] || TC.svg.ICONS.compass;
    const pid = 'twill_' + (++uidCounter);

    const fabricFill = isLocked ? '#6E736E' : pal.fabric;
    const fieldFill = isLocked ? '#9EA39E' : pal.field;
    const iconColor = isLocked ? '#4B504B' : pal.ink;

    const defs = `
      <defs>
        <pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,0.09)" stroke-width="2" />
        </pattern>
      </defs>
    `;

    let shapeLayers = '';
    if (geom.isCircle) {
      if (isLocked) {
        shapeLayers = `
          <circle cx="50" cy="50" r="44" fill="${fabricFill}" stroke="#8D928D" stroke-width="4" stroke-dasharray="6 3"/>
          <circle cx="50" cy="50" r="37" fill="none" stroke="#C5C9C5" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.7"/>
          <circle cx="50" cy="48" r="28" fill="${fieldFill}" stroke="#7B807B" stroke-width="1.8"/>
        `;
      } else {
        shapeLayers = `
          <circle cx="50" cy="50" r="45" fill="${tierStyle.rimDark}"/>
          <circle cx="50" cy="50" r="42.5" fill="${fabricFill}" stroke="${tierStyle.rim}" stroke-width="4.5"/>
          <circle cx="50" cy="50" r="42.5" fill="url(#${pid})"/>
          <circle cx="50" cy="50" r="37" fill="none" stroke="${tierStyle.stitch}" stroke-width="1.6" stroke-dasharray="3.5 2.5"/>
          <circle cx="50" cy="48" r="28" fill="${fieldFill}" stroke="${pal.accent}" stroke-width="2"/>
        `;
      }
    } else {
      if (isLocked) {
        shapeLayers = `
          <path d="${geom.outer}" fill="${fabricFill}" stroke="#8D928D" stroke-width="4" stroke-dasharray="6 3" stroke-linejoin="round"/>
          <path d="${geom.inner}" fill="none" stroke="#C5C9C5" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.7" stroke-linejoin="round"/>
          <path d="${geom.field}" fill="${fieldFill}" stroke="#7B807B" stroke-width="1.8" stroke-linejoin="round"/>
        `;
      } else {
        shapeLayers = `
          <path d="${geom.outer}" fill="${fabricFill}" stroke="${tierStyle.rimDark}" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="${geom.outer}" fill="${fabricFill}" stroke="${tierStyle.rim}" stroke-width="4" stroke-linejoin="round"/>
          <path d="${geom.outer}" fill="url(#${pid})"/>
          <path d="${geom.inner}" fill="none" stroke="${tierStyle.stitch}" stroke-width="1.6" stroke-dasharray="3.5 2.5" stroke-linejoin="round"/>
          <path d="${geom.field}" fill="${fieldFill}" stroke="${pal.accent}" stroke-width="1.9" stroke-linejoin="round"/>
        `;
      }
    }

    const starsMarkup = isLocked ? '' : renderStars(tierStyle.stars, tierStyle.rim);

    return `
      <svg class="patch-svg patch-${tKey}" viewBox="0 0 100 100" width="${px}" height="${px}" style="${isLocked ? 'opacity:0.46; filter:grayscale(100%);' : ''}" role="img" aria-label="${TC.utils.escapeHtml(badge.name)} (${tierStyle.label})">
        ${defs}
        ${shapeLayers}
        <g transform="translate(29, 25) scale(1.75)" style="color: ${iconColor};">
          ${iconSvg}
        </g>
        ${starsMarkup}
      </svg>
    `;
  };

  TC.svg.renderRankEmblem = function (rank, size, earned) {
    const px = size || 54;
    const iconSvg = TC.svg.ICONS[rank.emblem] || TC.svg.ICONS.compass;
    const fill = earned ? '#245338' : '#7a756a';
    const rim = earned ? '#E0A419' : '#9c9688';
    return `
      <svg viewBox="0 0 100 100" width="${px}" height="${px}" role="img" aria-label="${TC.utils.escapeHtml(rank.name)} emblem">
        <polygon points="50,5 88,24 88,68 50,95 12,68 12,24" fill="${fill}" stroke="${rim}" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon points="50,12 81,28 81,64 50,87 19,64 19,28" fill="none" stroke="#F5F0E6" stroke-width="1.5" stroke-dasharray="3.5 2.5"/>
        <g transform="translate(28, 26) scale(1.85)" style="color: #F5F0E6;">
          ${iconSvg}
        </g>
      </svg>
    `;
  };
})(window.TrailCraft);
