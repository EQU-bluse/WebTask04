const STORAGE_KEYS = {
  PATIENTS: 'clinic_patients',
  FOCUSED_IDS: 'clinic_focused_ids',
  SEARCH_QUERY: 'clinic_search_query',
  ACTIVE_NAV: 'clinic_active_nav',
};

export const storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error('Storage get error:', e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Storage set error:', e);
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Storage remove error:', e);
    }
  },
};

export const getStoredPatients = () => storage.get(STORAGE_KEYS.PATIENTS);
export const setStoredPatients = (patients) => storage.set(STORAGE_KEYS.PATIENTS, patients);
export const getStoredFocusedIds = () => storage.get(STORAGE_KEYS.FOCUSED_IDS, []);
export const setStoredFocusedIds = (ids) => storage.set(STORAGE_KEYS.FOCUSED_IDS, ids);
export const getStoredSearchQuery = () => storage.get(STORAGE_KEYS.SEARCH_QUERY, '');
export const setStoredSearchQuery = (query) => storage.set(STORAGE_KEYS.SEARCH_QUERY, query);
export const getStoredActiveNav = () => storage.get(STORAGE_KEYS.ACTIVE_NAV, 'dashboard');
export const setStoredActiveNav = (nav) => storage.set(STORAGE_KEYS.ACTIVE_NAV, nav);
