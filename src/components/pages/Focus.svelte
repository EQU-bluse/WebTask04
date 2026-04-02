<script>
  import { patients, searchQuery } from '../../stores/index.js';
  import { filterFocusedPatients } from '../../utils/searchFilter.js';
  import { toggleFocus } from '../../utils/focusManager.js';

  function handleToggleFocus(patientId) {
    patients.update((p) => toggleFocus(p, patientId));
  }

  $: filteredFocused = filterFocusedPatients($patients, $searchQuery);
</script>

<div class="page-container">
  <div class="page-header">
    <div>
      <h2>重点关注</h2>
      <p class="subtitle">共 {filteredFocused.length} 位重点关注患者</p>
    </div>
  </div>

  {#if filteredFocused.length > 0}
    <div class="focus-list">
      {#each filteredFocused as patient}
        <div class="focus-card">
          <div class="card-left">
            <div class="patient-avatar">{patient.name.charAt(0)}</div>
            <div class="patient-info">
              <div class="patient-name-row">
                <h4>{patient.name}</h4>
                <span class="patient-id">{patient.id}</span>
              </div>
              <div class="patient-details">
                <span class="detail-tag">{patient.age}岁 · {patient.gender}</span>
                <span class="detail-tag">{patient.department}</span>
                <span class="detail-tag diagnosis">{patient.diagnosis}</span>
              </div>
              <div class="patient-meta">
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  {patient.doctor}
                </span>
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {patient.visitTime}
                </span>
              </div>
            </div>
          </div>

          <div class="card-right">
            <span class="status-badge status-{patient.status}">{patient.status}</span>
            <button
              class="unfocus-btn"
              on:click={() => handleToggleFocus(patient.id)}
              title="取消关注"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              取消关注
            </button>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="empty-page">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
      <h3>{$searchQuery ? '未找到匹配的关注患者' : '暂无重点关注患者'}</h3>
      <p>{$searchQuery ? '请尝试其他搜索条件' : '在"今日就诊"中点击星标添加重点关注'}</p>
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

  .focus-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .focus-card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    border-left: 4px solid #f59e0b;
  }

  .card-left {
    display: flex;
    gap: 16px;
    flex: 1;
  }

  .patient-avatar {
    width: 56px;
    height: 56px;
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    color: white;
    font-size: 24px;
    font-weight: 600;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .patient-info {
    flex: 1;
  }

  .patient-name-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
  }

  .patient-name-row h4 {
    font-size: 18px;
    font-weight: 600;
    color: #1e293b;
    margin: 0;
  }

  .patient-id {
    font-size: 13px;
    color: #64748b;
    background: #f1f5f9;
    padding: 2px 8px;
    border-radius: 4px;
  }

  .patient-details {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
  }

  .detail-tag {
    font-size: 13px;
    color: #475569;
    background: #f8fafc;
    padding: 4px 10px;
    border-radius: 6px;
  }

  .detail-tag.diagnosis {
    background: #fef2f2;
    color: #dc2626;
  }

  .patient-meta {
    display: flex;
    gap: 20px;
  }

  .meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #64748b;
  }

  .meta-item svg {
    width: 16px;
    height: 16px;
    color: #94a3b8;
  }

  .card-right {
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: flex-end;
  }

  .status-badge {
    font-size: 13px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
  }

  .status-待就诊 {
    background: #fef3c7;
    color: #b45309;
  }

  .status-就诊中 {
    background: #dbeafe;
    color: #1d4ed8;
  }

  .status-已完成 {
    background: #dcfce7;
    color: #15803d;
  }

  .unfocus-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border: 1px solid #fecaca;
    background: #fef2f2;
    color: #dc2626;
    font-size: 13px;
    font-weight: 500;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .unfocus-btn:hover {
    background: #fee2e2;
  }

  .unfocus-btn svg {
    width: 16px;
    height: 16px;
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
    color: #fcd34d;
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
