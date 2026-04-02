<script>
  import { searchStore } from '../stores';
  import { filterLabTests } from '../utils/searchFilter';
  import { labTests } from '../data/mockData';

  let searchTerm = '';

  searchStore.subscribe(value => {
    searchTerm = value;
  });

  $: filteredTests = filterLabTests(labTests, searchTerm);
</script>

<div class="labtests">
  <div class="page-header">
    <h2>检验检查</h2>
    <p class="page-desc">共 {labTests.length} 条检查记录</p>
  </div>

  <div class="card">
    <div class="table-header">
      <span>患者</span>
      <span>检查类型</span>
      <span>状态</span>
      <span>日期</span>
      <span>医生</span>
    </div>
    {#if filteredTests.length === 0}
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p>暂无检查记录</p>
      </div>
    {:else}
      {#each filteredTests as test}
        <div class="table-row">
          <span class="patient-name">{test.patientName}</span>
          <span>{test.type}</span>
          <span>
            <span class="status-badge status-{test.status === '已完成' ? 'completed' : 'pending'}">
              {test.status}
            </span>
          </span>
          <span>{test.date}</span>
          <span>{test.doctor}</span>
        </div>
      {/each}
    {/if}
  </div>
</div>

<style>
  .labtests {
    padding: 24px;
  }

  .page-header {
    margin-bottom: 24px;
  }

  .page-header h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 4px;
  }

  .page-desc {
    font-size: 14px;
    color: #6b7280;
  }

  .table-header {
    display: grid;
    grid-template-columns: 1fr 1fr 100px 120px 1fr;
    padding: 12px 16px;
    background: #f8fafc;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 600;
    color: #6b7280;
    margin-bottom: 8px;
  }

  .table-row {
    display: grid;
    grid-template-columns: 1fr 1fr 100px 120px 1fr;
    padding: 12px 16px;
    border-bottom: 1px solid #f1f5f9;
    font-size: 14px;
    align-items: center;
  }

  .table-row:hover {
    background: #f8fafc;
    border-radius: 6px;
  }

  .table-row:last-child {
    border-bottom: none;
  }

  .patient-name {
    font-weight: 500;
    color: #1f2937;
  }

  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: #9ca3af;
  }

  .empty-state svg {
    margin-bottom: 16px;
  }
</style>
