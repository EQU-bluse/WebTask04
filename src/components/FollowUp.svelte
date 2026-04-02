<script>
  import { followUpPlans } from '../data/mockData';
</script>

<div class="follow-up">
  <div class="page-header">
    <h2>📞 随访计划</h2>
    <div class="page-stats">
      共 <span class="highlight">{followUpPlans.length}</span> 条随访计划
    </div>
  </div>

  <div class="card">
    <table>
      <thead>
        <tr>
          <th>患者姓名</th>
          <th>随访内容</th>
          <th>随访日期</th>
          <th>联系电话</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        {#each followUpPlans as plan}
          <tr>
            <td>{plan.patientName}</td>
            <td>{plan.content}</td>
            <td>{plan.date}</td>
            <td>{plan.phone}</td>
            <td>
              <button class="btn btn-primary btn-sm">执行随访</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  .follow-up {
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
