/* Application State, XP/Rank Engine, Logbook Auto-Progress & Parent PIN */
(function (TC) {
  function createDefaultState() {
    return {
      schemaVersion: 1,
      onboarded: false,
      theme: 'light',
      scout: {
        id: 'scout_' + Math.random().toString(36).slice(2, 10),
        username: '',
        ageDivision: 'trail', // 'junior' | 'trail' | 'senior'
        avatar: {
          hat: 'ranger',
          neckerchief: '#D46B23',
          shirt: '#C9B38C',
          skin: '#E0AC69',
          hair: '#2B1E17'
        },
        featuredBadges: ['knot-tyer', 'trail-navigator', 'bird-spotter', 'junior-coder', 'trail-biker'],
        parentPin: '',
        createdAt: new Date().toISOString()
      },
      // badgeProgress[badgeId] = { tasksDone: { taskId: true }, earnedTiers: { bronze: iso, silver: iso, gold: iso }, quizPassed: bool, pinApproved: bool }
      badgeProgress: {},
      // logEntries: [{ id, date, text, tags: ['#biking'], autoProgressed: [...] }]
      logEntries: [],
      // dailyChallengesDone: { 'YYYY-MM-DD': true }
      dailyChallengesDone: {},
      bonusXp: 0,
      den: JSON.parse(JSON.stringify(TC.data.DEFAULT_DEN)),
      userReactions: {} // { 'm-1:awesome': true }
    };
  }

  const store = {
    state: createDefaultState(),
    listeners: [],

    subscribe(fn) {
      this.listeners.push(fn);
    },

    notify() {
      TC.storage.activeAdapter.saveProfile(this.state);
      this.listeners.forEach((fn) => fn(this.state));
    },

    async init() {
      const saved = await TC.storage.activeAdapter.loadProfile();
      if (saved && saved.scout) {
        this.state = Object.assign(createDefaultState(), saved);
        if (!this.state.den || !Array.isArray(this.state.den.members)) {
          this.state.den = JSON.parse(JSON.stringify(TC.data.DEFAULT_DEN));
        } else {
          // Remove any legacy simulated placeholder members
          const legacyIds = new Set(['m-1', 'm-2', 'm-3', 'm-4']);
          this.state.den.members = this.state.den.members.filter((m) => !legacyIds.has(m.id));
          if (this.state.den.weeklyQuest) {
            this.state.den.weeklyQuest.baseProgress = 0;
          }
        }
      }
      document.documentElement.setAttribute('data-theme', this.state.theme || 'light');
      return this.state;
    },

    getBadgeProgress(badgeId) {
      if (!this.state.badgeProgress[badgeId]) {
        this.state.badgeProgress[badgeId] = {
          tasksDone: {},
          earnedTiers: {},
          quizPassed: false,
          pinApproved: false
        };
      }
      return this.state.badgeProgress[badgeId];
    },

    getTagCount(tag) {
      return this.state.logEntries.filter((e) => Array.isArray(e.tags) && e.tags.includes(tag)).length;
    },

    isTaskCompleted(badgeId, task) {
      const bp = this.getBadgeProgress(badgeId);
      if (bp.tasksDone[task.id]) return true;
      if (task.logTag && task.logTarget) {
        return this.getTagCount(task.logTag) >= task.logTarget;
      }
      return false;
    },

    toggleTask(badgeId, taskId) {
      const bp = this.getBadgeProgress(badgeId);
      bp.tasksDone[taskId] = !bp.tasksDone[taskId];
      this.notify();
    },

    getHighestEarnedTier(badgeId) {
      const bp = this.getBadgeProgress(badgeId);
      if (bp.earnedTiers.gold) return 'gold';
      if (bp.earnedTiers.silver) return 'silver';
      if (bp.earnedTiers.bronze) return 'bronze';
      return null;
    },

    areTierTasksDone(badge, tierKey) {
      const tier = badge.tiers[tierKey];
      if (!tier) return false;
      return tier.tasks.every((t) => this.isTaskCompleted(badge.id, t));
    },

    canClaimTier(badge, tierKey) {
      const bp = this.getBadgeProgress(badge.id);
      if (bp.earnedTiers[tierKey]) return false;
      if (tierKey === 'silver' && !bp.earnedTiers.bronze) return false;
      if (tierKey === 'gold' && !bp.earnedTiers.silver) return false;
      const tasksDone = this.areTierTasksDone(badge, tierKey);
      const verified = bp.quizPassed || bp.pinApproved;
      return tasksDone && verified;
    },

    claimTier(badgeId, tierKey) {
      const badge = TC.data.getBadgeById(badgeId);
      if (!badge) return false;
      const bp = this.getBadgeProgress(badgeId);
      if (bp.earnedTiers[tierKey]) return false;
      bp.earnedTiers[tierKey] = new Date().toISOString();
      this.notify();
      return true;
    },

    markQuizPassed(badgeId) {
      const bp = this.getBadgeProgress(badgeId);
      bp.quizPassed = true;
      this.notify();
    },

    approveWithPin(badgeId, pinAttempt) {
      const savedPin = this.state.scout.parentPin;
      if (savedPin && savedPin !== pinAttempt) {
        return { ok: false, message: 'Incorrect 4-digit Parent / Den Leader PIN.' };
      }
      if (!/^\d{4}$/.test(pinAttempt)) {
        return { ok: false, message: 'Please enter a 4-digit PIN (e.g., 1234).' };
      }
      if (!savedPin) {
        this.state.scout.parentPin = pinAttempt;
      }
      const bp = this.getBadgeProgress(badgeId);
      bp.pinApproved = true;
      this.notify();
      return { ok: true, message: 'Den Leader Approval Stamp applied!' };
    },

    addLogEntry(text, tags) {
      const cleanTags = Array.from(new Set(tags || []));
      const entry = {
        id: 'log_' + Date.now(),
        date: new Date().toISOString(),
        text: text.trim(),
        tags: cleanTags
      };
      this.state.logEntries.unshift(entry);
      this.state.bonusXp += 15;

      // Auto-progress matching badge tasks
      const progressed = [];
      TC.data.BADGES.forEach((badge) => {
        const bp = this.getBadgeProgress(badge.id);
        ['bronze', 'silver', 'gold'].forEach((tierKey) => {
          badge.tiers[tierKey].tasks.forEach((task) => {
            if (task.logTag && cleanTags.includes(task.logTag)) {
              const count = this.getTagCount(task.logTag);
              if (count >= (task.logTarget || 1) && !bp.tasksDone[task.id]) {
                bp.tasksDone[task.id] = true;
                progressed.push(`${badge.name} (${tierKey}): ${task.title}`);
              } else if (count < (task.logTarget || 1)) {
                progressed.push(`${badge.name} (${count}/${task.logTarget} ${task.logTag})`);
              }
            }
          });
        });
      });

      entry.autoProgressed = progressed;
      this.notify();
      return { entry, progressed };
    },

    completeDailyChallenge(challenge) {
      const todayKey = new Date().toISOString().slice(0, 10);
      if (this.state.dailyChallengesDone[todayKey]) return false;
      this.state.dailyChallengesDone[todayKey] = true;
      this.state.bonusXp += challenge.xp;
      this.addLogEntry(`Completed Daily Trail Challenge: ${challenge.title}`, [challenge.tag]);
      return true;
    },

    completeBoredChallenge(challenge) {
      if (!challenge) return false;
      this.state.bonusXp += (challenge.xp || 25);
      this.addLogEntry(`Completed "I'm Bored" Challenge: ${challenge.title}`, [challenge.tag]);
      return true;
    },

    getStats() {
      let totalPatches = 0;
      let coreBadgesEarned = 0;
      let badgeXp = 0;

      TC.data.BADGES.forEach((badge) => {
        const bp = this.state.badgeProgress[badge.id];
        if (!bp || !bp.earnedTiers) return;
        let hasAny = false;
        ['bronze', 'silver', 'gold'].forEach((tierKey) => {
          if (bp.earnedTiers[tierKey]) {
            totalPatches += 1;
            badgeXp += badge.tiers[tierKey].xp;
            hasAny = true;
          }
        });
        if (hasAny && badge.isCore) {
          coreBadgesEarned += 1;
        }
      });

      const totalXp = badgeXp + (this.state.bonusXp || 0);

      let currentRankIdx = 0;
      TC.data.RANKS.forEach((r, idx) => {
        if (
          coreBadgesEarned >= r.coreRequired &&
          totalPatches >= r.totalPatches &&
          totalXp >= r.minXp
        ) {
          currentRankIdx = idx;
        }
      });

      const currentRank = TC.data.RANKS[currentRankIdx];
      const nextRank = TC.data.RANKS[currentRankIdx + 1] || null;

      return {
        totalPatches,
        maxPatches: TC.data.BADGES.length * 3,
        coreBadgesEarned,
        totalXp,
        currentRankIdx,
        currentRank,
        nextRank,
        logCount: this.state.logEntries.length
      };
    },

    getAlmostEarned() {
      const results = [];
      TC.data.BADGES.forEach((badge) => {
        const bp = this.getBadgeProgress(badge.id);
        const nextTier = !bp.earnedTiers.bronze
          ? 'bronze'
          : !bp.earnedTiers.silver
          ? 'silver'
          : !bp.earnedTiers.gold
          ? 'gold'
          : null;
        if (!nextTier) return;
        const tasks = badge.tiers[nextTier].tasks;
        const doneCount = tasks.filter((t) => this.isTaskCompleted(badge.id, t)).length;
        const left = tasks.length - doneCount;
        if (left <= 1) {
          results.push({
            badge,
            tier: nextTier,
            doneCount,
            total: tasks.length,
            needsVerifyOnly: left === 0 && !(bp.quizPassed || bp.pinApproved),
            readyToClaim: left === 0 && (bp.quizPassed || bp.pinApproved)
          });
        }
      });
      return results.slice(0, 6);
    },

    toggleTheme() {
      this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', this.state.theme);
      this.notify();
    },

    toggleReaction(memberId, reactionId) {
      const key = `${memberId}:${reactionId}`;
      const member = this.state.den.members.find((m) => m.id === memberId);
      if (!member) return;
      if (this.state.userReactions[key]) {
        delete this.state.userReactions[key];
        member.reactions[reactionId] = Math.max(0, (member.reactions[reactionId] || 1) - 1);
      } else {
        this.state.userReactions[key] = true;
        member.reactions[reactionId] = (member.reactions[reactionId] || 0) + 1;
      }
      this.notify();
    },

    joinOrCreateDen(code, name) {
      const clean = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      this.state.den.inviteCode = clean || TC.utils.generateDenCode();
      if (name && name.trim()) {
        this.state.den.name = name.trim();
      }
      this.notify();
    }
  };

  TC.engine.store = store;
})(window.TrailCraft);
