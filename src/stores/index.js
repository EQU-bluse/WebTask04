
import { writable, derived } from 'svelte/store';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { patients } from '../data/mockData';

const savedState = loadFromStorage();

function createStarredStore() {
  const { subscribe, set, update } = writable(savedState?.starredIds || []);

  return {
    subscribe,
    toggleStar: (patientId) => {
      update(starredIds => {
        const newStarred = starredIds.includes(patientId)
          ? starredIds.filter(id => id !== patientId)
          : [...starredIds, patientId];
        saveToStorage({ starredIds: newStarred });
        return newStarred;
      });
    },
    reset: () => {
      set([]);
      saveToStorage({ starredIds: [] });
    }
  };
}

function createSearchStore() {
  const { subscribe, set } = writable(savedState?.searchTerm || '');

  return {
    subscribe,
    setSearch: (term) => {
      set(term);
      starredStore.subscribe(starredIds => {
        saveToStorage({ starredIds, searchTerm: term });
      })();
    }
  };
}

function createNavigationStore() {
  const { subscribe, set } = writable(savedState?.currentNav || 'workbench');

  return {
    subscribe,
    setNav: (nav) => {
      set(nav);
      starredStore.subscribe(starredIds => {
        searchStore.subscribe(searchTerm => {
          saveToStorage({ starredIds, searchTerm, currentNav: nav });
        })();
      })();
    }
  };
}

export const starredStore = createStarredStore();
export const searchStore = createSearchStore();
export const navigationStore = createNavigationStore();

export const starredPatients = derived(
  [starredStore],
  ([$starredStore]) => {
    return patients.filter(p => $starredStore.includes(p.id));
  }
);
