/* Persistence Layer: LocalStorageAdapter + Export/Import JSON + Supabase-Ready Interface */
(function (TC) {
  const STORAGE_KEY = 'trailcraft_scouts_v1';
  const SCHEMA_VERSION = 1;

  class LocalStorageAdapter {
    async loadProfile() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return null;
        return parsed;
      } catch (err) {
        console.warn('TrailCraft: Failed to load profile from localStorage', err);
        return null;
      }
    }

    async saveProfile(state) {
      try {
        const payload = Object.assign({}, state, {
          schemaVersion: SCHEMA_VERSION,
          updatedAt: new Date().toISOString()
        });
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        return true;
      } catch (err) {
        console.warn('TrailCraft: Failed to save profile', err);
        return false;
      }
    }

    async exportSaveCode(state) {
      const payload = Object.assign({}, state, {
        schemaVersion: SCHEMA_VERSION,
        exportedAt: new Date().toISOString()
      });
      return JSON.stringify(payload, null, 2);
    }

    async importSaveCode(jsonString) {
      const parsed = JSON.parse(String(jsonString || '').trim());
      if (!parsed || typeof parsed !== 'object' || !parsed.scout || !parsed.scout.username) {
        throw new Error('Invalid TrailCraft save code. Make sure you pasted the full JSON.');
      }
      await this.saveProfile(parsed);
      return parsed;
    }

    async resetProfile() {
      window.localStorage.removeItem(STORAGE_KEY);
      return true;
    }
  }

  /**
   * Ready-to-wire Supabase Adapter Stub
   * Swap `TC.storage.activeAdapter = new TC.storage.SupabaseAdapter(supabaseClient)`
   * once Supabase tables (`scouts`, `badge_progress`, `logbook_entries`, `dens`) are provisioned.
   */
  class SupabaseAdapter {
    constructor(client) {
      this.client = client || null;
    }
    async loadProfile(scoutId) {
      if (!this.client) throw new Error('Supabase client not configured');
      const { data, error } = await this.client.from('scouts').select('*').eq('id', scoutId).single();
      if (error) throw error;
      return data;
    }
    async saveProfile(state) {
      if (!this.client) throw new Error('Supabase client not configured');
      const { error } = await this.client.from('scouts').upsert({
        id: state.scout.id,
        payload: state,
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
