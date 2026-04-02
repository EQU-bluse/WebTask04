<script>
</script>

<div class="trash">
  <div class="page-header">
    <h2>回收站</h2>
  </div>

  <div class="card">
    <div class="empty-state">
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
      <p>回收站为空</p>
      <p class="empty-hint">删除的患者记录将显示在这里</p>
    </div>
  </div>
</div>

<style>
  .trash {
    padding: 24px;
  }

  .page-header {
    margin-bottom: 24px;
  }

  .page-header h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
  }

  .empty-state {
    text-align: center;
    padding: 80px 20px;
    color: #9ca3af;
  }

  .empty-state svg {
    margin-bottom: 16px;
  }

  .empty-hint {
    font-size: 13px;
    margin-top: 8px;
  }
</style>
