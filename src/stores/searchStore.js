import { writable } from 'svelte/store';
import { saveToStorage, loadFromStorage } from '../utils/storage';

function createSearchStore() {
  const saved = loadFromStorage();
  const { subscribe, set } = writable(saved.searchQuery || '');

  return {
    subscribe,
    setSearch: (query) => {
      set(query);
      saveToStorage({ searchQuery: query });
    },
    clear: () => {
      set('');
      saveToStorage({ searchQuery: '' });
    }
  };
}

export const searchStore = createSearchStore();
