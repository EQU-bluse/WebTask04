<script>
  import { labResults } from '../../stores/index.js';
</script>

<div class="page-container">
  <div class="page-header">
    <h2>检验检查</h2>
    <p class="subtitle">共 {$labResults.length} 条检验检查记录</p>
  </div>

  <div class="lab-list">
    {#each $labResults as lab}
      <div class="lab-card" class:has-abnormal={lab.abnormal}>
        <div class="card-header">
          <div class="lab-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
            </svg>
          </div>
          <div class="lab-info">
            <h4>{lab.type}</h4>
            <span class="lab-patient">{lab.patientName} · {lab.patientId}</span>
          </div>
          {#if lab.abnormal}
            <span class="abnormal-badge">异常</span>
          {/if}
        </div>
        <div class="card-body">
          <div class="info-row">
            <span class="label">检查日期</span>
            <span class="value">{lab.date}</span>
          </div>
          <div class="info-row">
            <span class="label">状态</span>
            <span class="value status-{lab.status}">{lab.status}</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn-secondary">查看历史</button>
          <button class="btn-primary">查看报告</button>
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

  .lab-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 20px;
  }

  .lab-card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .lab-card.has-abnormal {
    border: 2px solid #fecaca;
  }

  .card-header {
    padding: 16px;
    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .lab-icon {
    width: 44px;
    height: 44px;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    flex-shrink: 0;
  }

  .lab-icon svg {
    width: 24px;
    height: 24px;
  }

  .lab-info {
    flex: 1;
  }

  .lab-info h4 {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 4px 0;
  }

  .lab-patient {
    font-size: 13px;
    color: #64748b;
  }

  .abnormal-badge {
    background: #fee2e2;
    color: #dc2626;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 6px;
    animation: blink 1.5s infinite;
  }

  @keyframes blink {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.6;
    }
  }

  .card-body {
    padding: 16px;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 0;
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

  .info-row .value.status-已出报告 {
    color: #15803d;
  }

  .info-row .value.status-检查中 {
    color: #2563eb;
  }

  .card-footer {
    padding: 12px 16px;
    background: #f8fafc;
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }

  .btn-secondary {
    padding: 8px 16px;
    border: 1px solid #e2e8f0;
    background: white;
    color: #475569;
    font-size: 13px;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-secondary:hover {
    background: #f1f5f9;
  }

  .btn-primary {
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

  .btn-primary:hover {
    background: #1d4ed8;
  }
</style>
