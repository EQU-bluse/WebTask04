<script>
  import { focusStore } from '../stores/focusStore';

  export let patient;
  let isFocused = false;

  focusStore.subscribe(ids => {
    isFocused = ids.includes(patient.id);
  });

  function toggleFocus() {
    focusStore.toggleFocus(patient.id);
  }
</script>

<div class="patient-card">
  <div class="patient-header">
    <div class="patient-basic">
      <span class="patient-name">{patient.name}</span>
      <span class="patient-info">{patient.gender} {patient.age}岁</span>
    </div>
    <button
      class="focus-btn"
      class:focused={isFocused}
      on:click={toggleFocus}
      title={isFocused ? '取消关注' : '添加关注'}
    >
      {isFocused ? '⭐' : '☆'}
    </button>
  </div>
  <div class="patient-details">
    <div class="detail-row">
      <span class="label">诊断：</span>
      <span class="value">{patient.diagnosis}</span>
    </div>
    <div class="detail-row">
      <span class="label">科室：</span>
      <span class="value">{patient.department}</span>
    </div>
    <div class="detail-row">
      <span class="label">诊室：</span>
      <span class="value">{patient.room}</span>
    </div>
  </div>
  <div class="patient-footer">
    <span class="time">🕐 {patient.visitTime}</span>
    <span class="badge" class:badge-success={patient.status === '已完成'} class:badge-warning={patient.status === '就诊中'} class:badge-info={patient.status === '待诊'}>
      {patient.status}
    </span>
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
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .patient-basic {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .patient-name {
    font-weight: 600;
    font-size: 15px;
    color: #1f2937;
  }

  .patient-info {
    font-size: 13px;
    color: #6b7280;
  }

  .focus-btn {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    transition: transform 0.2s;
  }

  .focus-btn:hover {
    transform: scale(1.1);
  }

  .focus-btn.focused {
    filter: drop-shadow(0 0 2px #fbbf24);
  }

  .patient-details {
    margin-bottom: 12px;
  }

  .detail-row {
    margin-bottom: 6px;
    font-size: 13px;
  }

  .label {
    color: #6b7280;
  }

  .value {
    color: #374151;
  }

  .patient-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 12px;
    border-top: 1px solid #f3f4f6;
  }

  .time {
    font-size: 13px;
    color: #6b7280;
  }
</style>
