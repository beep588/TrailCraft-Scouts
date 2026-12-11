/* Application State: Parent Account, Multi-Child Profiles, XP/Rank Engine & Logbook Auto-Progress */
(function (TC) {
  function createChildProfile(overrides) {
    const opts = overrides || {};
    return {
      id: opts.id || 'scout_' + Math.random().toString(36).slice(2, 10),
      onboarded: Boolean(opts.onboarded),
      scout: {
        id: opts.id || 'scout_' + Math.random().toString(36).slice(2, 10),
        username: opts.username || '',
        ageDivision: opts.ageDivision || 'trail',
        avatar: Object.assign(
          {
            hat: 'ranger',
            neckerchief: '#D46B23',
            shirt: '#C9B38C',
            skin: '#E0AC69',
            hair: '#2B1E17'
          },
          opts.avatar || {}
        ),
        featuredBadges: opts.featuredBadges || ['knot-tyer', 'trail-navigator', 'bird-spotter', 'junior-coder', 'trail-biker'],
        parentPin: opts.parentPin || '',
        createdAt: opts.createdAt || new Date().toISOString()
      },
      badgeProgress: opts.badgeProgress || {},
      logEntries: opts.logEntries || [],
      dailyChallengesDone: opts.dailyChallengesDone || {},
      goodTurns: opts.goodTurns || {},
      scoutOathSigned: Boolean(opts.scoutOathSigned),
      bonusXp: opts.bonusXp || 0,
      den: opts.den || JSON.parse(JSON.stringify(TC.data.DEFAULT_DEN)),
      userReactions: opts.userReactions || {}
    };
  }

  function createDefaultFamily() {
    const firstChild = createChildProfile({ onboarded: false });
    return {
      schemaVersion: 2,
      id: 'fam_' + Math.random().toString(36).slice(2, 10),
      theme: 'light',
      parent: null, // { name: 'Parent', pin: '1234', createdAt }
      activeChildId: firstChild.id,
      children: [firstChild]
    };
  }

  function computeStatsForChild(childState) {
    let totalPatches = 0;
    let coreBadgesEarned = 0;
    let badgeXp = 0;

    TC.data.BADGES.forEach((badge) => {
      const bp = (childState.badgeProgress || {})[badge.id];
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

    const totalXp = badgeXp + (childState.bonusXp || 0);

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
      logCount: (childState.logEntries || []).length
    };
  }

  const store = {
    family: createDefaultFamily(),
    listeners: [],

    get state() {
      let active = this.family.children.find((c) => c.id === this.family.activeChildId);
      if (!active) {
        if (!this.family.children.length) {
          const fresh = createChildProfile({ onboarded: false });
          this.family.children.push(fresh);
        }
        active = this.family.children[0];
        this.family.activeChildId = active.id;
      }
      // Mirror theme & parentPin onto active child view for backward compatibility
      active.theme = this.family.theme || 'light';
      if (this.family.parent && this.family.parent.pin) {
        active.scout.parentPin = this.family.parent.pin;
      }
      return active;
    },

    set state(val) {
      if (!val || !val.scout) return;
      const idx = this.family.children.findIndex((c) => c.id === this.family.activeChildId);
      if (idx >= 0) {
        this.family.children[idx] = val;
      } else {
        this.family.children.push(val);
        this.family.activeChildId = val.id;
      }
    },

    subscribe(fn) {
      this.listeners.push(fn);
    },

    syncFamilySiblingsToDen() {
      const legacyIds = new Set(['m-1', 'm-2', 'm-3', 'm-4']);
      const active = this.state;
      if (!active.den) active.den = JSON.parse(JSON.stringify(TC.data.DEFAULT_DEN));
      // Keep only real non-legacy external members, then add real siblings from this family
      const external = (active.den.members || []).filter((m) => !legacyIds.has(m.id) && !m.isFamilySibling);
      const siblings = this.family.children
        .filter((c) => c.id !== active.id && c.onboarded)
        .map((c) => {
          const st = computeStatsForChild(c);
          return {
            id: c.id,
            isFamilySibling: true,
            username: c.scout.username || 'Scout',
            rank: st.currentRank.name,
            patches: st.totalPatches,
            xp: st.totalXp,
            recentPatch: st.totalPatches > 0 ? `${st.totalPatches} earned ${st.totalPatches === 1 ? 'patch' : 'patches'}` : 'Ready for adventure!',
            avatar: c.scout.avatar,
            reactions: c.reactionsReceived || { awesome: 0, waytogo: 0, legend: 0, keepgoing: 0 }
          };
        });
      active.den.members = [...siblings, ...external];
      if (active.den.weeklyQuest) {
        active.den.weeklyQuest.baseProgress = siblings.reduce((sum, s) => sum + s.patches, 0);
      }
    },

    notify() {
      this.syncFamilySiblingsToDen();
      TC.storage.activeAdapter.saveFamily(this.family);
      this.listeners.forEach((fn) => fn(this.state));
    },

    async init() {
      const loaded = await TC.storage.activeAdapter.loadFamily();
      if (loaded && loaded.migratedLegacy) {
        const leg = loaded.migratedLegacy;
        const migratedChild = createChildProfile({
          id: leg.scout.id,
          onboarded: leg.onboarded,
          username: leg.scout.username,
          ageDivision: leg.scout.ageDivision,
          avatar: leg.scout.avatar,
          featuredBadges: leg.scout.featuredBadges,
          parentPin: leg.scout.parentPin,
          createdAt: leg.scout.createdAt,
          badgeProgress: leg.badgeProgress,
          logEntries: leg.logEntries,
          dailyChallengesDone: leg.dailyChallengesDone,
          bonusXp: leg.bonusXp,
          den: leg.den,
          userReactions: leg.userReactions
        });
        this.family = createDefaultFamily();
        this.family.theme = leg.theme || 'light';
        this.family.children = [migratedChild];
        this.family.activeChildId = migratedChild.id;
        if (leg.scout.parentPin) {
          this.family.parent = {
            name: 'Parent / Den Leader',
            pin: leg.scout.parentPin,
            createdAt: new Date().toISOString()
          };
        }
        await TC.storage.activeAdapter.saveFamily(this.family);
      } else if (loaded && Array.isArray(loaded.children) && loaded.children.length > 0) {
        this.family = Object.assign(createDefaultFamily(), loaded);
      }

      this.syncFamilySiblingsToDen();
      document.documentElement.setAttribute('data-theme', this.family.theme || 'light');
      return this.state;
    },

    // ==================== Parent & Multi-Child Management ====================
    hasParentAccount() {
      return Boolean(this.family.parent && this.family.parent.pin);
    },

    setupParentAccount(name, pin) {
      if (!/^\d{4}$/.test(String(pin || '').trim())) {
        return { ok: false, message: 'Parent PIN must be exactly 4 digits (e.g. 1234).' };
      }
      const cleanName = String(name || '').trim() || 'Parent / Den Leader';
      this.family.parent = {
        name: cleanName,
        pin: String(pin).trim(),
        createdAt: this.family.parent ? this.family.parent.createdAt : new Date().toISOString()
      };
      this.family.children.forEach((c) => {
        c.scout.parentPin = this.family.parent.pin;
      });
      this.notify();
      return { ok: true, message: `Parent account "${cleanName}" saved!` };
    },

    verifyParentPin(pinAttempt) {
      if (!this.hasParentAccount()) return true;
      return this.family.parent.pin === String(pinAttempt || '').trim();
    },

    addChildAccount(cfg) {
      const cleanName = String((cfg && cfg.username) || '').trim() || TC.utils.randomUsername();
      const child = createChildProfile({
        onboarded: true,
        username: cleanName,
        ageDivision: (cfg && cfg.ageDivision) || 'trail',
        avatar: (cfg && cfg.avatar) || undefined,
        parentPin: this.family.parent ? this.family.parent.pin : ''
      });
      // Replace initial blank un-onboarded placeholder if present
      if (this.family.children.length === 1 && !this.family.children[0].onboarded && !this.family.children[0].scout.username) {
        this.family.children = [child];
      } else {
        this.family.children.push(child);
      }
      this.family.activeChildId = child.id;
      this.notify();
      return child;
    },

    removeChildAccount(childId) {
      if (this.family.children.length <= 1) {
        return { ok: false, message: 'Keep at least one Scout profile in the family.' };
      }
      this.family.children = this.family.children.filter((c) => c.id !== childId);
      if (this.family.activeChildId === childId) {
        this.family.activeChildId = this.family.children[0].id;
      }
      this.notify();
      return { ok: true, message: 'Child account removed.' };
    },

    switchChild(childId) {
      const found = this.family.children.find((c) => c.id === childId);
      if (!found) return false;
      this.family.activeChildId = found.id;
      this.notify();
      return true;
    },

    getChildStats(child) {
      return computeStatsForChild(child);
    },

    parentApproveBadgeForChild(childId, badgeId) {
      const child = this.family.children.find((c) => c.id === childId);
      if (!child) return false;
      if (!child.badgeProgress[badgeId]) {
        child.badgeProgress[badgeId] = { tasksDone: {}, earnedTiers: {}, quizPassed: false, pinApproved: false };
      }
      child.badgeProgress[badgeId].pinApproved = true;
      this.notify();
      return true;
    },

    // ==================== Active Scout Badge & Progress API ====================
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
      const awarded = bp.tasksDone[taskId] ? this.checkAndAutoAwardBadge(badgeId) : null;
      this.notify();
      return awarded;
    },

    recordTaskProof(badgeId, taskId, pathChoice, note) {
      const bp = this.getBadgeProgress(badgeId);
      bp.tasksDone[taskId] = true;
      bp.taskProofs = bp.taskProofs || {};
      bp.taskProofs[taskId] = {
        path: pathChoice || 'outdoor',
        note: String(note || '').trim(),
        date: new Date().toISOString()
      };
      const awarded = this.checkAndAutoAwardBadge(badgeId);
      this.notify();
      return awarded;
    },

    checkAndAutoAwardBadge(badgeId) {
      const badge = TC.data.getBadgeById(badgeId);
      if (!badge) return null;
      const bp = this.getBadgeProgress(badgeId);
      const tiers = ['bronze', 'silver', 'gold'];
      let lastAwarded = null;
      for (let i = 0; i < tiers.length; i++) {
        const tk = tiers[i];
        if (bp.earnedTiers[tk]) continue;
        if (tk === 'silver' && !bp.earnedTiers.bronze) break;
        if (tk === 'gold' && !bp.earnedTiers.silver) break;
        if (this.areTierTasksDone(badge, tk)) {
          bp.earnedTiers[tk] = new Date().toISOString();
          lastAwarded = { badge, tier: tk, xp: badge.tiers[tk].xp };
        }
      }
      return lastAwarded;
    },

    completeGoodTurn(description) {
      const todayKey = new Date().toISOString().slice(0, 10);
      this.state.goodTurns = this.state.goodTurns || {};
      if (this.state.goodTurns[todayKey]) return false;
      const clean = String(description || '').trim() || 'Did a Good Turn today!';
      this.state.goodTurns[todayKey] = clean;
      this.state.bonusXp += 20;
      this.addLogEntry(`Daily Good Turn: ${clean}`, ['#service']);
      return true;
    },

    signScoutOath() {
      if (this.state.scoutOathSigned) return false;
      this.state.scoutOathSigned = true;
      this.state.bonusXp += 25;
      this.notify();
      return true;
    },

    awardGameXp(gameName, xp, tag) {
      this.state.bonusXp += (xp || 25);
      this.addLogEntry(`Scout Training Grounds: Completed ${gameName}`, tag ? [tag] : []);
      return true;
    },

    getHighestEarnedTier(badgeId) {
      const bp = this.getBadgeProgress(badgeId);
      if (bp.earnedTiers.gold) return 'gold';
      if (bp.earnedTiers.silver) return 'silver';
      if (bp.earnedTiers.bronze) return 'bronze';
      return null;
    },

    areTierTasksDone(badge, tierKey) {
      const ageDiv = (this.state.scout && this.state.scout.ageDivision) || 'trail';
      const tasks = TC.data.getAdaptedTasks
        ? TC.data.getAdaptedTasks(badge, tierKey, ageDiv)
        : (badge.tiers[tierKey] && badge.tiers[tierKey].tasks) || [];
      if (!tasks.length) return false;
      return tasks.every((t) => this.isTaskCompleted(badge.id, t));
    },

    canClaimTier(badge, tierKey) {
      const bp = this.getBadgeProgress(badge.id);
      if (bp.earnedTiers[tierKey]) return false;
      if (tierKey === 'silver' && !bp.earnedTiers.bronze) return false;
      if (tierKey === 'gold' && !bp.earnedTiers.silver) return false;
      return this.areTierTasksDone(badge, tierKey);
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
      if (!bp.quizPassed) {
        bp.quizPassed = true;
        this.state.bonusXp += 50;
      }
      this.notify();
    },

    approveWithPin(badgeId, pinAttempt) {
      const savedPin = (this.family.parent && this.family.parent.pin) || this.state.scout.parentPin;
      if (savedPin && savedPin !== pinAttempt) {
        return { ok: false, message: 'Incorrect 4-digit Parent / Den Leader PIN.' };
      }
      if (!/^\d{4}$/.test(pinAttempt)) {
        return { ok: false, message: 'Please enter a 4-digit PIN (e.g., 1234).' };
      }
      if (!savedPin) {
        this.setupParentAccount('Parent / Den Leader', pinAttempt);
      }
      const bp = this.getBadgeProgress(badgeId);
      bp.pinApproved = true;
      this.notify();
      return { ok: true, message: 'Parent / Den Leader Approval Stamp applied!' };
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
                const awarded = this.checkAndAutoAwardBadge(badge.id);
                if (awarded) {
                  progressed.push(`★ EARNED ${badge.name} (${awarded.tier.toUpperCase()})!`);
                }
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
      return computeStatsForChild(this.state);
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
        const ageDiv = (this.state.scout && this.state.scout.ageDivision) || 'trail';
        const tasks = TC.data.getAdaptedTasks
          ? TC.data.getAdaptedTasks(badge, nextTier, ageDiv)
          : badge.tiers[nextTier].tasks;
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
      this.family.theme = this.family.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', this.family.theme);
      this.notify();
    },

    toggleReaction(memberId, reactionId) {
      const key = `${memberId}:${reactionId}`;
      const sibling = this.family.children.find((c) => c.id === memberId);
      const target = sibling
        ? (sibling.reactionsReceived = sibling.reactionsReceived || { awesome: 0, waytogo: 0, legend: 0, keepgoing: 0 })
        : (this.state.den.members.find((m) => m.id === memberId) || {}).reactions;
      if (!target) return;
      if (this.state.userReactions[key]) {
        delete this.state.userReactions[key];
        target[reactionId] = Math.max(0, (target[reactionId] || 1) - 1);
      } else {
        this.state.userReactions[key] = true;
        target[reactionId] = (target[reactionId] || 0) + 1;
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
