<div class="page-container">
  <div class="page-header">
    <h2>回收站</h2>
    <p class="subtitle">已删除的记录将保留30天</p>
  </div>

  <div class="empty-trash">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      <line x1="10" y1="11" x2="10" y2="17"/>
      <line x1="14" y1="11" x2="14" y2="17"/>
    </svg>
    <h3>回收站为空</h3>
    <p>暂无已删除的记录</p>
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

  .empty-trash {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
    text-align: center;
  }

  .empty-trash svg {
    width: 80px;
    height: 80px;
    color: #cbd5e1;
    margin-bottom: 24px;
  }

  .empty-trash h3 {
    font-size: 18px;
    font-weight: 600;
    color: #475569;
    margin: 0 0 8px 0;
  }

  .empty-trash p {
    font-size: 14px;
    color: #94a3b8;
    margin: 0;
  }
</style>
