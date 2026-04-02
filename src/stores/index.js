import { writable, derived } from 'svelte/store';
import {
  getStoredPatients,
  setStoredPatients,
  getStoredSearchQuery,
  setStoredSearchQuery,
  getStoredActiveNav,
  setStoredActiveNav,
} from '../utils/storage.js';
import {
  mockPatients,
  mockFollowUps,
  mockLabResults,
  mockDepartmentNews,
  mockTodos,
} from '../data/mockData.js';
import { restoreFocusFromStorage } from '../utils/focusManager.js';

function createPatientsStore() {
  const stored = getStoredPatients();
  const initial = stored || restoreFocusFromStorage(mockPatients);
  const { subscribe, set, update } = writable(initial);

  return {
    subscribe,
    set: (patients) => {
      setStoredPatients(patients);
      set(patients);
    },
    update,
  };
}

function createSearchQueryStore() {
  const initial = getStoredSearchQuery();
  const { subscribe, set } = writable(initial);

  return {
    subscribe,
    set: (query) => {
      setStoredSearchQuery(query);
      set(query);
    },
  };
}

function createActiveNavStore() {
  const initial = getStoredActiveNav();
  const { subscribe, set } = writable(initial);

  return {
    subscribe,
    set: (nav) => {
      setStoredActiveNav(nav);
      set(nav);
    },
  };
}

export const patients = createPatientsStore();
export const searchQuery = createSearchQueryStore();
export const activeNav = createActiveNavStore();
export const followUps = writable(mockFollowUps);
export const labResults = writable(mockLabResults);
export const departmentNews = writable(mockDepartmentNews);
export const todos = writable(mockTodos);

export const focusedPatients = derived(patients, ($patients) =>
  $patients.filter((p) => p.isFocused)
);

export const todayVisits = derived(patients, ($patients) =>
  $patients.filter((p) => p.status !== '已完成')
);

export const completedVisits = derived(patients, ($patients) =>
  $patients.filter((p) => p.status === '已完成')
);
