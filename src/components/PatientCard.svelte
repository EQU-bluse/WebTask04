<script>
  import { starredStore } from '../stores';

  export let patient;

  let isStarred = false;

  starredStore.subscribe(starredIds => {
    isStarred = starredIds.includes(patient.id);
  });

  function toggleStar() {
    starredStore.toggleStar(patient.id);
  }

  const statusLabels = {
    waiting: '候诊中',
    in_progress: '就诊中',
    completed: '已完成',
    follow_up: '待随访'
  };
</script>

<div class="patient-card">
  <div class="patient-header">
    <div class="patient-info">
      <div class="patient-name">{patient.name}</div>
      <div class="patient-meta">
        {patient.gender} · {patient.age}岁 · {patient.department}
      </div>
    </div>
    <button class="star-btn {isStarred ? 'starred' : ''}" on:click={toggleStar}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill={isStarred ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2">
        <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    </button>
  </div>
  <div class="patient-body">
    <div class="diagnosis">{patient.diagnosis}</div>
    <div class="patient-footer">
      <span class="badge badge-{patient.status}">{statusLabels[patient.status]}</span>
      <span class="time">{patient.visitTime} · {patient.room}</span>
    </div>
  </div>
</div>

<style>
  .patient-card {
    background: #fff;
    border-radius: 8px;
    padding: 16px;
    border: 1px solid #e5e7eb;
    transition: all 0.2s;
  }

  .patient-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    border-color: #d1d5db;
  }

  .patient-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  .patient-name {
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 4px;
  }

  .patient-meta {
    font-size: 13px;
    color: #6b7280;
  }

  .star-btn {
    width: 32px;
    height: 32px;
    border-radius: 6px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #d1d5db;
    transition: all 0.2s;
  }

  .star-btn:hover {
    background: #fef3c7;
    color: #f59e0b;
  }

  .star-btn.starred {
    color: #f59e0b;
  }

  .diagnosis {
    font-size: 14px;
    color: #374151;
    margin-bottom: 12px;
  }

  .patient-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .time {
    font-size: 12px;
    color: #9ca3af;
  }
</style>
