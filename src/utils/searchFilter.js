
export function filterPatients(patients, searchTerm) {
  if (!searchTerm || searchTerm.trim() === '') {
    return patients;
  }
  
  const term = searchTerm.toLowerCase().trim();
  
  return patients.filter(patient => {
    return (
      patient.name.toLowerCase().includes(term) ||
      patient.id.toLowerCase().includes(term) ||
      patient.diagnosis.toLowerCase().includes(term) ||
      patient.department.toLowerCase().includes(term) ||
      patient.doctor.toLowerCase().includes(term)
    );
  });
}

export function filterFollowUps(followUps, searchTerm) {
  if (!searchTerm || searchTerm.trim() === '') {
    return followUps;
  }
  
  const term = searchTerm.toLowerCase().trim();
  
  return followUps.filter(item => {
    return (
      item.patientName.toLowerCase().includes(term) ||
      item.content.toLowerCase().includes(term) ||
      item.doctor.toLowerCase().includes(term)
    );
  });
}

export function filterLabTests(labTests, searchTerm) {
  if (!searchTerm || searchTerm.trim() === '') {
    return labTests;
  }
  
  const term = searchTerm.toLowerCase().trim();
  
  return labTests.filter(item => {
    return (
      item.patientName.toLowerCase().includes(term) ||
      item.type.toLowerCase().includes(term) ||
      item.doctor.toLowerCase().includes(term)
    );
  });
}
