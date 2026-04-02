import { getStoredFocusedIds, setStoredFocusedIds } from './storage.js';

export function toggleFocus(patients, patientId) {
  return patients.map((patient) => {
    if (patient.id === patientId) {
      const newFocused = !patient.isFocused;
      updateStoredFocusedIds(patientId, newFocused);
      return { ...patient, isFocused: newFocused };
    }
    return patient;
  });
}

export function getFocusedPatients(patients) {
  return patients.filter((p) => p.isFocused);
}

function updateStoredFocusedIds(patientId, isFocused) {
  let ids = getStoredFocusedIds();
  if (isFocused) {
    if (!ids.includes(patientId)) {
      ids.push(patientId);
    }
  } else {
    ids = ids.filter((id) => id !== patientId);
  }
  setStoredFocusedIds(ids);
}

export function restoreFocusFromStorage(patients) {
  const focusedIds = getStoredFocusedIds();
  return patients.map((patient) => ({
    ...patient,
    isFocused: focusedIds.includes(patient.id),
  }));
}
