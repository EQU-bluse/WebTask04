export function filterPatients(patients, searchQuery) {
  if (!searchQuery || searchQuery.trim() === '') {
    return patients;
  }
  const query = searchQuery.toLowerCase().trim();
  return patients.filter(patient => 
    patient.name.toLowerCase().includes(query) ||
    patient.diagnosis.toLowerCase().includes(query) ||
    patient.department.toLowerCase().includes(query) ||
    patient.id.toLowerCase().includes(query)
  );
}

export function filterFollowUps(followUps, searchQuery) {
  if (!searchQuery || searchQuery.trim() === '') {
    return followUps;
  }
  const query = searchQuery.toLowerCase().trim();
  return followUps.filter(item => 
    item.patientName.toLowerCase().includes(query) ||
    item.content.toLowerCase().includes(query)
  );
}

export function filterLabTests(labTests, searchQuery) {
  if (!searchQuery || searchQuery.trim() === '') {
    return labTests;
  }
  const query = searchQuery.toLowerCase().trim();
  return labTests.filter(item => 
    item.patientName.toLowerCase().includes(query) ||
    item.type.toLowerCase().includes(query)
  );
}
