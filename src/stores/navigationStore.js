import { writable } from 'svelte/store';
import { saveToStorage, loadFromStorage } from '../utils/storage';

function createNavigationStore() {
  const saved = loadFromStorage();
  const { subscribe, set } = writable(saved.currentPage || 'workbench');

  return {
    subscribe,
    setPage: (page) => {
      set(page);
      saveToStorage({ currentPage: page });
    }
  };
}

export const navigationStore = createNavigationStore();
