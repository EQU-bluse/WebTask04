<script>
  import { followUps } from '../../stores/index.js';
</script>

<div class="page-container">
  <div class="page-header">
    <h2>随访计划</h2>
    <p class="subtitle">共 {$followUps.length} 条随访计划</p>
  </div>

  <div class="followup-list">
    {#each $followUps as followup}
      <div class="followup-card">
        <div class="card-header">
          <div class="followup-type type-{followup.type}">
            {followup.type}
          </div>
          <span class="followup-date">{followup.date}</span>
        </div>
        <div class="card-body">
          <h4>{followup.patientName}</h4>
          <p class="followup-content">{followup.content}</p>
        </div>
        <div class="card-footer">
          <span class="status-badge status-{followup.status}">{followup.status}</span>
          <button class="action-btn">查看详情</button>
        </div>
      </div>
    {/each}
  </div>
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

  .followup-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
    gap: 20px;
  }

  .followup-card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .card-header {
    padding: 16px;
    background: linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .followup-type {
    font-size: 13px;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 6px;
  }

  .type-术后随访 {
    background: #dbeafe;
    color: #1d4ed8;
  }

  .type-用药随访 {
    background: #fef3c7;
    color: #b45309;
  }

  .type-血糖监测 {
    background: #dcfce7;
    color: #15803d;
  }

  .followup-date {
    font-size: 14px;
    font-weight: 500;
    color: #065f46;
  }

  .card-body {
    padding: 16px;
  }

  .card-body h4 {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 8px 0;
  }

  .followup-content {
    font-size: 14px;
    color: #64748b;
    margin: 0;
    line-height: 1.6;
  }

  .card-footer {
    padding: 12px 16px;
    background: #f8fafc;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .status-badge {
    font-size: 13px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
  }

  .status-待处理 {
    background: #fef3c7;
    color: #b45309;
  }

  .status-已完成 {
    background: #dcfce7;
    color: #15803d;
  }

  .action-btn {
    padding: 8px 16px;
    border: none;
    background: #2563eb;
    color: white;
    font-size: 13px;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s;
  }

  .action-btn:hover {
    background: #1d4ed8;
  }
</style>
