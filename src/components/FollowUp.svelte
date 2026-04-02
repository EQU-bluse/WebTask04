<script>
  import { searchStore } from '../stores';
  import { filterFollowUps } from '../utils/searchFilter';
  import { followUpPlans } from '../data/mockData';

  let searchTerm = '';

  searchStore.subscribe(value => {
    searchTerm = value;
  });

  $: filteredPlans = filterFollowUps(followUpPlans, searchTerm);
</script>

<div class="followup">
  <div class="page-header">
    <h2>随访计划</h2>
    <p class="page-desc">共 {followUpPlans.length} 条随访计划</p>
  </div>

  <div class="card">
    {#if filteredPlans.length === 0}
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p>暂无随访计划</p>
      </div>
    {:else}
      {#each filteredPlans as plan}
        <div class="followup-item">
          <div class="followup-date">
            <div class="date-day">{plan.date.split('-')[2]}</div>
            <div class="date-month">{plan.date.split('-')[1]}月</div>
          </div>
          <div class="followup-content">
            <div class="patient-name">{plan.patientName}</div>
            <div class="followup-desc">{plan.content}</div>
            <div class="followup-meta">负责医生：{plan.doctor}</div>
          </div>
        </div>
      {/each}
    {/if}
  </div>
</div>

<style>
  .followup {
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

  .followup-item {
    display: flex;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid #f1f5f9;
  }

  .followup-item:last-child {
    border-bottom: none;
  }

  .followup-date {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8px;
    color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .date-day {
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
  }

  .date-month {
    font-size: 12px;
    opacity: 0.9;
  }

  .patient-name {
    font-size: 15px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 4px;
  }

  .followup-desc {
    font-size: 14px;
    color: #374151;
    margin-bottom: 4px;
  }

  .followup-meta {
    font-size: 12px;
    color: #9ca3af;
  }
</style>
