<script>
  import { searchStore } from '../stores/searchStore';
  import { filterLabTests } from '../utils/filter';
  import { labTests } from '../data/mockData';

  let searchQuery = '';
  searchStore.subscribe(q => searchQuery = q);

  $: filteredTests = filterLabTests(labTests, searchQuery);
</script>

<div class="lab-tests">
  <div class="page-header">
    <h2>🔬 检验检查</h2>
    <div class="page-stats">
      共 <span class="highlight">{filteredTests.length}</span> 条记录
    </div>
  </div>

  <div class="card">
    <table>
      <thead>
        <tr>
          <th>患者姓名</th>
          <th>检查类型</th>
          <th>状态</th>
          <th>检查时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        {#each filteredTests as test}
          <tr>
            <td>{test.patientName}</td>
            <td>{test.type}</td>
            <td>
              <span
                class="badge"
                class:badge-success={test.status === '已出报告'}
                class:badge-warning={test.status === '检查中'}
                class:badge-info={test.status === '待检查'}
              >
                {test.status}
              </span>
            </td>
            <td>{test.time}</td>
            <td>
              {#if test.status === '已出报告'}
                <button class="btn btn-primary btn-sm">查看报告</button>
              {:else}
                <button class="btn btn-secondary btn-sm">查看详情</button>
              {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  .lab-tests {
    padding: 24px;
  }

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }

  .page-header h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
  }

  .page-stats {
    font-size: 14px;
    color: #6b7280;
  }

  .highlight {
    color: #2563eb;
    font-weight: 600;
  }

  .btn-sm {
    padding: 6px 12px;
    font-size: 13px;
  }
</style>
