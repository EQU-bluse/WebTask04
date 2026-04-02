export function filterPatients(patients, searchQuery) {
  if (!searchQuery || searchQuery.trim() === '') {
    return patients;
  }

  const query = searchQuery.toLowerCase().trim();

  return patients.filter((patient) => {
    return (
      patient.name.toLowerCase().includes(query) ||
      patient.id.toLowerCase().includes(query) ||
      patient.department.toLowerCase().includes(query) ||
      patient.doctor.toLowerCase().includes(query) ||
      patient.diagnosis.toLowerCase().includes(query)
    );
  });
}

export function filterTodayVisits(patients, searchQuery) {
  const todayVisits = patients.filter((p) => p.status !== '已完成');
  return filterPatients(todayVisits, searchQuery);
}

export function filterFocusedPatients(patients, searchQuery) {
  const focused = patients.filter((p) => p.isFocused);
  return filterPatients(focused, searchQuery);
}
