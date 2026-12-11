/* Persistence Layer: LocalStorageAdapter (Family & Multi-Child) + Export/Import JSON + Supabase-Ready Interface */
(function (TC) {
  const FAMILY_STORAGE_KEY = 'trailcraft_family_v1';
  const LEGACY_STORAGE_KEY = 'trailcraft_scouts_v1';
  const SCHEMA_VERSION = 2;

  class LocalStorageAdapter {
    async loadFamily() {
      try {
        const raw = window.localStorage.getItem(FAMILY_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') return parsed;
        }
        // Migrate legacy single-scout save if present
        const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacyRaw) {
          const legacy = JSON.parse(legacyRaw);
          if (legacy && legacy.scout) {
            return { migratedLegacy: legacy };
          }
        }
        return null;
      } catch (err) {
        console.warn('TrailCraft: Failed to load family data from localStorage', err);
        return null;
      }
    }

    async saveFamily(familyData) {
      try {
        const payload = Object.assign({}, familyData, {
          schemaVersion: SCHEMA_VERSION,
          updatedAt: new Date().toISOString()
        });
        window.localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(payload));
        return true;
      } catch (err) {
        console.warn('TrailCraft: Failed to save family data', err);
        return false;
      }
    }

    async exportSaveCode(familyData) {
      const payload = Object.assign({}, familyData, {
        schemaVersion: SCHEMA_VERSION,
        exportedAt: new Date().toISOString()
      });
      return JSON.stringify(payload, null, 2);
    }

    async importSaveCode(jsonString) {
      const parsed = JSON.parse(String(jsonString || '').trim());
      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Invalid TrailCraft save code. Make sure you pasted the full JSON.');
      }
      // Support both Family (v2) and Legacy single-scout (v1) save codes
      if (Array.isArray(parsed.children)) {
        await this.saveFamily(parsed);
        return { kind: 'family', data: parsed };
      }
      if (parsed.scout && parsed.scout.username) {
        return { kind: 'legacy', data: parsed };
      }
      throw new Error('Unrecognized TrailCraft JSON format.');
    }

    async resetAll() {
      window.localStorage.removeItem(FAMILY_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      return true;
    }
  }

  /**
   * Ready-to-wire Supabase Adapter Stub
   * Swap `TC.storage.activeAdapter = new TC.storage.SupabaseAdapter(supabaseClient)`
   * once Supabase tables (`families`, `scouts`, `badge_progress`, `logbook_entries`, `dens`) are provisioned.
   */
  class SupabaseAdapter {
    constructor(client) {
      this.client = client || null;
    }
    async loadFamily(familyId) {
      if (!this.client) throw new Error('Supabase client not configured');
      const { data, error } = await this.client.from('families').select('*').eq('id', familyId).single();
      if (error) throw error;
      return data;
    }
    async saveFamily(familyData) {
      if (!this.client) throw new Error('Supabase client not configured');
      const { error } = await this.client.from('families').upsert({
        id: familyData.id,
        payload: familyData,
        updated_at: new Date().toISOString()
      });
      if (error) throw error;
      return true;
    }
  }

  TC.storage.LocalStorageAdapter = LocalStorageAdapter;
  TC.storage.SupabaseAdapter = SupabaseAdapter;
  TC.storage.activeAdapter = new LocalStorageAdapter();
})(window.TrailCraft);
