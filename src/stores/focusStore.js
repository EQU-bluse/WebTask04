import { writable } from 'svelte/store';
import { saveToStorage, loadFromStorage } from '../utils/storage';

function createFocusStore() {
  const saved = loadFromStorage();
  const { subscribe, set, update } = writable(saved.focusedIds || []);

  return {
    subscribe,
    addFocus: (patientId) => {
      update(ids => {
        if (!ids.includes(patientId)) {
          const newIds = [...ids, patientId];
          saveToStorage({ focusedIds: newIds });
          return newIds;
        }
        return ids;
      });
    },
    removeFocus: (patientId) => {
      update(ids => {
        const newIds = ids.filter(id => id !== patientId);
        saveToStorage({ focusedIds: newIds });
        return newIds;
      });
    },
    toggleFocus: (patientId) => {
      update(ids => {
        const newIds = ids.includes(patientId)
          ? ids.filter(id => id !== patientId)
          : [...ids, patientId];
        saveToStorage({ focusedIds: newIds });
        return newIds;
      });
    },
    isFocused: (patientId) => {
      let focusedIds;
      subscribe(ids => focusedIds = ids)();
      return focusedIds.includes(patientId);
    },
    clear: () => {
      set([]);
      saveToStorage({ focusedIds: [] });
    }
  };
}

export const focusStore = createFocusStore();
