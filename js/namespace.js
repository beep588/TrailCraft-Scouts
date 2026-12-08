/* TrailCraft Scouts — Global Namespace & Shared Helpers */
(function (global) {
  const TC = global.TrailCraft || {};
  TC.data = TC.data || {};
  TC.storage = TC.storage || {};
  TC.svg = TC.svg || {};
  TC.engine = TC.engine || {};
  TC.ui = TC.ui || {};

  TC.utils = {
    escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    formatDate(iso) {
      try {
        return new Date(iso).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });
      } catch (e) {
        return iso || '';
      }
    },
    randomUsername() {
      const adj = ['Pine', 'Trail', 'Timber', 'River', 'Summit', 'Cedar', 'Compass', 'Canyon', 'Ranger', 'Oak'];
      const noun = ['Fox', 'Hawk', 'Wolf', 'Otter', 'Bear', 'Scout', 'Falcon', 'Badger', 'Lynx', 'Owl'];
      const num = Math.floor(10 + Math.random() * 89);
      return adj[Math.floor(Math.random() * adj.length)] + noun[Math.floor(Math.random() * noun.length)] + num;
    },
    generateDenCode() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let code = '';
      for (let i = 0; i < 6; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
      }
      return code;
    }
  };

  global.TrailCraft = TC;
})(window);
