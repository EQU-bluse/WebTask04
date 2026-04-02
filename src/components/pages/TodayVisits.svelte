<script>
  import { patients, searchQuery } from '../../stores/index.js';
  import { filterTodayVisits } from '../../utils/searchFilter.js';
  import { toggleFocus } from '../../utils/focusManager.js';

  function handleToggleFocus(patientId) {
    patients.update((p) => toggleFocus(p, patientId));
  }

  $: filteredVisits = filterTodayVisits($patients, $searchQuery);
</script>

<div class="page-container">
  <div class="page-header">
    <h2>今日就诊</h2>
    <p class="subtitle">共 {filteredVisits.length} 位待诊患者</p>
  </div>

  {#if filteredVisits.length > 0}
    <div class="patient-grid">
      {#each filteredVisits as patient}
        <div class="patient-card">
          <div class="card-header">
            <div class="patient-avatar">{patient.name.charAt(0)}</div>
            <div class="patient-header-info">
              <h4>{patient.name}</h4>
              <span class="patient-id">{patient.id}</span>
            </div>
            <button
              class="focus-btn {patient.isFocused ? 'focused' : ''}"
              on:click={() => handleToggleFocus(patient.id)}
              title={patient.isFocused ? '取消关注' : '重点关注'}
            >
              <svg viewBox="0 0 24 24" fill={patient.isFocused ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </button>
          </div>

          <div class="card-body">
            <div class="info-row">
              <span class="label">年龄性别</span>
              <span class="value">{patient.age}岁 · {patient.gender}</span>
            </div>
            <div class="info-row">
              <span class="label">就诊科室</span>
              <span class="value">{patient.department}</span>
            </div>
            <div class="info-row">
              <span class="label">主治医生</span>
              <span class="value">{patient.doctor}</span>
            </div>
            <div class="info-row">
              <span class="label">初诊诊断</span>
              <span class="value diagnosis">{patient.diagnosis}</span>
            </div>
          </div>

          <div class="card-footer">
            <div class="visit-time">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              {patient.visitTime}
            </div>
            <span class="status-badge status-{patient.status}">{patient.status}</span>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="empty-page">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
      <h3>{$searchQuery ? '未找到匹配的患者' : '暂无今日待诊患者'}</h3>
      <p>{$searchQuery ? '请尝试其他搜索条件' : '今日就诊安排已完成'}</p>
    </div>
  {/if}
</div>

<style>
  .page-container {
    padding: 24px;
    height: 100%;
    overflow-y: auto;
  }

  .page-header {
    margin-bottom: 24px;
  }

  .page-header h2 {
    font-size: 24px;
    font-weight: 700;
    color: #1e293b;
    margin: 0 0 4px 0;
  }

  .subtitle {
    font-size: 14px;
    color: #64748b;
    margin: 0;
  }

  .patient-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 20px;
  }

  .patient-card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .card-header {
    padding: 16px;
    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .patient-avatar {
    width: 48px;
    height: 48px;
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    color: white;
    font-size: 20px;
    font-weight: 600;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .patient-header-info {
    flex: 1;
    min-width: 0;
  }

  .patient-header-info h4 {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 4px 0;
  }

  .patient-id {
    font-size: 12px;
    color: #64748b;
  }

  .focus-btn {
    width: 32px;
    height: 32px;
    border: none;
    background: white;
    cursor: pointer;
    border-radius: 8px;
    padding: 0;
    color: #cbd5e1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }

  .focus-btn:hover {
    color: #f59e0b;
    background: #fffbeb;
  }

  .focus-btn.focused {
    color: #f59e0b;
    background: #fef3c7;
  }

  .focus-btn svg {
    width: 20px;
    height: 20px;
  }

  .card-body {
    padding: 16px;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    border-bottom: 1px solid #f1f5f9;
  }

  .info-row:last-child {
    border-bottom: none;
  }

  .info-row .label {
    font-size: 13px;
    color: #64748b;
  }

  .info-row .value {
    font-size: 14px;
    color: #334155;
    font-weight: 500;
  }

  .info-row .value.diagnosis {
    color: #dc2626;
  }

  .card-footer {
    padding: 12px 16px;
    background: #f8fafc;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .visit-time {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #64748b;
  }

  .visit-time svg {
    width: 16px;
    height: 16px;
  }

  .status-badge {
    font-size: 12px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
  }

  .status-待就诊 {
    background: #e0e7ff;
    color: #4338ca;
  }

  .status-就诊中 {
    background: #dbeafe;
    color: #1d4ed8;
    animation: pulse 2s infinite;
  }

  .status-已完成 {
    background: #dcfce7;
    color: #15803d;
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.7;
    }
  }

  .empty-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
    text-align: center;
  }

  .empty-page svg {
    width: 80px;
    height: 80px;
    color: #cbd5e1;
    margin-bottom: 24px;
  }

  .empty-page h3 {
    font-size: 18px;
    font-weight: 600;
    color: #475569;
    margin: 0 0 8px 0;
  }

  .empty-page p {
    font-size: 14px;
    color: #94a3b8;
    margin: 0;
  }
</style>
