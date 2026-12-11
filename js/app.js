/* Main Application Controller: Router, Top Search Bar, Theme Toggle & Toasts */
(function (TC) {
  const app = {
    currentRoute: 'basecamp',
    searchQuery: '',

    toast(message) {
      const stack = document.getElementById('toast-stack');
      if (!stack) return;
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = message;
      stack.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.25s ease';
        setTimeout(() => el.remove(), 260);
      }, 3200);
    },

    syncChrome() {
      const store = TC.engine.store;
      const stats = store.getStats();
      const state = store.state;

      const avatarEl = document.getElementById('topbar-avatar');
      if (avatarEl) avatarEl.innerHTML = TC.svg.renderAvatar(state.scout.avatar, 34);

      const userEl = document.getElementById('topbar-username');
      if (userEl) userEl.textContent = state.scout.username || 'Scout';

      const rankEl = document.getElementById('topbar-rank');
      if (rankEl) rankEl.textContent = stats.currentRank.name;

      const sashCount = document.getElementById('nav-sash-count');
      if (sashCount) sashCount.textContent = `${stats.totalPatches}/${stats.maxPatches}`;

      const xpVal = document.getElementById('sidebar-xp-val');
      if (xpVal) xpVal.textContent = `${stats.totalXp} XP`;

      const xpBar = document.getElementById('sidebar-xp-bar');
      if (xpBar) {
        const pct = stats.nextRank ? Math.min(100, Math.round((stats.totalXp / stats.nextRank.minXp) * 100)) : 100;
        xpBar.style.width = `${pct}%`;
      }

      const rankNext = document.getElementById('sidebar-rank-next');
      if (rankNext) {
        rankNext.textContent = stats.nextRank ? `Next: ${stats.nextRank.name}` : 'Max Rank: Summit Eagle';
      }

      const themeIcon = document.getElementById('theme-icon');
      if (themeIcon) {
        themeIcon.innerHTML =
          state.theme === 'dark'
            ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
            : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      }
    },

    navigate(route) {
      this.currentRoute = route;
      document.querySelectorAll('.nav-item').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.route === route);
      });
      this.renderCurrentView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    renderCurrentView() {
      const root = document.getElementById('main-content');
      if (!root) return;
      this.syncChrome();
      switch (this.currentRoute) {
        case 'sash':
          TC.ui.renderSash(root);
          break;
        case 'catalog':
          TC.ui.renderCatalog(root);
          break;
        case 'logbook':
          TC.ui.renderLogbook(root);
          break;
        case 'games':
          TC.ui.renderCampfireGames(root);
          break;
        case 'den':
          TC.ui.renderDenProfile(root);
          break;
        case 'basecamp':
        default:
          TC.ui.renderBasecamp(root);
          break;
      }
    },

    clearSearch() {
      this.searchQuery = '';
      const input = document.getElementById('global-search-input');
      const clearBtn = document.getElementById('global-search-clear');
      if (input) input.value = '';
      if (clearBtn) clearBtn.classList.add('hidden');
    },

    async bootstrap() {
      await TC.engine.store.init();
      TC.engine.store.subscribe(() => this.syncChrome());

      // Navigation buttons
      document.querySelectorAll('.nav-item[data-route]').forEach((btn) => {
        btn.addEventListener('click', () => this.navigate(btn.dataset.route));
      });

      const sidebarBoredBtn = document.getElementById('sidebar-bored-btn');
      if (sidebarBoredBtn) {
        sidebarBoredBtn.addEventListener('click', () => TC.ui.openBoredModal());
      }

      const sidebarParentBtn = document.getElementById('sidebar-parent-btn');
      if (sidebarParentBtn) {
        sidebarParentBtn.addEventListener('click', () => TC.ui.openParentPortal());
      }

      const switchBtn = document.getElementById('topbar-switch-btn');
      if (switchBtn) {
        switchBtn.addEventListener('click', () => TC.ui.openScoutSwitcher());
      }

      document.getElementById('brand-home-btn').addEventListener('click', () => this.navigate('basecamp'));
      document.getElementById('topbar-profile-btn').addEventListener('click', () => this.navigate('den'));

      const boredBtn = document.getElementById('topbar-bored-btn');
      if (boredBtn) {
        boredBtn.addEventListener('click', () => TC.ui.openBoredModal());
      }

      // Theme toggle
      document.getElementById('theme-toggle-btn').addEventListener('click', () => {
        TC.engine.store.toggleTheme();
        this.toast(TC.engine.store.state.theme === 'dark' ? 'Forest Camp Dark Mode active' : 'Canvas Parchment Light Mode active');
      });

      // Global Search bar -> live filters Catalog
      const searchInput = document.getElementById('global-search-input');
      const searchClear = document.getElementById('global-search-clear');
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        searchClear.classList.toggle('hidden', !this.searchQuery);
        if (this.currentRoute !== 'catalog') {
          this.navigate('catalog');
        } else {
          this.renderCurrentView();
        }
      });

      searchClear.addEventListener('click', () => {
        this.clearSearch();
        if (this.currentRoute === 'catalog') this.renderCurrentView();
      });

      this.syncChrome();
      this.renderCurrentView();

      if (!TC.engine.store.state.onboarded) {
        TC.ui.showOnboarding();
      }
    }
  };

  TC.app = app;
  document.addEventListener('DOMContentLoaded', () => app.bootstrap());
})(window.TrailCraft);
